import { useEffect, useState } from 'react';
import { PageTitle } from '../components/Ornaments.jsx';
import { Line } from '../components/Icons.jsx';
import { brand } from '../content.js';
import { cart } from '../lib/cart.js';
import { deliver } from '../lib/notify.js';
import { FUNCTIONS, SUPABASE } from '../lib/config.js';

const czk = n => new Intl.NumberFormat('cs-CZ').format(n) + ' Kč';

// Návrat z platební brány: ?platba=cs_…#dekujeme
export default function Thanks() {
  const [session] = useState(() => new URLSearchParams(location.search).get('platba') || '');
  const [st, setSt] = useState({ loading: !!session });

  useEffect(() => {
    if (!session) return;
    let alive = true, tries = 0;
    const check = async () => {
      try {
        const r = await fetch(`${FUNCTIONS}/order-status`, { method: 'POST', headers: { 'Content-Type': 'application/json', apikey: SUPABASE.key }, body: JSON.stringify({ session }) });
        const j = await r.json();
        if (!alive) return;
        if (!r.ok) return setSt({ error: j.error || 'Stav platby se nepodařilo ověřit.' });
        if (!j.paid && tries++ < 5) { setTimeout(check, 2500); return setSt({ loading: true }); }
        setSt(j);
        if (j.paid) {
          cart.clear();
          // Sonii jednou pošleme upozornění e-mailem (podrobnosti má v administraci)
          const flag = 'kv-paid-' + session;
          let sent = false; try { sent = !!localStorage.getItem(flag); localStorage.setItem(flag, '1'); } catch {}
          if (!sent && j.order) {
            const lines = (j.order.items || []).map(x => `- ${x.name}${x.meta ? ' (' + x.meta + ')' : ''} × ${x.qty}`).join('\n');
            deliver(`Web: ZAPLACENÁ objednávka – ${j.order.name} – ${czk(j.order.total)}`, `ZAPLACENO KARTOU (Stripe)\nObjednávka ${j.order.id}\n\n${lines}${j.order.voucher ? `\n\nDÁRKOVÝ CERTIFIKÁT (voucher)${j.order.giftFor ? ' pro: ' + j.order.giftFor : ''} – připravit a poslat zákazníkovi e-mailem.` : ''}\n\nDoprava: ${j.order.shipping}\nCELKEM: ${czk(j.order.total)}\n\nZákazník: ${j.order.name}, ${j.order.email}\nVšechny údaje najdeš v administraci → Objednávky.`, { name: j.order.name, email: j.order.email }).catch(() => {});
          }
        }
      } catch {
        if (alive) setSt({ error: 'Nepodařilo se spojit se serverem.' });
      }
    };
    check();
    return () => { alive = false; };
  }, [session]);

  const back = <a href="#eshop" className="pill-btn">Zpět do e-shopu <Line.arrow /></a>;

  if (!session) return (
    <section className="wrap">
      <PageTitle title="Děkujeme" lotus={false} />
      <div className="card cart-empty"><p>Tady se po zaplacení zobrazí potvrzení objednávky.</p>{back}</div>
    </section>
  );

  return (
    <section className="wrap">
      <PageTitle title="Děkujeme" subtitle={st.paid ? 'Platba proběhla v pořádku' : 'Ověřujeme platbu'} lotus={false} />
      <div className="card cart-empty" role="status" aria-live="polite">
        {st.loading && <p>Chvilku strpení, ověřujeme platbu…</p>}
        {st.error && <p>{st.error} Pokud ti z karty odešly peníze, napiš prosím na <a href={`mailto:${brand.email}`}>{brand.email}</a>.</p>}
        {!st.loading && !st.error && !st.paid && (
          <p>Platbu zatím nevidíme jako dokončenou. Pokud platba proběhla, potvrzení ti přijde e-mailem. Jinak se můžeš <a href="#kosik">vrátit do košíku</a> a zkusit to znovu.</p>
        )}
        {st.paid && (
          <>
            <p>Objednávka <b>{st.order?.id}</b> je zaplacená. Potvrzení platby ti posíláme na <b>{st.order?.email}</b>.</p>
            {!!st.downloads?.length && (
              <div className="downloads">
                <p><b>Tvoje e-knihy ke stažení</b> (odkaz platí 7 dní, ulož si soubor do počítače nebo telefonu):</p>
                {st.downloads.map(d => <a key={d.url} className="pill-btn pill-btn--caps" href={d.url} target="_blank" rel="noopener noreferrer">Stáhnout {d.name}</a>)}
              </div>
            )}
            {st.order?.voucher && <p>Objednávku máš jako <b>dárkový certifikát</b>. Certifikát ti pošleme e-mailem{st.downloads?.length ? ', e-knihu si můžeš stáhnout už teď a obdarovanému ji předat' : ''}.</p>}
            <p>Sonia se ti brzy ozve s dalšími kroky.</p>
          </>
        )}
        {back}
      </div>
    </section>
  );
}
