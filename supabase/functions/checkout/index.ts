// Vytvoří objednávku a platební stránku Stripe Checkout.
// Ceny se berou z ceníku na serveru (ne z prohlížeče), takže je nejde podvrhnout.
import { cors, json, siteFor, db, loadCatalog, itemKey, stripe } from '../_shared/common.ts';

const clip = (v: unknown, n = 200) => String(v ?? '').trim().slice(0, n);

Deno.serve(async req => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors(req) });
  if (req.method !== 'POST') return json(req, { error: 'Jen POST' }, 405);
  try {
    const b = await req.json();
    const c = b.customer || {};
    const name = clip(c.name), email = clip(c.email), phone = clip(c.phone, 50);
    if (!name || !/^\S+@\S+\.\S+$/.test(email) || !phone) return json(req, { error: 'Vyplň prosím jméno, telefon a e-mail.' }, 400);
    if (!c.terms || !c.gdpr) return json(req, { error: 'Chybí souhlas s obchodními podmínkami a GDPR.' }, 400);
    if (!Array.isArray(b.items) || !b.items.length || b.items.length > 30) return json(req, { error: 'Košík je prázdný.' }, 400);

    const cat = await loadCatalog();
    const lines = [];
    for (const x of b.items) {
      const it = cat.items.get(itemKey(x.name, x.meta));
      const qty = Math.floor(Number(x.qty));
      if (!it) return json(req, { error: `Položka „${clip(x.name, 80)}“ už není v nabídce nebo se změnila cena. Obnov prosím stránku a přidej ji do košíku znovu.`, stale: true }, 409);
      if (!(qty >= 1 && qty <= 20)) return json(req, { error: 'Neplatné množství.' }, 400);
      const voucher = !!x.voucher;
      if (it.voucherOnly && !voucher) return json(req, { error: `U položky „${clip(x.name, 80)}“ vyber prosím variantu.`, stale: true }, 409);
      lines.push({ ...it, qty, voucher });
    }
    const hasDigital = lines.some(l => l.digital && !l.voucher);
    const hasVoucher = lines.some(l => l.voucher);
    const giftFor = clip(c.giftFor, 80), giftText = clip(c.giftText, 400);
    if (hasVoucher && !giftFor) return json(req, { error: 'Napiš prosím, pro koho je dárkový poukaz.' }, 400);
    if (hasDigital && !c.digital) return json(req, { error: 'U e-knihy je potřeba potvrdit souhlas se zpřístupněním ke stažení hned po zaplacení.' }, 400);
    const needPost = lines.some(l => l.physical && !l.voucher);
    const options = cat.shipping.filter(s => (needPost ? !s.digital : s.digital));
    const ship = options.find(s => s.id === b.ship) || options[0];
    const wrap = needPost && !!b.wrap;
    const address = [c.street, c.city, c.zip].map(v => clip(v, 150)).filter(Boolean).join(', ');
    if ((!ship.digital || wrap) && !(clip(c.street) && clip(c.city) && clip(c.zip))) return json(req, { error: 'Pro doručení poštou vyplň prosím adresu.' }, 400);

    const subtotal = lines.reduce((a, l) => a + l.price * l.qty, 0);
    const total = subtotal + (ship.price || 0) + (wrap ? cat.giftWrap.price : 0);

    const [order] = await db('orders', {
      method: 'POST',
      body: JSON.stringify({
        name, email, phone, address,
        items: lines.map(l => ({ name: l.name, meta: l.meta, price: l.price, qty: l.qty, physical: l.physical, digital: l.digital, ...(l.voucher ? { voucher: true } : {}) })),
        shipping: ship.label, shipping_price: ship.price || 0, gift_wrap: wrap,
        voucher: hasVoucher, gift_for: hasVoucher ? giftFor : null, note: hasVoucher && giftText ? `Věnování: ${giftText}` : null, company: clip(c.company), ico: clip(c.ico, 20),
        newsletter: !!c.news, total, status: 'čeká na platbu', payment: 'karta (Stripe)'
      })
    });

    const li: Record<string, unknown> = {};
    const add = (name: string, desc: string, czk: number, qty = 1) => {
      li[Object.keys(li).length] = { quantity: qty, price_data: { currency: 'czk', unit_amount: Math.round(czk * 100), product_data: { name, ...(desc ? { description: desc } : {}) } } };
    };
    for (const l of lines) add(l.voucher ? `Dárkový poukaz – ${l.name}` : l.name, l.meta, l.price, l.qty);
    if (ship.price) add(`Doprava – ${ship.label}`, '', ship.price);
    if (wrap) add(cat.giftWrap.label, '', cat.giftWrap.price);

    const site = siteFor(req);
    const params: Record<string, unknown> = {
      mode: 'payment',
      locale: 'cs',
      line_items: li,
      customer_email: email,
      client_reference_id: order.id,
      metadata: { order_id: order.id, ...(hasDigital ? { souhlas_digitalni_obsah: `ano ${new Date().toISOString()}` } : {}) },
      payment_intent_data: { metadata: { order_id: order.id, ...(hasDigital ? { souhlas_digitalni_obsah: 'ano' } : {}) }, description: `Objednávka Kód Vědomí ${order.id.slice(0, 8)}` },
      // faktura ke každé platbě (PDF zákazníkovi e-mailem, v Stripu Billing → Invoices)
      invoice_creation: {
        enabled: true,
        invoice_data: {
          description: `Objednávka Kód Vědomí ${order.id.slice(0, 8)}`,
          metadata: { order_id: order.id },
          custom_fields: Object.fromEntries([
            { name: 'Objednávka', value: order.id.slice(0, 8) },
            ...(clip(c.company) ? [{ name: 'Odběratel', value: clip(c.company, 30) }] : []),
            ...(clip(c.ico, 20) ? [{ name: 'IČO odběratele', value: clip(c.ico, 20) }] : [])
          ].map((f, i) => [i, f]))
        }
      },
      success_url: `${site}/?platba={CHECKOUT_SESSION_ID}#dekujeme`,
      cancel_url: `${site}/#kosik`
    };
    let session;
    try { session = await stripe('checkout/sessions', params); }
    catch (e) {
      // kdyby Stripe odmítl vystavení faktury, platba musí jít i tak
      console.error('checkout s fakturou selhal, zkouším bez ní', e);
      delete params.invoice_creation;
      session = await stripe('checkout/sessions', params);
    }
    await db(`orders?id=eq.${order.id}`, { method: 'PATCH', body: JSON.stringify({ stripe_session: session.id }) });
    return json(req, { url: session.url });
  } catch (e) {
    console.error(e);
    return json(req, { error: 'Platbu se teď nepodařilo připravit. Zkus to prosím za chvíli znovu.' }, 500);
  }
});
