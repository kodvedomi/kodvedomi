// Dárkový poukaz: po zaplacení vytvoří PDF, uloží ho do soukromého úložiště
// (downloads/poukazy/<id objednávky>.pdf) a vrátí dočasný odkaz ke stažení.
import { PDFDocument, rgb } from 'npm:pdf-lib@1.17.1';
import fontkit from 'npm:@pdf-lib/fontkit@1.1.1';
import { SITE, signedDownload, uploadDownload } from './common.ts';
import { buildVoucherPdf } from './voucher-pdf.ts';

export const VOUCHER_LINK_SECONDS = 60 * 60 * 24 * 30; // odkaz na poukaz platí 30 dní
export const voucherCode = (orderId: string) => 'KV-' + orderId.replace(/-/g, '').slice(0, 8).toUpperCase().replace(/(.{4})(.{4})/, '$1-$2');
export const voucherPath = (orderId: string) => `poukazy/${orderId}.pdf`;

const get = async (path: string) => {
  const r = await fetch(`${SITE}/${path}`);
  if (!r.ok) throw new Error(`asset ${path} ${r.status}`);
  return new Uint8Array(await r.arrayBuffer());
};

// deno-lint-ignore no-explicit-any
export async function ensureVoucher(order: any, contactEmail: string): Promise<string | null> {
  const items = (order.items || []).filter((i: any) => i.voucher);
  if (!items.length) return null;
  const path = voucherPath(order.id);
  const existing = await signedDownload(path, VOUCHER_LINK_SECONDS, true);
  if (existing) return existing;

  const paid = order.paid_at ? new Date(order.paid_at) : new Date();
  const until = new Date(paid); until.setFullYear(until.getFullYear() + 1);
  const fmt = new Intl.DateTimeFormat('cs-CZ', { day: 'numeric', month: 'numeric', year: 'numeric', timeZone: 'Europe/Prague' });
  const validUntil = fmt.format(until), purchased = fmt.format(paid);

  const [bg, cinzel, corm500, corm600i, mul400, mul700] = await Promise.all([
    get('media/poukaz-bg.jpg'), get('fonts/poukaz/cinzel-600.ttf'), get('fonts/poukaz/cormorant-500.ttf'),
    get('fonts/poukaz/cormorant-600i.ttf'), get('fonts/poukaz/mulish-400.ttf'), get('fonts/poukaz/mulish-700.ttf')
  ]);
  const pdf = await buildVoucherPdf({ PDFDocument, rgb, fontkit }, { bg, cinzel, corm500, corm600i, mul400, mul700 }, {
    forName: order.gift_for || 'tebe',
    fromName: order.name || '',
    text: String(order.note || '').replace(/^Věnování:\s*/, ''),
    items: items.map((i: any) => ({ name: i.name, meta: i.meta, qty: i.qty })),
    code: voucherCode(order.id),
    validUntil,
    purchased,
    contact: `Poukaz uplatníte e-mailem na ${contactEmail} – uveďte kód poukazu a domluvíme termín nebo zaslání. Platí 12 měsíců od zakoupení.`
  });
  if (!(await uploadDownload(path, pdf))) return null;
  return await signedDownload(path, VOUCHER_LINK_SECONDS);
}
