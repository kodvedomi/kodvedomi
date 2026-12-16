// Stránka „Děkujeme“ se ptá, jestli je platba hotová, a dostane shrnutí a odkazy ke stažení e-knih.
// Odpovídá jen tomu, kdo zná ID platební relace (to zná jen zákazník z návratové adresy).
import { cors, json, db, stripe, loadCatalog, itemKey, signedDownload, lastStorageError } from '../_shared/common.ts';
import { ensureVoucher, voucherCode } from '../_shared/voucher.ts';

Deno.serve(async req => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors(req) });
  try {
    const { session } = await req.json();
    if (!/^cs_(test|live)_[A-Za-z0-9]+$/.test(String(session || ''))) return json(req, { error: 'Neplatná platba.' }, 400);
    const s = await stripe(`checkout/sessions/${session}`);
    const paid = s.payment_status === 'paid';
    const orderId = s.metadata?.order_id;
    const [order] = orderId ? await db(`orders?id=eq.${orderId}&select=id,name,email,items,shipping,total,status,voucher,gift_for,note,paid_at`) : [];
    if (!order) return json(req, { paid, order: null });

    // Webhook mohl ještě nedorazit – stav potvrdíme i odsud.
    if (paid && order.status === 'čeká na platbu') {
      await db(`orders?id=eq.${order.id}&status=eq.${encodeURIComponent('čeká na platbu')}`, { method: 'PATCH', body: JSON.stringify({ status: 'zaplaceno', paid_at: new Date().toISOString(), stripe_payment: s.payment_intent || null }) });
      order.status = 'zaplaceno';
    }

    const downloads: { name: string; url: string; voucher?: boolean }[] = [];
    if (paid) {
      const cat = await loadCatalog();
      if (order.voucher) {
        try {
          const url = await ensureVoucher(order, cat.brand?.email || 'eddesonia@gmail.com');
          if (url) downloads.push({ name: 'Dárkový poukaz (PDF)', url, voucher: true });
        } catch (e) { console.error('poukaz', e); }
      }
      for (const it of order.items || []) {
        if (it.voucher) continue;
        const c = cat.items.get(itemKey(it.name, it.meta));
        if (c?.digital && c.file) {
          const url = await signedDownload(c.file);
          if (url) downloads.push({ name: it.name, url });
        }
      }
    }
    return json(req, {
      paid,
      order: { id: order.id.slice(0, 8), name: order.name, email: order.email, items: order.items, shipping: order.shipping, total: order.total, status: order.status, voucher: !!order.voucher, giftFor: order.gift_for || '', voucherCode: order.voucher ? voucherCode(order.id) : '' },
      downloads,
      ...(lastStorageError.v && !downloads.length ? { downloadError: lastStorageError.v } : {})
    });
  } catch (e) {
    console.error(e);
    return json(req, { error: 'Stav platby se nepodařilo ověřit.' }, 500);
  }
});
