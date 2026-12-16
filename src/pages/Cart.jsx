import { useState, useMemo } from 'react';
import { botGuard } from '../lib/safe.js';
import { submit as saveRow } from '../lib/store.js';
import { deliver } from '../lib/notify.js';
import { brand, checkout, shop } from '../content.js';
import { PageTitle, Trap } from '../components/Ornaments.jsx';
import { Line } from '../components/Icons.jsx';
import { cart, useCart } from '../lib/cart.js';
import { CARD_PAYMENTS, FUNCTIONS, SUPABASE } from '../lib/config.js';

const cardOn = () => { if (CARD_PAYMENTS) return true; try { return localStorage.getItem('kv-pay-test') === '1'; } catch { return false; } };

const czk = n => new Intl.NumberFormat('cs-CZ').format(n) + ' Kč';
const GIFT_IDEAS = [
  'Přeji ti krásné chvíle na cestě k sobě a hodně světla na každý další krok.',
  'Ať ti tento dárek přinese klid, radost a nové poznání.',
  'Z celého srdce ti přeji, ať tě vědomí vede tam, kde je tvé srdce doma.'
];

export default function Cart() {
  const items = useCart();
  const [f, setF] = useState({ name: '', phone: '', email: '', street: '', city: '', zip: '', ship: 'email', ico: '', company: '', giftFor: '', giftText: '', wrap: false, terms: false, gdpr: false, news: false, digital: false });
  const guard = useMemo(botGuard, []);
  const [err, setErr] = useState('');
  const [sent, setSent] = useState(false);
  const set = k => e => setF({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });

  const needPost = items.some(x => x.physical && !x.voucher);
  const hasVoucher = items.some(x => x.voucher);
  // e-knihy poznáme i u položek, které se do košíku přidaly dřív (podle aktuálního ceníku)
  const digitalNames = new Set(Object.values(shop.detail || {}).flatMap(d => (d.products || []).filter(p => p.digital).map(p => p.name)));
  const hasDigital = items.some(x => !x.voucher && (x.digital || digitalNames.has(x.name)));
  // bez fyzického zboží jen elektronické doručení (poukazy, služby a e-knihy se poštou neposílají)
  const options = checkout.shipping.filter(s => (needPost ? !s.digital : s.digital));
  const wrap = needPost && f.wrap;
  const ship = options.find(s => s.id === f.ship) || options[0];
  const physical = !ship.digital;
  const sub = items.reduce((a, x) => a + x.price * x.qty, 0);
  const total = sub + ship.price + (wrap ? checkout.giftWrap.price : 0);

  const [busy, setBusy] = useState(false);
  const submit = async e => {
    e.preventDefault();
    if (!guard.ok(e.currentTarget)) { setSent('ok'); return; }
    if (!items.length) return setErr('Košík je prázdný.');
    if (!f.name.trim() || !/^\S+@\S+\.\S+$/.test(f.email) || !f.phone.trim()) return setErr('Vyplň prosím jméno a příjmení, telefon a e-mail.');
    if ((physical || wrap) && (!f.street.trim() || !f.city.trim() || !f.zip.trim())) return setErr('Pro doručení poštou vyplň prosím adresu.');
    if (!f.terms || !f.gdpr) return setErr('Pro odeslání objednávky je potřeba souhlas s obchodními podmínkami a zpracováním osobních údajů.');
    if (hasVoucher && !f.giftFor.trim()) return setErr('Napiš prosím, pro koho je dárkový poukaz.');
    if (cardOn() && hasDigital && !f.digital) return setErr('U e-knihy je potřeba potvrdit souhlas se zpřístupněním ke stažení hned po zaplacení.');
    setErr('');
    if (cardOn()) {
      setBusy(true);
      try {
        const r = await fetch(`${FUNCTIONS}/checkout`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', apikey: SUPABASE.key },
          body: JSON.stringify({ items: items.map(x => ({ name: x.name, meta: x.meta || '', qty: x.qty, voucher: !!x.voucher })), ship: ship.id, wrap, customer: f })
        });
        const j = await r.json().catch(() => ({}));
        if (r.ok && j.url) {
          // přihlášení k newsletteru z košíku → do seznamu odběratelů v administraci
          if (f.news) await saveRow('subscribers', { name: f.name, email: f.email, source: 'objednávka' }).catch(() => {});
          window.location.href = j.url; return;
        }
        setErr(j.error || 'Platbu se teď nepodařilo připravit. Zkus to prosím za chvíli znovu.');
      } catch {
        setErr('Nepodařilo se spojit s platební bránou. Zkontroluj připojení a zkus to znovu.');
      }
      setBusy(false);
      return;
    }
    const lines = items.map(x => `- ${x.voucher ? 'DÁRKOVÝ POUKAZ: ' : ''}${x.name}${x.meta ? ' (' + x.meta + ')' : ''} × ${x.qty} = ${czk(x.price * x.qty)}`).join('\n');
    const body = `OBJEDNÁVKA Z WEBU KÓD VĚDOMÍ\n\n${lines}\n\nDoprava: ${ship.label} (${czk(ship.price)})${wrap ? `\nDárkové balení s poštou: ${czk(checkout.giftWrap.price)}` : ''}${hasVoucher ? `\nDárkový poukaz pro: ${f.giftFor}${f.giftText ? '\nVěnování: ' + f.giftText : ''}` : ''}\nCELKEM: ${czk(total)}\n\nJméno a příjmení: ${f.name}\nTelefon: ${f.phone}\nE-mail: ${f.email}\nAdresa: ${[f.street, f.city, f.zip].filter(Boolean).join(', ') || '-'}\nFirma / IČO: ${[f.company, f.ico].filter(Boolean).join(', ') || '-'}\n\nSouhlas s obchodními podmínkami: ano\nSouhlas se zpracováním osobních údajů: ano\nOdběr novinek: ${f.news ? 'ano' : 'ne'}`;
    if (f.news) saveRow('subscribers', { name: f.name, email: f.email, source: 'objednávka' });
    saveRow('orders', { name: f.name, email: f.email, phone: f.phone, items, shipping: ship.label, shipping_price: ship.price, gift_wrap: wrap, voucher: hasVoucher, gift_for: f.giftFor, note: f.giftText ? 'Věnování: ' + f.giftText : null, address: [f.street, f.city, f.zip].filter(Boolean).join(', '), company: f.company, ico: f.ico, newsletter: f.news, total, status: 'nová' });
    setBusy(true);
    const res = await deliver(`Web: objednávka – ${f.name} – ${czk(total)}`, body, { name: f.name, email: f.email });
    setBusy(false);
    setSent(res);
    if (res === 'ok') { cart.clear(); window.scrollTo({ top: 0, behavior: 'smooth' }); }
  };

  if (sent === 'ok') return (
    <section className="wrap">
      <PageTitle title="Děkujeme" subtitle="Objednávka je odeslaná" lotus={false} />
      <div className="card cart-empty" role="status">
        <p>Sonia vám objednávku brzy potvrdí e-mailem a pošle pokyny k platbě.</p>
        <a href="#eshop" className="pill-btn">Zpět do e-shopu <Line.arrow /></a>
      </div>
    </section>
  );

  return (
    <section className="wrap">
      <PageTitle title="Košík" subtitle="Tvoje objednávka" lead="Bez registrace, jen pár údajů." lotus={false} />
      {!items.length ? (
        <div className="card cart-empty">
          <p>Košík je zatím prázdný.</p>
          <a href="#eshop" className="pill-btn">Prohlédnout e-shop <Line.arrow /></a>
        </div>
      ) : (
        <div className="checkout">
          <form className="card checkout__form" onSubmit={submit} noValidate>
            <Trap />
            <h2 className="gold-caps">Kontaktní údaje</h2>
            <label><span>Jméno a příjmení *</span><input id="c-name" autoComplete="name" value={f.name} onChange={set('name')} /></label>
            <div className="row2">
              <label><span>Telefon *</span><input id="c-phone" type="tel" autoComplete="tel" value={f.phone} onChange={set('phone')} /></label>
              <label><span>E-mail *</span><input id="c-email" type="email" autoComplete="email" value={f.email} onChange={set('email')} /></label>
            </div>

            <h2 className="gold-caps">Doprava</h2>
            {needPost && <p className="ship__hint">V košíku máš fyzický produkt, proto vyber doručení. Služby ti pošleme e-mailem, e-knihy si stáhneš hned po zaplacení.{hasVoucher && <> <b>Dárkový poukaz se poštou neposílá</b>, stáhneš ho hned po zaplacení jako PDF.</>}</p>}
            {!needPost && <p className="ship__hint">Vše dostaneš elektronicky.{hasVoucher && <> <b>Dárkový poukaz se poštou (Zásilkovna, Balíkovna) neposílá</b>, stáhneš ho hned po zaplacení jako PDF k vytištění nebo poslání.</>}</p>}
            <div className="ship">
              {options.map(s => (
                <label key={s.id} className={`ship__opt${ship.id === s.id ? ' is-on' : ''}`}>
                  <input type="radio" name="ship" value={s.id} checked={ship.id === s.id} onChange={set('ship')} />
                  <span><b>{s.label}</b><em>{s.note}</em></span>
                  <strong>{s.price ? czk(s.price) : 'zdarma'}</strong>
                </label>
              ))}
            </div>

            <h2 className="gold-caps">Adresa {physical || wrap ? '*' : '(pro fakturu)'}</h2>
            <label><span>Ulice a číslo</span><input id="c-street" autoComplete="street-address" value={f.street} onChange={set('street')} /></label>
            <div className="row2">
              <label><span>Město</span><input id="c-city" autoComplete="address-level2" value={f.city} onChange={set('city')} /></label>
              <label><span>PSČ</span><input id="c-zip" autoComplete="postal-code" value={f.zip} onChange={set('zip')} /></label>
            </div>
            <div className="row2">
              <label><span>Firma (nepovinné)</span><input id="c-company" autoComplete="organization" value={f.company} onChange={set('company')} /></label>
              <label><span>IČO (nepovinné)</span><input id="c-ico" inputMode="numeric" value={f.ico} onChange={set('ico')} /></label>
            </div>

            {hasVoucher && (
              <>
                <h2 className="gold-caps">Dárkový poukaz</h2>
                <p className="ship__hint">Poukaz ti hned po zaplacení vytvoříme jako krásné PDF ke stažení a vytištění. Ceny na něm nebudou, platí 12 měsíců.</p>
                <label><span>Pro koho je poukaz * <small>(jméno tak, jak má být na poukazu)</small></span><input id="c-giftfor" maxLength={80} value={f.giftFor} onChange={set('giftFor')} placeholder="např. Petra Nováková" /></label>
                <label><span>Věnování na poukaz (nepovinné)</span><textarea id="c-gifttext" rows={3} maxLength={300} value={f.giftText} onChange={set('giftText')} placeholder="Napiš pár slov pro obdarovaného, nebo vyber návrh níže." /></label>
                <div className="variants gift-ideas" role="group" aria-label="Návrhy věnování">
                  {GIFT_IDEAS.map(t => <button key={t} type="button" className={`chip${f.giftText === t ? ' is-on' : ''}`} onClick={() => setF({ ...f, giftText: t })}>{t}</button>)}
                </div>
                <p className="field__count">{f.giftText.length} / 300</p>
              </>
            )}
            {needPost && (
              <>
                <h2 className="gold-caps">Dárek</h2>
                <label className="check"><input id="c-wrap" type="checkbox" checked={f.wrap} onChange={set('wrap')} /><span><b>{checkout.giftWrap.label}</b> (+ {czk(checkout.giftWrap.price)})</span></label>
              </>
            )}

            <h2 className="gold-caps">Souhlasy</h2>
            <label className="check"><input id="c-terms" type="checkbox" checked={f.terms} onChange={set('terms')} /><span>Souhlasím s <a href="#podminky">obchodními podmínkami</a> *</span></label>
            <label className="check"><input id="c-gdpr" type="checkbox" checked={f.gdpr} onChange={set('gdpr')} /><span>Souhlasím se <a href="#gdpr">zpracováním osobních údajů (GDPR)</a> *</span></label>
            {cardOn() && hasDigital && <label className="check"><input id="c-digital" type="checkbox" checked={f.digital} onChange={set('digital')} /><span>Souhlasím, aby mi e-kniha byla zpřístupněna ke stažení hned po zaplacení, a beru na vědomí, že tím ztrácím právo odstoupit od smlouvy do 14 dnů. *</span></label>}
            <label className="check"><input id="c-news" type="checkbox" checked={f.news} onChange={set('news')} /><span>Chci dostávat newsletter Kódu Vědomí</span></label>
            {err && <p className="lc__err" role="alert">{err}</p>}
            <button className="pill-btn pill-btn--caps" type="submit" disabled={busy}>{busy ? (cardOn() ? 'Přesměrovávám na platbu…' : 'Odesílám…') : (cardOn() ? `Zaplatit ${czk(total)}` : 'Odeslat objednávku')}</button>
            {cardOn() && <p className="shopnote">Platba kartou, Apple Pay nebo Google Pay na zabezpečené stránce Stripe. Potvrzení přijde e-mailem.</p>}
            {sent === 'ok' && <p className="booking__ok" role="status">Děkujeme, objednávku jsme odeslali. Sonia vám objednávku brzy potvrdí e-mailem.</p>}
          {sent === 'mail' && <p className="booking__ok" role="status">Otevřeli jsme ti e-mail se zprávou – stačí ho odeslat. Pokud se neotevřel, napiš na {brand.email}.</p>}
          </form>

          <aside className="card checkout__sum">
            <h2 className="gold-caps">Shrnutí</h2>
            <ul className="sum">
              {items.map(x => (
                <li key={x.id}>
                  <div><b>{x.voucher && <span className="sum__gift">Dárkový poukaz: </span>}{x.name}</b><em>{x.meta}</em></div>
                  <div className="qty">
                    <button type="button" onClick={() => cart.setQty(x.id, x.qty - 1)} aria-label="Ubrat">−</button>
                    <span>{x.qty}</span>
                    <button type="button" onClick={() => cart.setQty(x.id, x.qty + 1)} aria-label="Přidat">+</button>
                  </div>
                  <strong>{czk(x.price * x.qty)}</strong>
                </li>
              ))}
            </ul>
            <p className="sum__row"><span>Doprava</span><span>{ship.price ? czk(ship.price) : 'zdarma'}</span></p>
            {wrap && <p className="sum__row"><span>Dárkové balení</span><span>{czk(checkout.giftWrap.price)}</span></p>}
            <p className="sum__row sum__total"><span>Celkem</span><span>{czk(total)}</span></p>
            {!cardOn() && <p className="shopnote">Platbu kartou, Apple Pay a Google Pay s automatickou fakturou připravujeme. Zatím ti objednávku potvrdíme e-mailem.</p>}
          </aside>
        </div>
      )}
    </section>
  );
}
