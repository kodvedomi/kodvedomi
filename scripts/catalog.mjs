// Vytáhne výchozí ceník (shop + checkout) z src/content.js pro serverovou funkci checkout.
// Ceny se tak ověřují na serveru a návštěvník je nemůže v prohlížeči podvrhnout.
import { writeFileSync } from 'node:fs';
const { shop, checkout, brand } = await import('../src/content.js');
const out = new URL('../supabase/functions/_shared/defaults.json', import.meta.url);
writeFileSync(out, JSON.stringify({ shop, checkout, brand: { email: brand.email, phone: brand.phone } }, null, 1) + '\n');
console.log('Ceník uložen do', out.pathname);
