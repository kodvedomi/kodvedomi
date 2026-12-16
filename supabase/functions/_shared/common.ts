// Sdílené pomocníky pro platební funkce (Supabase Edge Functions, Deno).
import defaults from './defaults.json' with { type: 'json' };

export const SITE = 'https://kodvedomi.com';
const ALLOWED = [SITE, 'https://www.kodvedomi.com', 'https://kodvedomi.github.io', 'http://localhost:5173', 'http://localhost:4173'];

export const cors = (req: Request) => {
  const o = req.headers.get('origin') || '';
  return {
    'Access-Control-Allow-Origin': ALLOWED.includes(o) ? o : SITE,
    'Access-Control-Allow-Headers': 'authorization, apikey, content-type, x-client-info',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    Vary: 'Origin'
  };
};
export const siteFor = (req: Request) => {
  const o = req.headers.get('origin') || '';
  return ALLOWED.includes(o) ? o : SITE;
};
export const json = (req: Request, body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors(req), 'Content-Type': 'application/json' } });

// ---------- Supabase (servisní klíč – jen na serveru) ----------
const SB_URL = Deno.env.get('SUPABASE_URL')!;
const serviceKey = () => {
  const keys = Deno.env.get('SUPABASE_SECRET_KEYS');
  if (keys) { try { return JSON.parse(keys).default; } catch { /* níže */ } }
  return Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
};
export async function db(path: string, init: RequestInit = {}) {
  const k = serviceKey();
  const r = await fetch(`${SB_URL}/rest/v1/${path}`, {
    ...init,
    headers: { apikey: k, Authorization: `Bearer ${k}`, 'Content-Type': 'application/json', Prefer: 'return=representation', ...(init.headers || {}) }
  });
  const t = await r.text();
  if (!r.ok) throw new Error(`db ${r.status}: ${t}`);
  return t ? JSON.parse(t) : null;
}
export const lastStorageError = { v: '' };
export const storageKeys = () => [Deno.env.get('SUPABASE_SERVICE_ROLE_KEY'), serviceKey()].filter((k, i, a): k is string => !!k && a.indexOf(k) === i);
export async function uploadDownload(path: string, bytes: Uint8Array, type = 'application/pdf') {
  for (const k of storageKeys()) {
    const r = await fetch(`${SB_URL}/storage/v1/object/downloads/${path.split('/').map(encodeURIComponent).join('/')}`, {
      method: 'POST', headers: { apikey: k, Authorization: `Bearer ${k}`, 'Content-Type': type, 'x-upsert': 'true' }, body: bytes
    });
    if (r.ok) return true;
    console.error(`upload ${path} ${r.status}: ${(await r.text()).slice(0, 300)}`);
  }
  return false;
}
export async function signedDownload(file: string, seconds = 60 * 60 * 24 * 7, quiet = false) {
  // Úložiště zkusíme nejdřív se servisním klíčem ve formátu JWT (legacy), pak s novým tajným klíčem.
  for (const k of storageKeys()) {
    const r = await fetch(`${SB_URL}/storage/v1/object/sign/downloads/${file.split('/').map(encodeURIComponent).join('/')}`, {
      method: 'POST', headers: { apikey: k, Authorization: `Bearer ${k}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ expiresIn: seconds })
    });
    const t = await r.text();
    if (r.ok) {
      const j = JSON.parse(t);
      const u = j.signedURL || j.signedUrl;
      if (u) return u.startsWith('http') ? u : `${SB_URL}/storage/v1${u}`;
    }
    if (quiet) continue;
    console.error(`signedDownload ${file} (${k.slice(0, 8)}…) ${r.status}: ${t.slice(0, 300)}`);
    try { const e = JSON.parse(t); lastStorageError.v = `${r.status} ${e.error || ''} ${e.message || ''}`.trim(); } catch { lastStorageError.v = String(r.status); }
  }
  return null;
}

// ---------- Ceník: výchozí z kódu + přepisy z administrace ----------
const isObj = (v: unknown): v is Record<string, unknown> => !!v && typeof v === 'object' && !Array.isArray(v);
const mergeDeep = (def: any, val: any): any => {
  if (val === undefined || val === null) return def;
  if (!isObj(def) || !isObj(val)) return val;
  const out: Record<string, unknown> = { ...def };
  for (const k of Object.keys(val)) out[k] = mergeDeep((def as any)[k], (val as any)[k]);
  return out;
};

export type CatalogItem = { name: string; meta: string; price: number; physical: boolean; digital: boolean; file?: string; voucherOnly?: boolean };
export const itemKey = (name: string, meta: string) => `${String(name || '').trim()}|${String(meta || '').trim()}`;

export async function loadCatalog() {
  const rows: { key: string; data: unknown }[] = await db('content?select=key,data&key=in.(shop,checkout)');
  const by = Object.fromEntries(rows.map(r => [r.key, r.data]));
  const shop = mergeDeep((defaults as any).shop, by.shop);
  const checkout = mergeDeep((defaults as any).checkout, by.checkout);
  const items = new Map<string, CatalogItem>();
  // Soubor ke stažení: když ho produkt uložený v administraci nemá, vezme se z výchozího ceníku podle názvu.
  const defaultFiles = new Map<string, string>();
  for (const d of Object.values<any>((defaults as any).shop.detail || {})) for (const p of d.products || []) if (p.file) defaultFiles.set(p.name, p.file);
  const ok = (x: any) => !x?.soon && typeof x?.price === 'number' && x.price > 0;
  for (const d of Object.values<any>(shop.detail || {})) {
    for (const g of d.groups || []) for (const it of g.items || []) {
      if (ok(it)) items.set(itemKey(it.name, it.meta || ''), { name: it.name, meta: it.meta || '', price: it.price, physical: false, digital: false });
    }
    for (const p of d.products || []) {
      if (!ok(p)) continue;
      const metas = p.variants?.length ? p.variants.map((v: string) => [p.meta, v].filter(Boolean).join(' · ')) : [p.meta || ''];
      const file = p.file || (p.digital ? defaultFiles.get(p.name) : undefined) || undefined;
      for (const meta of metas) items.set(itemKey(p.name, meta), { name: p.name, meta, price: p.price, physical: !!p.physical, digital: !!p.digital, file });
      // dárkový poukaz na produkt s variantami (variantu si vybere obdarovaný)
      if (p.variants?.length && !items.has(itemKey(p.name, p.meta || ''))) items.set(itemKey(p.name, p.meta || ''), { name: p.name, meta: p.meta || '', price: p.price, physical: !!p.physical, digital: !!p.digital, file, voucherOnly: true });
    }
  }
  return { items, brand: (defaults as any).brand as { email: string; phone: string }, shipping: checkout.shipping as { id: string; label: string; price: number; digital?: boolean }[], giftWrap: checkout.giftWrap as { label: string; price: number } };
}

// ---------- Stripe přes REST (bez knihovny) ----------
const form = (obj: Record<string, unknown>, prefix = '', out = new URLSearchParams()) => {
  for (const [k, v] of Object.entries(obj)) {
    if (v === undefined || v === null) continue;
    const key = prefix ? `${prefix}[${k}]` : k;
    if (typeof v === 'object') form(v as Record<string, unknown>, key, out);
    else out.append(key, String(v));
  }
  return out;
};
export async function stripe(path: string, params?: Record<string, unknown>, method = params ? 'POST' : 'GET') {
  const key = Deno.env.get('STRIPE_SECRET_KEY');
  if (!key) throw new Error('Chybí STRIPE_SECRET_KEY');
  const r = await fetch(`https://api.stripe.com/v1/${path}`, {
    method,
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/x-www-form-urlencoded', 'Stripe-Version': '2025-03-31.basil' },
    body: params ? form(params) : undefined
  });
  const j = await r.json();
  if (!r.ok) throw new Error(`stripe ${r.status}: ${j?.error?.message || ''}`);
  return j;
}

// Ověření podpisu webhooku (Stripe-Signature: t=…,v1=…)
export async function verifyStripeSignature(body: string, header: string | null, secret: string, toleranceSec = 300) {
  if (!header) return false;
  const t = header.split(',').find(p => p.startsWith('t='))?.slice(2);
  const sigs = header.split(',').filter(p => p.startsWith('v1=')).map(p => p.slice(3));
  if (!t || !sigs.length) return false;
  if (Math.abs(Date.now() / 1000 - Number(t)) > toleranceSec) return false;
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const mac = new Uint8Array(await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(`${t}.${body}`)));
  const hex = [...mac].map(b => b.toString(16).padStart(2, '0')).join('');
  return sigs.some(s => s.length === hex.length && [...s].reduce((a, c, i) => a | (c.charCodeAt(0) ^ hex.charCodeAt(i)), 0) === 0);
}
