// Stripe sem hlásí, že je objednávka zaplacená. Podpis se ověřuje tajným klíčem STRIPE_WEBHOOK_SECRET.
import { db, verifyStripeSignature, loadCatalog } from '../_shared/common.ts';
import { ensureVoucher } from '../_shared/voucher.ts';

Deno.serve(async req => {
  if (req.method !== 'POST') return new Response('Jen POST', { status: 405 });
  const body = await req.text();
  const secret = Deno.env.get('STRIPE_WEBHOOK_SECRET');
  if (!secret || !(await verifyStripeSignature(body, req.headers.get('stripe-signature'), secret))) return new Response('Neplatný podpis', { status: 400 });

  const ev = JSON.parse(body);
  const s = ev.data?.object || {};
  const orderId = s.metadata?.order_id || s.client_reference_id;
  try {
    if (orderId && /^[0-9a-f-]{36}$/.test(orderId)) {
      if ((ev.type === 'checkout.session.completed' && s.payment_status === 'paid') || ev.type === 'checkout.session.async_payment_succeeded') {
        await db(`orders?id=eq.${orderId}&status=eq.${encodeURIComponent('čeká na platbu')}`, {
          method: 'PATCH',
          body: JSON.stringify({ status: 'zaplaceno', paid_at: new Date().toISOString(), stripe_payment: s.payment_intent || null })
        });
        // dárkový poukaz vytvoříme hned, ať je připravený i když zákazník zavře stránku
        try {
          const [order] = await db(`orders?id=eq.${orderId}&select=id,name,items,gift_for,note,paid_at,voucher`);
          if (order?.voucher) await ensureVoucher(order, (await loadCatalog()).brand?.email || 'eddesonia@gmail.com');
        } catch (e) { console.error('poukaz', e); }
      } else if (ev.type === 'checkout.session.expired' || ev.type === 'checkout.session.async_payment_failed') {
        await db(`orders?id=eq.${orderId}&status=eq.${encodeURIComponent('čeká na platbu')}`, {
          method: 'PATCH', body: JSON.stringify({ status: 'nezaplaceno' })
        });
      }
    }
  } catch (e) {
    console.error(e);
    return new Response('Chyba databáze', { status: 500 }); // Stripe to zkusí znovu
  }
  return new Response(JSON.stringify({ received: true }), { headers: { 'Content-Type': 'application/json' } });
});
