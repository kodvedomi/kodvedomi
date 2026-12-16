// Vykreslení dárkového poukazu do PDF (A4 na šířku). Knihovny se předávají zvenku,
// aby šel stejný kód spustit v Supabase (Deno, npm:pdf-lib) i v testu (Node).

export type VoucherData = {
  forName: string;          // pro koho
  fromName?: string;        // kdo daruje
  text?: string;            // věnování
  items: { name: string; meta?: string; qty?: number }[];
  code: string;             // KV-XXXX-XXXX
  validUntil: string;       // „16. 12. 2027“
  contact: string;          // jak poukaz uplatnit
};
export type VoucherAssets = { bg: Uint8Array; cinzel: Uint8Array; corm500: Uint8Array; corm600i: Uint8Array; mul400: Uint8Array; mul700: Uint8Array };

// deno-lint-ignore no-explicit-any
export async function buildVoucherPdf(lib: { PDFDocument: any; rgb: any; fontkit: any }, a: VoucherAssets, d: VoucherData): Promise<Uint8Array> {
  const { PDFDocument, rgb, fontkit } = lib;
  const doc = await PDFDocument.create();
  doc.registerFontkit(fontkit);
  doc.setTitle(`Dárkový poukaz Kód Vědomí – ${d.forName}`);
  doc.setAuthor('Kód Vědomí');
  const W = 842, H = 595;
  const page = doc.addPage([W, H]);
  const bg = await doc.embedJpg(a.bg);
  page.drawImage(bg, { x: 0, y: 0, width: W, height: H });

  const f = {
    caps: await doc.embedFont(a.cinzel, { subset: true }),
    serif: await doc.embedFont(a.corm500, { subset: true }),
    italic: await doc.embedFont(a.corm600i, { subset: true }),
    body: await doc.embedFont(a.mul400, { subset: true }),
    bold: await doc.embedFont(a.mul700, { subset: true })
  };
  const gold = rgb(0.6, 0.45, 0.2), plum = rgb(0.29, 0.12, 0.36), ink = rgb(0.25, 0.18, 0.3);

  // y = vzdálenost od horního okraje
  const center = (t: string, font: any, size: number, y: number, color = ink, spacing = 0) => {
    const w = font.widthOfTextAtSize(t, size) + spacing * Math.max(0, t.length - 1);
    if (!spacing) return page.drawText(t, { x: (W - w) / 2, y: H - y, size, font, color });
    let x = (W - w) / 2;
    for (const ch of t) { page.drawText(ch, { x, y: H - y, size, font, color }); x += font.widthOfTextAtSize(ch, size) + spacing; }
  };
  const wrap = (t: string, font: any, size: number, maxW: number) => {
    const lines: string[] = [];
    for (const para of t.split(/\n+/)) {
      let line = '';
      for (const word of para.split(/\s+/).filter(Boolean)) {
        const test = line ? line + ' ' + word : word;
        if (font.widthOfTextAtSize(test, size) <= maxW) line = test;
        else { if (line) lines.push(line); line = word; }
      }
      if (line) lines.push(line);
    }
    return lines;
  };
  const fit = (t: string, font: any, size: number, maxW: number, min = 14) => {
    while (size > min && font.widthOfTextAtSize(t, size) > maxW) size -= 1;
    return size;
  };

  center('DÁRKOVÝ POUKAZ', f.caps, 34, 178, gold, 3);
  center('Kód Vědomí · Staré poznání v novém jazyce', f.italic, 15, 200, plum);

  center('PRO', f.bold, 8.5, 222, gold, 1.5);
  center(d.forName, f.italic, fit(d.forName, f.italic, 30, 620, 18), 246, plum);
  // ozdobná linka
  page.drawLine({ start: { x: W / 2 - 120, y: H - 260 }, end: { x: W / 2 - 12, y: H - 260 }, thickness: 0.8, color: gold });
  page.drawLine({ start: { x: W / 2 + 12, y: H - 260 }, end: { x: W / 2 + 120, y: H - 260 }, thickness: 0.8, color: gold });
  page.drawCircle({ x: W / 2, y: H - 260, size: 3, color: gold });

  // obsah poukazu
  center('POUKAZ OPRAVŇUJE K', f.bold, 8.5, 288, gold, 1.5);
  const lines = d.items.map(i => `${i.qty && i.qty > 1 ? i.qty + '× ' : ''}${i.name}${i.meta ? ' – ' + i.meta : ''}`);
  const itemSize = lines.length > 5 ? 13 : lines.length > 3 ? 15 : 17;
  let y = 312;
  for (const l of lines.slice(0, 8)) {
    for (const part of wrap(l, f.serif, itemSize, 600)) { center(part, f.serif, itemSize, y, ink); y += itemSize + 4; }
  }
  if (lines.length > 8) { center(`a další (${lines.length - 8})`, f.serif, itemSize, y, ink); y += itemSize + 4; }

  // věnování
  if (d.text?.trim()) {
    y += 14;
    const ded = wrap(`„${d.text.trim()}“`, f.italic, 15, 560).slice(0, 5);
    for (const l of ded) { center(l, f.italic, 15, y, plum); y += 19; }
  }

  // spodní řádek
  const by = H - 92;
  const left = `Kód poukazu: ${d.code}`, mid = `Platnost do ${d.validUntil}`, right = d.fromName ? `Daruje: ${d.fromName}` : '';
  page.drawText(left, { x: 150, y: H - by, size: 10, font: f.bold, color: plum });
  const mw = f.bold.widthOfTextAtSize(mid, 10);
  page.drawText(mid, { x: (W - mw) / 2, y: H - by, size: 10, font: f.bold, color: plum });
  if (right) {
    const rs = fit(right, f.body, 10, 220, 7);
    page.drawText(right, { x: W - 150 - f.body.widthOfTextAtSize(right, rs), y: H - by, size: rs, font: f.body, color: plum });
  }
  center(d.contact, f.body, 8.5, H - 72, ink);
  return await doc.save();
}
