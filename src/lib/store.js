// Obsah webu: výchozí hodnoty jsou v content.js, administrace ukládá přepisy.
// Přepisy se vkládají přímo do exportovaných objektů, takže stránky nic dalšího řešit nemusí.
import { useSyncExternalStore } from 'react';
import * as C from '../content.js';
import { arcana } from './tarot.js';
import { SUPABASE } from './config.js';
import { safeUrl, clip } from './safe.js';

export const SECTIONS = {
  brand: C.brand, links: C.links, home: C.home, about: C.about, community: C.community,
  blog: C.blog, shop: C.shop, checkout: C.checkout, sonia: C.sonia,
  lifePath: C.lifePath, arcana, seo: C.seo, legal: C.legal
};
export const DEFAULTS = structuredClone(SECTIONS);

const CACHE = 'kv-content-cache';
export const DRAFT = 'kv-admin-demo'; // demo režim administrace (bez Supabase)
export const hasBackend = () => !!(SUPABASE.url && SUPABASE.key);

let version = 0;
const subs = new Set();
const bump = () => { version++; subs.forEach(f => f()); };
export const useContentVersion = () => useSyncExternalStore(f => { subs.add(f); return () => subs.delete(f); }, () => version);

const replaceInPlace = (target, value) => {
  if (Array.isArray(target)) { target.length = 0; target.push(...value); return; }
  for (const k of Object.keys(target)) delete target[k];
  Object.assign(target, value);
};

// Uložený obsah se skládá přes výchozí: když v kódu později přibude nové pole, web nespadne.
const isObj = v => v && typeof v === 'object' && !Array.isArray(v);
export const mergeDeep = (def, val) => {
  if (val === undefined || val === null) return def;
  if (!isObj(def) || !isObj(val)) return val;
  const out = { ...def };
  for (const k of Object.keys(val)) out[k] = mergeDeep(def[k], val[k]);
  return out;
};

// data = { sekce: obsah } – chybějící sekce zůstávají výchozí
export function applyContent(data, notify = true) {
  for (const key of Object.keys(SECTIONS)) {
    const value = structuredClone(mergeDeep(DEFAULTS[key], data?.[key]));
    replaceInPlace(SECTIONS[key], value);
  }
  // odkazy z administrace pouštíme jen bezpečné (https, mailto, tel)
  for (const k of Object.keys(C.links)) C.links[k] = safeUrl(C.links[k]);
  C.sonia.videos?.forEach(v => { v.href = safeUrl(v.href); });
  C.community.channels?.forEach(ch => { ch.href = safeUrl(C.links[ch.id] || ch.href); });
  C.blog.posts?.forEach(tidyPost);
  upgradeShop();
  if (notify) bump();
}

// Uložená verze e-shopu z administrace může mít u e-knihy ještě starou obálku a popis (15. 12. 2026 přišla nová).
// Starý obrázek a starý text nahradíme novými z výchozího obsahu; vlastní úpravy z administrace zůstanou.
const OLD_EBOOK = { img: 'prod-atlas-kyvadlo', text: 'Kompletní průvodce prací s kyvadlem: základy a principy, testovací tabulky a šablony, diagnostika a harmonizace, ochrana a očista, rituály a pokročilé techniky.' };
function upgradeShop() {
  const defs = DEFAULTS.shop?.detail?.ebooky?.products || [];
  for (const p of C.shop.detail?.ebooky?.products || []) {
    const d = defs.find(x => x.name === p.name);
    if (!d) continue;
    if (p.img === OLD_EBOOK.img) p.img = d.img;
    if (p.text === OLD_EBOOK.text) p.text = d.text;
    if (p.digital && !p.file && d.file) p.file = d.file;
  }
  // nová dlaždice Dárkové poukazy (uložená verze z administrace ji ještě nemá)
  const dVoucher = (DEFAULTS.shop?.categories || []).find(c => c.id === 'poukazy');
  if (dVoucher && C.shop.categories && !C.shop.categories.some(c => c.id === 'poukazy')) C.shop.categories.push(structuredClone(dVoucher));
  const tile = (C.shop.categories || []).find(c => c.id === 'ebooky');
  const dTile = (DEFAULTS.shop?.categories || []).find(c => c.id === 'ebooky');
  if (tile && dTile && tile.img === OLD_EBOOK.img) tile.img = dTile.img;
}

// Článek vložený v administraci jako jeden blok textu s nadpisy ve stylu „# Nadpis“ / „## Mezititulek“
// rozdělíme na odstavce a mezititulky. Hlavní nadpis „# …“ se použije jako název ukázkového článku.
const TEMPLATE_TITLES = ['Ráno, které začíná u tebe', 'Prostor pro společné zastavení', 'Chvíle ticha uprostřed běžného dne'];
function tidyPost(post) {
  if (!Array.isArray(post.body) || !post.body.some(b => typeof b.p === 'string' && /(^|\n)\s*(#{1,3}\s|>\s)|\n\s*\n/.test(b.p))) return;
  const out = [];
  let title = null;
  for (const b of post.body) {
    if (typeof b.p !== 'string') { out.push(b); continue; }
    for (const chunk of b.p.split(/\n\s*\n/)) {
      const t = chunk.trim();
      if (!t) continue;
      const h1 = t.match(/^#\s+(.+)$/s), h = t.match(/^#{2,3}\s+(.+)$/s), q = t.match(/^>\s?(.+)$/s);
      if (h1) { if (!title && !out.length) title = h1[1].trim(); else out.push({ h: h1[1].trim() }); }
      else if (h) out.push({ h: h[1].trim() });
      else if (q) out.push({ q: q[1].trim() });
      else out.push({ p: t.replace(/\s*\n\s*/g, ' ') });
    }
  }
  post.body = out;
  if (title && (TEMPLATE_TITLES.includes(post.title) || !post.title)) {
    post.title = title;
    const plain = title.replace(/[^\p{L}\p{N}\s]/gu, '').trim();
    if (post.text && post.text.trim().startsWith(plain)) post.text = post.text.trim().slice(plain.length).trim();
  }
  delete post.demo;
}

const readJSON = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };

// Načte veřejný obsah z databáze (bez knihovny – stačí REST)
export async function fetchPublished() {
  const r = await fetch(`${SUPABASE.url}/rest/v1/content?select=key,data`, { headers: { apikey: SUPABASE.key, Authorization: `Bearer ${SUPABASE.key}` } });
  if (!r.ok) throw new Error('content ' + r.status);
  const rows = await r.json();
  return Object.fromEntries(rows.map(x => [x.key, x.data]));
}

// Spouští se před vykreslením webu
export function bootContent() {
  if (!hasBackend()) {
    const demo = readJSON(DRAFT);
    if (demo) applyContent(demo, false);
    return;
  }
  const cached = readJSON(CACHE);
  if (cached) applyContent(cached, false);
  fetchPublished()
    .then(data => {
      const json = JSON.stringify(data);
      if (json === JSON.stringify(cached)) return;
      try { localStorage.setItem(CACHE, json); } catch {}
      applyContent(data);
    })
    .catch(() => {});
}

// Pomocníci pro blog
export const slugify = t => String(t || '').normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const postSlug = p => p.slug || slugify(p.title);
// Skryté jsou jen původní ukázky ze šablony (bez úprav). Ukázka, kterou někdo v administraci přepsal, je skutečný článek.
export const isTemplateDemo = p => !!p?.demo && TEMPLATE_TITLES.includes(p.title) && !p.body?.length;
export const visiblePosts = () => (C.blog.posts || []).filter(p => !p.draft && !isTemplateDemo(p)).sort((a, b) => (b.date || '').localeCompare(a.date || ''));
export const featuredPost = () => { const v = visiblePosts(); return v.find(p => p.featured) || v[0]; };

// Odeslání formuláře do databáze (objednávka, zpráva, odběr). Bez databáze nic nedělá – formuláře jdou e-mailem.
export async function submit(table, row) {
  if (!hasBackend()) return false;
  try {
    const r = await fetch(`${SUPABASE.url}/rest/v1/${table}`, {
      method: 'POST',
      headers: { apikey: SUPABASE.key, Authorization: `Bearer ${SUPABASE.key}`, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
      body: JSON.stringify(Object.fromEntries(Object.entries(row).map(([k, v]) => [k, clip(v)])))
    });
    return r.ok;
  } catch { return false; }
}
