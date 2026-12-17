// Veškerý obsah webu na jednom místě – texty dodala Sonia Edde (13. 11. 2026).
// Stejný soubor později použije i mobilní aplikace. Obrázky leží v /public/media.

import { safeImg } from './lib/safe.js';

export const m = name => `media/${name}`;
// Obrázek z obsahu: krátký název ('blog-1') = soubor v /media, jinak plná adresa (nahraný obrázek z administrace).
export const img = n => !n ? '' : /^(https?:|data:|blob:|media\/)/.test(n) ? safeImg(n) : /^[\w.-]+$/.test(n) ? `media/${n}.webp` : '';

export const brand = {
  name: 'Kód Vědomí',
  claim: 'Staré poznání v novém jazyce',
  footerLine: 'Vaše cesta k transformaci začíná pochopením vlastního kódu.',
  company: { name: 'Kód Vědomí s.r.o.', ico: '29582016', dic: 'CZ29582016', address: 'Kaprova 42/14, Staré Město, 110 00 Praha', databox: 'nm6sgmf' },
  email: 'info@kodvedomi.com',
  phone: '',
  contactLead: 'Máš dotaz, poptávku nebo chceš spolupracovat? Napiš mi.'
};

export const links = {
  herohero: 'https://herohero.co/successfulngzohswuvqgaj',
  facebook: 'https://www.facebook.com/groups/417158089517198/',
  instagram: 'https://www.instagram.com/kodvedomi/',
  youtube: 'https://www.youtube.com/channel/UCtvHRFkmmlXyvImavbdlEAQ'
};

// Pořadí menu podle zadání Sonie
export const nav = [
  { id: 'domu', label: 'Úvodní stránka', short: 'Úvod' },
  { id: 'o-mne', label: 'O mně' },
  { id: 'komunita', label: 'Komunita' },
  { id: 'blog', label: 'Blog' },
  { id: 'eshop', label: 'E-shop' },
  { id: 'sonia', label: 'Sonia Edde' },
  { id: 'kontakt', label: 'Kontakt' }
];

/* ---------------- ÚVODNÍ STRÁNKA ---------------- */
export const home = {
  philo: {
    title: 'Filozofie Kódu Vědomí',
    sub: 'Staré poznání v novém jazyce.',
    text: [
      'V Kódu Vědomí propojujeme starověkou moudrost s poznatky moderní vědy a praktickými zkušenostmi. Naším cílem je hluboká proměna, která se přirozeně promítne do tvého každodenního života — do toho, jak přemýšlíš, jak se cítíš, jaké vztahy tvoříš a jak se rozhoduješ.',
      'Tato cesta vyžaduje otevřenost, vlastní praxi a ochotu podívat se pod povrch. Je pro ty, kteří chtějí lépe porozumět sami sobě, rozpoznat své zažité vzorce a převzít zodpovědnost za to, co mohou ve svém životě ovlivnit.',
      '<b>Věříme, že skutečná změna začíná poznáním sebe sama.</b> A právě tady začíná i cesta k tvému osobnímu kódu.'
    ]
  },
  code: {
    title: 'Poznej kód svého života',
    text: [
      'Každý z nás přichází na tento svět s určitou výbavou — s dary, přednostmi i výzvami, které postupně poznává.',
      'V numerologickém pojetí vnímáme <b>datum narození jako osobní kód</b>: symbolickou mapu, která může nabídnout nový pohled na tvé přirozené sklony, opakující se témata i možnosti dalšího rozvoje. Může ti pomoci klást si otázky, uvidět souvislosti a vědoměji hledat vlastní směr.',
      'Chceš svůj kód poznat? Vyplň krátký formulář a získej svůj osobní výpis zdarma. Společně s ním ti představíme i první fázi projektu na platformě HeroHero, kde můžeš ve své cestě pokračovat.'
    ],
    cta: 'Zjistit kód svého života'
  },
  howTitle: 'Jak Kód Vědomí funguje',
  howLead: 'Projekt budujeme postupně. Už teď se ale můžeš stát součástí prostoru, ve kterém se poznání mění v praxi a osobní cesta získává podporu komunity.',
  hero: {
    pill: 'HeroHero',
    kicker: 'Jdi pod povrch. Prolom svůj kód.',
    text: 'Na HeroHero najdeš inspiraci a konkrétní postupy, které můžeš začít zapojovat do svého každodenního života. Věnujeme se tělu, mysli, vztahům i práci s energií a hledáme souvislosti mezi tím, co prožíváme uvnitř, a tím, jak žijeme. Bavit se budeme o konspiraci i inspiraci, tak neváhej a buď také součástí komunity a bezpečného prostoru, kde nebudeš za svůj názor zesměšňován.',
    listTitle: 'Čekají na tebe:',
    bullets: [
      'Vedené meditace, afirmace a podprahové nahrávky.',
      'Praktické techniky a rady či recepty pro práci s tělem, myslí a pozorností.',
      'Hlubší souvislosti i alternativní pohledy, které otevírají prostor pro vlastní zkoumání.',
      'Minikurzy a transformační výzvy, které tě podpoří v pravidelné praxi.',
      'Rozhovory s léčiteli, terapeuty, kartářkami, kouči, umělci, živá vysílání',
      'a mnoho dalšího'
    ],
    after: 'Každý podnět je pozvánkou něco vyzkoušet, pozorovat a postupně začlenit do života. Krok za krokem, vlastním tempem.',
    outro: 'Na svou cestu už nemusíš být sám nebo sama. Jsme v tom spolu.',
    cta: 'Připojit se na HeroHero'
  },
  community: {
    pill: 'Komunita',
    kicker: 'Prostor pro sdílení a vzájemnou podporu',
    text: [
      'Součástí Kódu Vědomí je také uzavřená komunita, ve které se navzájem podporujeme, sdílíme zkušenosti a předáváme si své dovednosti.',
      'Možná pracuješ s energií, čísly nebo kartami. Možná přinášíš jinou zkušenost. A možná chceš především naslouchat, ptát se a učit se. I pro tebe je tu místo.'
    ],
    principle: 'Naším základním principem je vzájemnost: energie musí proudit. Přines hodnotu a otevři se i jejímu přijímání.',
    after: 'Hodnotou může být zkušenost, podpora, pozornost nebo laskavé naslouchání. V rovnováze mezi dáváním a přijímáním vzniká prostor pro společný růst.',
    cta: 'Poznat komunitu'
  },
  coach: {
    title: ['Individuální cesta:', 'Spirituální koučink'],
    text: [
      'Pokud cítíš, že potřebuješ osobní vedení, ráda se stanu tvou průvodkyní.',
      '<b>Ve své práci propojuji klasické koučovací metody s intuitivním přístupem a numerologií.</b> Jsem certifikovaný kouč s praxí. Pracuji s myslí, podvědomými vzorci i vnímáním energie. Podle zaměření našeho setkání využívám také čísla, karty nebo kyvadlo jako podněty k sebereflexi a hlubšímu porozumění.',
      '<b>Mým cílem je podpořit tě v rozpoznání a proměně vzorců, které tě drží na místě</b>, a pomoci ti najít konkrétní kroky směrem k životu, který chceš tvořit.',
      'Pokud s tebou tyto řádky rezonují a cítíš, že nastal čas na změnu, můžeme se na tvou cestu podívat společně.'
    ],
    cta: 'Domluvit si konzultaci'
  },
  tools: {
    title: 'Nástroje pro tvou cestu',
    text: 'Objev další podporu pro svou praxi — od fyzických předmětů po digitální obsah. Vyber si to, co ti pomůže přenést inspiraci do každodenního života.',
    cta: 'Prozkoumat e-shop'
  }
};

/* ---------------- O MNĚ ---------------- */
export const about = {
  title: 'Sonia Edde Arael',
  greeting: 'Zdravím tě, drahý Tvůrce či Tvůrkyně, vítej…',
  intro: [
    'Možná máš pocit, že už jsme se někde viděli. A ano… možná máš pravdu.',
    'Možná mě znáš z rádiového éteru, zpoza mixážního pultu nebo z televizních obrazovek. Možná sis mě zařadil/a jako „tu kozatou blondýnu z Úplně debilních zpráv“, holku z Playboye nebo Sexoňu z Barrandova. A možná mě vnímáš přes sociální sítě jako sebevědomou ženu, která ví, co chce, a jde si za tím.',
    '<b>Ale ne všechno je takové, jak se na první pohled zdá.</b>',
    'Tady bych ti chtěla ukázat člověka za veřejným obrazem. Svůj příběh, své hledání a cestu, ze které vznikl Kód Vědomí.'
  ],
  chapters: [
    {
      quote: 'Zvenku úspěšná. Uvnitř ztracená.',
      img: 'about-home',
      text: [
        'Do showbyznysu jsem vstoupila už v patnácti letech. Do prostředí, kde tě lidé neustále hodnotí, srovnávají a dávají ti najevo, kým bys měla být. Jak máš vypadat, jak se chovat a co říkat.',
        'Velmi brzy jsem začala slýchat, že nejsem dost. Že bych mohla být víc. Hezčí, lepší, úspěšnější. A postupně jsem tomu začala věřit.',
        'V takovém světě se jednu věc naučíš velmi rychle: nasadit si masku. Vytvořit si brnění. Být silná navenek, i když se uvnitř rozpadáš.',
        'A pak přišla rána, která to celé ještě prohloubila. Moje maminka, moje největší opora, odešla, když mi bylo sedmnáct let. A přestože mám skvělého tátu, svět se pro mě v tu chvíli stal místem, kde se spíš přežívá než žije.',
        'A tak jsem jela dál. Výkon, tlak, soutěžení, srovnávání. Potřeba být lepší. Potřeba být dost.',
        'Pokud si tedy myslíš, že jsem všechno, co dnes mám, dostala zdarma, pak znáš jen část mého příběhu.',
        'Prošla jsem si toxickými vztahy, domácím násilím, úzkostmi i závislostmi. Dlouho jsem hledala svou hodnotu venku — u partnerů, přátel, rodiny i v práci.',
        'Uvnitř jsem ale pořád byla tou holkou, která se snaží dokázat, že je dost. Byla jsem vděčná i za drobek, který vypadal jako láska. A nechávala jsem si líbit věci, které bych dnes už nepřijala.',
        'I tahle část patří ke mně. A právě její pochopení mi pomohlo začít se vracet sama k sobě.'
      ]
    },
    {
      quote: 'Život se mi neděje. Já ho tvořím.',
      img: 'about-flowers',
      text: [
        'Zlom přišel ve chvíli, kdy jsem pochopila, že mohu ovlivnit, jak budu dál žít. Nemohla jsem změnit svou minulost ani rozhodování druhých. Mohla jsem ale postupně měnit svůj vztah k sobě, své hranice a vlastní rozhodnutí.',
        '<b>Přestala jsem jen reagovat na okolnosti a začala přebírat zodpovědnost za svůj život.</b>',
        'Pro mě to znamenalo přestat sama sebe opouštět. Uvědomit si, že za ubližování odpovídá ten, kdo ubližuje, a že já si mohu hledat podporu a cestu do bezpečnějšího života.',
        'Začala jsem jít do hloubky — skrze studium, kurzy, techniky, nejrůznější psychonautické výpravy, ale především skrze sebe.',
        'Učila jsem se pozorovat své myšlenky, reakce a opakující se vzorce. Rozpoznávat, co dělám ze strachu, co kvůli přijetí druhými a co skutečně vychází ze mě.',
        'Postupně jsem si začala skládat souvislosti. Chápat, proč se do některých situací vracím, co si z nich odnáším a kde potřebuji udělat změnu.',
        'A tehdy jsem si začala zvědomovat i svůj vlastní <b>„Kód Vědomí“</b>.'
      ]
    },
    {
      title: 'Co pro mě znamená můj vlastní kód',
      img: 'seal-33',
      seal: true,
      text: [
        'Součástí mého sebepoznání se stala také numerologie. Ve výkladu, se kterým pracuji, nesu <b>mistrovské číslo 33</b>, spojované s empatií, předáváním zkušeností a podporou druhých.',
        'Vnímám ho jako symbol daru i zodpovědnosti. Připomíná mi také témata, která dobře znám: dávat víc, než přijímám. Zachraňovat druhé. Hledat svou hodnotu ve výkonu a přitom zapomínat sama na sebe.',
        'Právě tím jsem si musela projít a stále procházím i já. Začalo mi dávat smysl, proč jsem tolik usilovala o to být lepší a proč mě to zároveň vždy táhlo k lidem, k hloubce, k růstu a k pochopení života.',
        'Čísla pro mě představují jazyk symbolů a souvislostí, který mi pomáhá klást si otázky a dívat se na sebe z dalšího úhlu. To, jak se svým životem naložíme, ale zůstává na nás.',
        'Moje cesta pokračuje. I dnes se učím držet rovnováhu mezi péčí o druhé a péčí o sebe.'
      ]
    },
    {
      quote: 'Jsem mostem mezi těmito světy.',
      img: 'about-speaking', pos: '88% 50%',
      lead: 'Mezi logikou a intuicí. Mezi hlavou a srdcem. Mezi každodenním životem a spiritualitou.',
      text: [
        'Zajímá mě, jak funguje naše mysl, jak nás ovlivňují návyky a vnitřní nastavení a jaký prostor dáváme tělu, emocím a vlastnímu prožívání. Vedle poznatků vědy má v mém životě své místo také osobní spirituální zkušenost.',
        'Velkou inspirací je pro mě <b>Joe Dispenza</b>. Miluji jeho práci, meditace a způsob, jakým otevírá téma osobní změny. Mám všechny jeho kurzy, které vyšly v češtině, a k jeho učení se ráda vracím. Oslovují mě témata neurovědy i jeho výklady inspirované kvantovou fyzikou. Jsou pro mě podnětem k dalšímu studiu, otázkám a vlastní praxi. Rozlišuji přitom mezi vědeckými poznatky, jejich interpretacemi a tím, co sama prožívám.',
        'Mým darem je slovo a silná intuice, které jsem ne vždy naslouchala. Dnes jí ve svém životě dávám větší prostor. Baví mě otevírat hluboká témata a předávat je srozumitelně, lidsky a v souvislostech s běžným životem.',
        'Naslouchám tomu, co člověk říká, a dávám prostor i tomu, co se mu zatím těžko pojmenovává. Sama znám chvíle, kdy člověk navenek funguje, ale uvnitř potřebuje, aby ho někdo opravdu vyslechl.',
        'A miluji také všechny ty obyčejné i neobyčejné dary života. Jsem požitkářka. Přestože hodně času trávím v meditacích, umím si život náležitě užít — i s občasným hříchem a chutí dopřát si radost.'
      ]
    },
    {
      title: 'Předávám to, co sama žiju.',
      img: 'blog-1',
      text: [
        'Všechno, co sdílím ze svého příběhu, jsem nejdřív odžila na vlastní kůži. To, co předávám dál, vychází také z mého studia, hledání a praxe.',
        'Nemám odpověď na všechno. Mám ale chuť dál se učit, ptát se a sdílet to, co může být užitečné i někomu dalšímu.',
        '<b>Tak vznikl Kód Vědomí — staré poznání v novém jazyce.</b>',
        'Prostor pro poznávání sebe sama, sdílení zkušeností a praktické kroky. Pro chvíle, kdy cítíš, že potřebuješ něco změnit, ale zatím nevíš, kde začít.',
        'Chci pomáhat lidem objevovat souvislosti, které jim dosud unikaly, rozpoznávat vlastní možnosti a začít svůj život vědoměji tvořit.',
        'Nabídnout inspiraci, informace, techniky i podporu. Tak, abys s nimi mohl/a pracovat vlastním tempem a s respektem k tomu, kde právě jsi.',
        'Nečekej ode mě zázraky bez práce. Změna potřebuje tvoje zapojení, ochotu podívat se na sebe upřímně a odvahu zkoušet nové kroky. Někdy malé. Někdy nepohodlné. A někdy i s pomocí, kterou si dovolíš přijmout.'
      ]
    },
    {
      quote: 'Miluju život. A vím, že život miluje mě.',
      text: [
        'Dnes cítím velkou vděčnost za to, co jsem se na své cestě naučila. Některé zkušenosti opravdu bolely a jejich pochopení potřebovalo čas. Nemusela bych si je vybrat znovu, abych dokázala ocenit, kam jsem od té doby došla.',
        'Pomohly mi lépe rozumět sobě, svým hranicím i tomu, co chci předávat dál. Znám pocit ztracenosti, tlak na výkon i potřebu zavděčit se. A znám také úlevu, když se postupně začneš rozhodovat víc v souladu se sebou.',
        'Věřím, že v sobě máme možnosti, které zatím ani nevidíme. Že stojí za to brát své touhy vážně a hledat, co pro jejich naplnění můžeme skutečně udělat.',
        '<b>Ráda se i na tvé cestě stanu průvodkyní, podporou a motivací.</b> Pomohu ti hledat vlastní odpovědi, uvidět možnosti, které možná přehlížíš, a pojmenovat kroky, které pro tebe budou dávat smysl.'
      ]
    }
  ],
  finale: {
    lead: 'Pokud si z mého příběhu odneseš jednu jedinou věc, přála bych si, aby to byla tato:',
    big: 'To, kde jsi dnes, nemusí být místo, kde zůstaneš.',
    text: 'Když jsem dokázala začít měnit svůj život já, věřím, že i ty můžeš najít svou cestu. Bude jiná než moje. Bude tvoje.',
    fordLead: 'Blízká je mi myšlenka připisovaná Henrymu Fordovi:',
    ford: '„Ať už si myslíš, že to dokážeš, nebo že to nedokážeš, máš pravdu.“',
    after: [
      'Připomíná mi, jak silně naše přesvědčení ovlivňují, do čeho se vůbec pustíme, jaké možnosti připustíme a zda po prvním nezdaru zkusíme pokračovat.',
      'Naše myšlenky ovlivňují, jak svůj život prožíváme a jak v něm jednáme. Proto pro mě vědomá změna začíná i tím, jak se sebou mluvíme, čemu o sobě věříme a co se rozhodneme udělat dál.',
      'Nemusíš mít hned celý plán. Někdy stačí začít jedním upřímným rozhodnutím.'
    ],
    welcome: 'Vítej v Kódu Vědomí.',
    sign: 'Sonia Edde Arael'
  }
};

/* ---------------- KOMUNITA ---------------- */
export const community = {
  title: 'Komunita',
  subtitle: 'V jednotě je síla. Najdi svůj prostor v Kódu Vědomí.',
  lead: 'Vyber si, kde se potkáme. Část obsahu je volně dostupná, hlubší praxe tě čeká v placeném členství.',
  foot: 'Každý začínáme jinde. Důležité je vykročit.',
  channels: [
    {
      id: 'herohero', name: 'Kód Vědomí na HeroHero', short: 'HeroHero', badge: 'Placené členství', paid: true, href: links.herohero,
      kicker: 'Prostor, kde jdeme společně do hloubky.',
      text: [
        'Chceš se na chvíli zastavit, vystoupit z každodenního shonu a věnovat pozornost sobě? Na HeroHero s tebou sdílím inspiraci, osobní zkušenosti i praktické techniky pro vědomější, zdravější a hlavně spokojenější život.',
        'Čekají tě tam nejrůznější informace, techniky jako meditace, afirmace, dechová cvičení, rozhovory i témata, která otevírají nové pohledy na sebe a svět kolem nás. Ale i věci z mého běžného života — natáčení, akce, focení, večírky, vaření, nakupování, make-up tutoriály, prostě vše, co ke mně patří a co skutečně žiju.',
        'Propojuji poznání s každodenní praxí — vlastním tempem, s otevřenou myslí a prostorem pro otázky. Přidej se k nám a objevuj, co můžeš ve svém životě tvořit vědoměji.'
      ],
      cta: 'Objevit Kód Vědomí na HeroHero'
    },
    {
      id: 'facebook', name: 'Kód Vědomí na Facebooku', short: 'Facebook', badge: 'Soukromá skupina · Zdarma', href: links.facebook,
      kicker: 'Místo, kde můžeš sdílet, inspirovat se a být mezi svými.',
      text: [
        'Přidej se do soukromé skupiny Kódu Vědomí, kde sdílím příspěvky, inspiraci a motivaci pro vědomější a spokojenější život.',
        'Prostor tu máš i ty. Můžeš sdílet své zkušenosti, myšlenky, otázky i to, co tě právě inspiruje nebo čím procházíš. Vzájemně se podporujeme, objevujeme nové pohledy a připomínáme si, že na své cestě nemusíme být sami.',
        'Nemusíš mít všechno vyřešené ani vědět, kde začít. Přijď tak, jak jsi — s otevřeností a respektem k ostatním.'
      ],
      cta: 'Přidat se do skupiny'
    },
    {
      id: 'instagram', name: 'Kód Vědomí na Instagramu', short: 'Instagram', badge: 'Sledování zdarma', href: links.instagram,
      kicker: 'Malé impulzy, které mohou proměnit tvůj den.',
      text: [
        'Někdy stačí jedna myšlenka, krátké video nebo připomenutí ve správnou chvíli, aby ses zastavil/a, nadechl/a a podíval/a se na věci jinak.',
        'Na Instagramu Kódu Vědomí s tebou sdílím reelska, střípky ve stories i každodenní inspiraci a motivaci pro vědomější, zdravější a spokojenější život. Najdeš tu praktické tipy, otázky k zamyšlení, pozvánky na chystané akce i momenty ze zákulisí.',
        'Potkávat se můžeme také při živých vysíláních, kde je prostor pro tvoje otázky, sdílení a společné objevování. Buď se mnou v kontaktu a vezmi si do svého dne to, co s tebou právě rezonuje.'
      ],
      cta: 'Sledovat Kód Vědomí'
    }
  ]
};

/* ---------------- BLOG ---------------- */
// Články se spravují v administraci. featured = hlavní článek, draft = koncept (na webu se nezobrazí), demo = ukázkový bez textu.
// Bloky: h = mezititulek, p = odstavec, q = otázka/zvýraznění.
export const blog = {
  subtitle: 'Novinky, inspirace a dění v Kódu Vědomí.',
  lead: 'Příběhy, nové pohledy i společné chvíle. Zůstaň v obraze.',
  filters: ['Vše', 'Vztahy', 'Duchovno', 'Zdraví', 'Inspirace', 'Komunita'],
  posts: [
    {
    featured: true, date: '2026-11-24', tag: 'Vztahy', img: 'blog-manipulator', title: 'Vztah s manipulátorem',
    text: 'Love bombing, kolotoč rozchodů a návratů i traumatická vazba. Moje osobní zkušenost a co mi pomohlo udělat řez.',
    body: [
      { p: 'Dávej pozor. I já jsem si prošla touhle obrovskou školou. A prošla jsem si jí víckrát. Vím, jak hluboce se můžeš zamilovat do někoho, u koho máš pocit, že ti konečně rozumí. A taky vím, jak dlouho se pak můžeš držet toho, co bylo na začátku, i když už vedle něj dávno zažíváš něco úplně jiného.' },
      { p: 'Možná právě teď čteš tyhle řádky a říkáš si, že něco z toho znáš. Jak já říkám, nic není náhoda.' },
      { h: 'Na začátku je to přesně to, co sis představovala' },
      { p: 'Je pozorný, umí být za gentlemana a všímá si věcí, které ostatním unikají. Zapamatuje si, co máš ráda, co ti v minulých vztazích chybělo i po čem toužíš. Najednou tě někdo zahrnuje pozorností a ty máš pocit, že tě opravdu vidí. A než se naděješ, jsi v tom až po uši. Tomu přívalu pozornosti, velkých slov a slibů se říká love bombing, když je součástí tlaku na rychlé sblížení. Jenže když to prožíváš, může ti to připadat jako láska, na kterou jsi celou dobu čekala.' },
      { p: 'Hodně se ukáže, když chceš na chvíli zpomalit. Vezme tvoje „dneska chci být sama“ v klidu? Nebo skončíš u vysvětlování, proč ho ještě pořád miluješ? A nebo vše proběhne v klidu, ale vzápětí přijde trest?' },
      { h: 'Červené prapory už vlají. Jenže ty máš pořád v hlavě ten začátek' },
      { p: 'Přistihneš ho při lži a on ti bez mrknutí oka nabídne další verzi. Řekneš mu, že ti něco ublížilo, a najednou se řeší tvoje reakce. A když se omluví, umí říct přesně to, co v tu chvíli potřebuješ slyšet. Otázka je, co se stane potom. Za týden se totiž můžete bavit o úplně stejné věci. A ty si říkáš: Vždyť na začátku se ke mně takhle nechoval. To jsem se v něm mohla až tak seknout?' },
      { p: 'Tohle pro mě bylo jedno z nejtěžších přiznání. Byla jsem zamilovaná i do představy, kterou jsem si o něm na začátku udělala. Každá hezká chvíle mi pak dávala důvod věřit, že se ten člověk, do kterého jsem se zamilovala, zase vrátí.' },
      { h: 'Když tě v tom drží právě ty chvíle, kdy je zase dobře' },
      { p: 'Chvíli je všechno nádherné, pak přijde hádka, chlad nebo ticho. A zrovna když máš pocit, že už toho máš dost, přijde něha, omluva nebo jeden krásný večer. Po tom všem napětí si konečně vydechneš. Ta úleva je tak silná, že si řekneš: Tak přece. Ještě to může být jako dřív. Ano, v takovém vztahu se člověk opravdu nenudí.' },
      { p: 'Já jsem ale postupně zjistila, kolik sil mě ten kolotoč stojí. Ráno přemýšlíš, v jaké náladě se probudí. Přes den řešíš, co znamenala ta poslední zpráva. Večer zvažuješ, jestli je vhodná chvíle otevřít něco, co tě už týden trápí. A mezitím skoro nemáš čas se zastavit a zeptat se, jak je vlastně tobě. A když jsme neřešili nás, řešili jsme jen jeho problémy a chaos, který v životě měl. Můj život jako by přestal existovat a práci i všechno ostatní jsem dělala s vypětím sil, tak nějak na autopilota. Když říkám, že mi takový vztah vysával energii, myslím přesně tohle. Najednou se velká část mého života točila kolem toho jeho. A protože jsem empat, velmi těžce říkám ne někomu, koho miluji.' },
      { h: 'Neustálé rozchody a návraty, aneb proč to může připomínat závislost?' },
      { p: 'V těle se při stresu aktivuje poplachová reakce, na které se podílejí adrenalin a kortizol. Když pak nečekaně přijde něco příjemného, do učení z takové odměny se zapojuje dopamin. S blízkostí se spojuje i oxytocin. Všechno se to nemusí odehrávat v přesném sledu. Podstatné je, že se můžeš naučit vyhlížet další chvíli něhy právě proto, že nevíš, kdy přijde. A časem tě může přitahovat i ta obrovská úleva, že napětí konečně povolilo.' },
      { p: 'V odborné literatuře se silné vazbě, kterou může udržovat střídání ubližování a vlídnosti spolu s nerovnováhou moci, říká traumatická vazba. Když jsem ve svém původním textu psala, že z takového vztahu může být závislost, myslela jsem právě ten pocit, kdy už víš, jak moc ti to ubližuje, a stejně čekáš, až se ozve. Mezitím nemáš čas se zastavit a všimnout si, kolik sebe a své energie jsi v tom vztahu nechala nebo nechal.' },
      { h: 'Jak dlouho trvá, než tě to přestane táhnout zpátky?' },
      { p: 'Rozchod má datum. Odpoutání ho většinou nemá. Síla vazby může polevovat postupně a ozývat se i po měsících. V jedné studii byla citová vazba na bývalého partnera po šesti měsících v průměru slabší, ale stále měřitelná. Možná se ti nejdřív uleví a pak tě rozhodí jediná zpráva, písnička nebo vzpomínka na to hezké. To, že se ti stýská, samo o sobě nic neříká o tom, jestli by ti návrat udělal dobře.' },
      { p: 'Po dlouhých letech vedle manipulátora může závislost povolit i až po několika letech. V tomhle případě určitě doporučuji vyhledat pomoc psychologa či terapeuta. Není se za co stydět. Pokud se z toho opravdu chcete dostat, udělejte to. Sami se z tak silných vazeb dostanou opravdu jen ti nejsilnější jedinci.' },
      { h: 'Jaký řez to chce?' },
      { p: 'Tohle je ta část, kterou jsem sama nechtěla slyšet. Když je to bezpečné a nemáte žádné společné závazky, řez pro mě znamená opravdu přerušit kontakt. Žádná kontrola sítí, žádné vyptávání přes známé, žádná schůzka „jen abychom si to ještě jednou vysvětlili“. Pokud vás spojují děti, bydlení nebo peníze, může řez znamenat držet komunikaci u nezbytných praktických věcí, pokud možno písemně. Když hrozí výhrůžky, pronásledování nebo násilí, je důležitější naplánovat bezpečný odchod s podporou než udělat rychlý řez o samotě.' },
      { q: 'A kdybych si tehdy měla položit jedinou otázku, byla by to tahle: Kdyby se mezi námi už nic nezměnilo, chtěla bych v tomhle vztahu dál žít tak, jak v něm žiju dnes?' }
    ]
  },
    {
      date: '2026-11-24', tag: 'Duchovno', img: 'blog-jiskra', title: 'Program, nebo jiskra?',
      text: 'Může bytost vypadat jako člověk, žít mezi námi, a přesto nemít duši? O jiskrách, programech a architektuře života.',
      body: [
        { p: 'Možná ti budou následující řádky připadat zvláštní. Ale jestli tě k nim něco přitáhlo, třeba se právě teď potkáváme u otázky, kterou si už nějakou dobu kladeš i ty. Jak já říkám, nic není náhoda.' },
        { p: 'Napadlo tě někdy, že bytost může vypadat jako člověk, mluvit jako my a žít mezi námi, a přesto v sobě nemít to, čemu říkám jiskra?' },
        { h: 'Kdo je jiskra a kdo program?' },
        { p: 'Jiskrou nazývám bytost, která má duši. Věřím, že duše smrtí těla nekončí, že je nesmrtelná a že její příběh může pokračovat v dalším životě.' },
        { p: 'Programem ve svém duchovním pohledu nazývám bytost, která má lidskou podobu a může žít mezi námi, ale lidskou bytostí v tomto smyslu není. Nemá duši. Když její život skončí, znovu se nenarodí. V jiném příběhu může podobnou úlohu sehrát jiný program.' },
        { h: 'Jakou úlohu tu programy mají?' },
        { p: 'Vezmeme-li v úvahu pojem Losh nebo představu takzvané farmy duší, možná už tušíš, kam mířím. V téhle představě se silné emoce, jako je strach, bolest nebo zoufalství, chápou jako zdroj energie. Programy nám podle tohoto pohledu často připravují ty nejtěžší zkoušky v životě. Právě při nich můžeme prožívat emoce tak intenzivní, že ještě dlouho po samotné události neseme její tíhu.' },
        { p: 'A tady se pro mě otevírá další otázka. Co když nás právě taková zkouška může zároveň probudit o stupeň víc v našem vědomí? Když jsem si procházela těžkým vztahem, viděla jsem hlavně to, co mě bolelo. Až s odstupem jsem si všimla, kolikrát jsem přešla něco, co mi vadilo, protože jsem doufala, že se vrátí to krásné ze začátku.' },
        { h: 'Je to součást plánu naší duše?' },
        { p: 'Když mluvím o architektuře života, představuju si, že některá setkání mají v příběhu naší duše své místo. A víš, co je pro mě na té představě nejodvážnější? Že jsme se na tom plánu možná podíleli my sami. Pak přijdeme sem, zapomeneme na něj a všechno prožíváme se vším, co to obnáší.' },
        { p: 'Smysl některých zkušeností jsem začala hledat až ve chvíli, kdy jsem z nich měla odstup. A pořád platí, že každý nese odpovědnost za to, jak se k druhým chová.' },
        { h: 'Dá se program poznat?' },
        { p: 'Když někdo lže bez mrknutí oka, působí chladně nebo jedná bezohledně, může mě napadnout, jestli právě tohle je program. Jenže i hluboce zraněná jiskra může lhát, manipulovat a ubližovat. Z chování druhého člověka jeho duši spolehlivě nevyčtu.' },
        { p: 'Můžu si ale všimnout toho, co se mezi námi opravdu děje. Respektuje moje „ne“? Změní se po omluvě něco? Můžu vedle něj říct, co mě bolí, aniž bych každé slovo předem třikrát zvažovala? Odpovědi na tyhle otázky mi pomáhají rozhodnout, koho si pustím blíž a koho nechám v patřičné vzdálenosti.' },
        { h: 'Když už tu křivdu nechci nosit dál' },
        { p: 'Někdy v sobě nosíme jednu křivdu celé roky. Pořád si přehráváme stejný rozhovor a napadá nás, co jsme tehdy mohli říct nebo udělat jinak. Pro mě odpuštění znamená, že se mi ta vzpomínka může vrátit, ale bez emocí, které ve mně tehdy vyvolávala. Pokud mám problém s odpuštěním, a někdy je to opravdu těžké, používám Ho’oponopono, havajskou techniku, která opravdu funguje, nebo jen afirmaci ODPOUŠTÍM A OSVOBOZUJI SE. O odpuštění samotném vás čeká článek zase příště.' },
        { p: 'Důležité je uvědomit si, že jakékoli neodpuštění bude mít vždy vliv hlavně na vás samotné. Nevěřili byste, kolik zdravotních problémů a blokád v hojnosti života může takové neodpuštění přinášet. Ať se nám v životě stalo cokoliv, když už se to stalo, nezměníme to. Můžeme z toho jen vytěžit, nebo být doživotně v roli oběti.' },
        { q: 'A tak ti tu nechám otázku, ke které se sama vracím. Když se ohlédneš za jednou ze svých nejtěžších zkoušek, co o sobě dnes víš, co ti tehdy ještě nedocházelo?' }
      ]
    },
    {
      date: '2026-11-24', tag: 'Zdraví', img: 'blog-hrebicek', title: 'Hřebíček',
      text: 'Malý zázrak našich babiček. Zázračná voda, ranní nápoj, ústní voda i domácí hřebíčkový olej.',
      body: [
        { p: 'Přiblížila se nám zima a co si budeme, období rýmiček, chřipek a všelijakých jiných moribundusů právě začíná. A tak vám tady na stránkách Kódu Vědomí nesu rychlou záchranu, kterou si velmi často pomáhám já. Drží mou imunitu, a když už mě něco skolí, velmi rychle mi zase pomůže zpět na nohy.' },
        { p: 'Ráno si z něj dělám voňavý nápoj s citronem a medem. Trochu stejného odvaru si můžu nechat i na ústní výplach. A večer před spaním si ráda rozžvýkám jeden celý hřebíček a zbytek spolknu. Nejen že podporuje zdravý spánek, ale mezitím, co ty spíš, se on věnuje očistě a ozdravení tvého těla. Myslím, že naprostým právem naše babičky považovaly právě hřebíček za malý zázrak.' },
        { p: 'Dnes už ho většina z nás zná jen z Vánoc při zdobení pomerančů, v létě jako repelent a ze svařáků, které v tomhle čase tečou proudem. Ale opravdu ti dokáže zlepšit zdraví ohromným způsobem. Tohle dělám pro své zdraví s hřebíčkem já. Tak se inspiruj, pokud chceš…' },
        { h: 'Zázračná voda' },
        { p: '15 celých hřebíčků povařím 8 minut v 0,5 l vody. Přeleji do konvice a tam je nechám ještě alespoň 3 dny louhovat, čím déle, tím lépe. Někdo si odvar přecedí do uzavřené sklenice a ponechá ho v lednici, tam by měl déle vydržet. Já ho mám na lince v měděné konvici, a vždy když mi dochází, doliju do něj horkou vodu a přidám čerstvé hřebíčky. V měděné konvici se voda nekazí. Jednou za cca 10 dní konvici obnovím stejným postupem.' },
        { h: 'Odvar, který piji každé ráno' },
        { p: 'Odleju si cca 1 dl odvaru a doliju horkou vodou do 300–400 ml. Přidám citron a lžičku medu. A můj žaludek se vznáší :-)' },
        { h: 'Ústní voda' },
        { p: 'Lžíci stejného odvaru smíchám se 3 lžícemi vody. Vychladlým výplachem si osvěžím ústa a vyplivnu ho. Nebo si ho dávám do zubní sprchy, výborná věc proti kazivosti zubů.' },
        { h: 'Domácí hřebíčkový olej' },
        { p: '10 suchých hřebíčků lehce rozmáčkni, zalij 30 ml jojobového oleje, na chvíli zahřej a přelij do čisté, suché lahvičky. Nech alespoň 7 dní louhovat v tmavé skleničce na poličce či ve skříňce a pak jemně přeceď. Vznikne voňavý olejový macerát.' },
        { p: 'Pokud ho chceš vyzkoušet, začni kapkou na malé ploše zdravé kůže na předloktí. Na obličej bych použila samotnou jojobu. Eugenol z hřebíčku může citlivou pleť podráždit.' }
      ]
    },
  ]
};

/* ---------------- E-SHOP (ceník od Sonie) ---------------- */
export const shop = {
  subtitle: 'Nástroje a inspirace pro tvou vědomou cestu.',
  lead: 'Vyber si osobní vedení, rozbor, online program nebo něco pro svůj každodenní rituál.',
  categories: [
    { id: 'produkty', img: 'prod-atlas-set', title: 'Produkty', text: 'Kyvadla, Atlas kyvadla v dárkovém balení a další pomocníci pro tvou praxi.', cta: 'Prohlédnout produkty' },
    { id: 'koucink', img: 'shop-koucink', title: 'Koučink', text: 'Osobní podpora a prostor pro tvou změnu.', cta: 'Prohlédnout nabídku' },
    { id: 'rozbory', img: 'shop-numero', title: 'Numero rozbory', text: 'Numerologický a karmologický rozbor – tvůj osobní kód i životní vzorce.', cta: 'Vybrat rozbor' },
    { id: 'programy', img: 'shop-programy', title: 'Online programy', text: 'Tvá cesta do hloubky, vlastním tempem.', cta: 'Prohlédnout programy' },
    { id: 'audio', img: 'shop-audio', title: 'Audionahrávky', text: 'Vedené meditace, afirmace a podprahové nahrávky.', cta: 'Prohlédnout nahrávky', soon: true },
    { id: 'ebooky', img: 'prod-atlas-ebook', title: 'E-knihy', text: 'Atlas kyvadla v PDF ke stažení a další poznání Kódu Vědomí.', cta: 'Prohlédnout e-knihy' },
    { id: 'poukazy', img: 'shop-poukazy', title: 'Dárkové poukazy', text: 'Daruj koučink, rozbor, program nebo produkt. Poukaz se jménem a věnováním si stáhneš hned po zaplacení.', cta: 'Vybrat dárkový poukaz' }
  ],
  detail: {
    poukazy: {
      title: 'Dárkové poukazy',
      intro: 'Udělej radost blízkému člověku. Vyber jednu nebo víc služeb či produktů, v košíku doplň jméno obdarovaného a věnování. Hned po zaplacení si stáhneš krásný poukaz v PDF, připravený k vytištění nebo poslání. Ceny na poukazu nejsou a platí 12 měsíců od zakoupení. Obdarovaný ho uplatní e-mailem s kódem poukazu: domluvíme termín služby, produkt nebo e-knihu pošleme.',
      groups: []
    },
    koucink: {
      title: 'Koučink – prostor pro tvou změnu',
      intro: 'První krok můžeš udělat nezávazně. Úvodní setkání v délce 40 minut je zdarma. Seznámíme se, probereme, co právě řešíš, a získáš ukázku mé práce. Společně zjistíme, zda ti můj přístup vyhovuje.',
      free: 'Domluvit setkání zdarma',
      groups: [
        {
          title: 'Osobní koučink',
          items: [
            { name: 'Samostatná konzultace', meta: '60 minut', price: 3500 },
            { name: 'Balíček 5 hodin', meta: '1 hodina týdně po dobu 5 týdnů · 5 setkání', price: 15000, perks: ['Přístup na HeroHero zdarma na 5 týdnů', 'Sleva 5 % na online programy'], note: 'Jedna hodina vychází na 3 000 Kč' },
            { name: 'Balíček 10 hodin', meta: '1 hodina týdně po dobu 10 týdnů · 10 setkání', price: 30000, perks: ['Přístup na HeroHero zdarma na 10 týdnů', 'Sleva 10 % na online programy', 'Numerologický rozbor v ceně'], note: 'Jedna hodina vychází na 3 000 Kč', best: true }
          ]
        },
        {
          title: 'Online koučink',
          lead: 'Individuální konzultace online, odkudkoli se právě nacházíš. Zatím jako jednotlivé konzultace, bez balíčků.',
          items: [
            { name: 'Online konzultace', meta: '60 minut', price: 1500 },
            { name: 'Online konzultace', meta: '90 minut', price: 2000 }
          ]
        }
      ]
    },
    rozbory: {
      title: 'Numero rozbory',
      intro: 'Vyber si, kterým směrem se chceš podívat hlouběji. Podrobný obsah rozborů a způsob jejich předání budou brzy doplněny. Numerologický rozbor je také bonusem balíčku 10 hodin koučinku.',
      subs: [
        { id: 'numero', img: 'shop-numero', title: 'Numerologický rozbor', text: 'Datum narození jako mapa tvých darů a výzev.' },
        { id: 'karmo', img: 'shop-karmo', title: 'Karmologický rozbor', text: 'Pohled na životní vzorce a souvislosti.' }
      ],
      groups: [
        { id: 'numero', title: 'Numerologický rozbor', items: [{ name: 'Numerologický rozbor', meta: 'Osobní rozbor podle data narození', price: null }, { name: 'Tarotová numerologie + výklad', meta: 'Propojení čísel a tarotových archetypů', price: 4500 }] },
        { id: 'karmo', title: 'Karmologický rozbor', items: [{ name: 'Karmologický rozbor', meta: 'Pohled na životní vzorce a souvislosti', price: 3000 }] }
      ]
    },
    programy: {
      title: 'Online programy',
      intro: 'Na programech právě pracuji. Podrobné popisy, obsah a průběh budou doplněny – můžeš se ale už teď nechat zapsat mezi první zájemce.',
      groups: [{ items: [
        { name: 'Sebeláska', meta: 'Online program', price: 3333, soon: true },
        { name: 'Cyklická žena', meta: 'Online program', price: 5555, soon: true },
        { name: 'Velký transformační program', meta: '8 týdnů', price: 8888, soon: true }
      ] }]
    },
    produkty: {
      title: 'Produkty',
      intro: 'Pomocníci pro tvou každodenní praxi. Fyzické produkty posíláme Zásilkovnou, ceny jsou včetně DPH.',
      products: [
        { name: 'Balíček Kódu Vědomí', meta: 'Atlas kyvadla + Kyvadlo Anděl strážný v dárkovém balení', text: 'Praktický průvodce prací s kyvadlem v kroužkové vazbě a kyvadlo Anděl strážný v dárkové krabičce. Krásný dárek pro tebe i tvé blízké.', img: 'prod-atlas-set', price: 1500, physical: true, best: true },
        { name: 'Kyvadlo Anděl strážný', meta: 'v dárkové krabičce', text: 'Kyvadlo s andělskými křídly a přívěskem stromu života, uložené v dárkové krabičce s mašlí.', img: 'prod-kyvadla', price: 350, physical: true, variants: ['Růženín', 'Křišťál', 'Ametyst'] },
        { name: 'Měděná konvice a plecháčky Araël', text: 'Dárkové balení: ručně tepaná měděná konvice (2 l) a dva plecháčky (550 ml).', img: 'shop-produkty', soon: true },
        { name: 'Magnety Kódu Vědomí', text: 'Magnety s posvátnou geometrií – láska, zdraví, štěstí, vitalita, hojnost, vděčnost.', img: 'shop-magnet', soon: true },
        { name: 'Léčivé kameny', text: 'Kameny a krystaly pro tvou každodenní praxi.', img: 'prod-kameny', soon: true }
      ],
      groups: []
    },
    audio: {
      title: 'Audionahrávky',
      intro: 'Vedené meditace, afirmace a podprahové nahrávky ke stažení. Připravujeme – zapiš se a dáme ti vědět jako první.',
      groups: []
    },
    ebooky: {
      title: 'E-knihy',
      intro: 'Poznání Kódu Vědomí ke čtení, kdykoli a kdekoli. E-knihu si stáhneš hned po zaplacení – na webu se ti objeví tlačítko ke stažení. Odkaz platí 7 dní, ulož si proto soubor do počítače nebo telefonu.',
      products: [
        { name: 'Atlas kyvadla', meta: 'E-kniha v PDF ke stažení', text: 'Kompletní praktický průvodce pro všechny, kteří chtějí naplno využít sílu kyvadla v každodenním životě: základy práce s kyvadlem, radionické tabulky a praktické pomůcky, harmonizace, očista a ochrana, vztahy, zdraví, energie a prostředí, tipy, postupy a pokročilé techniky. 34 stran v PDF.', img: 'prod-atlas-ebook', price: 500, digital: true, file: 'KOD_VEDOMI_Atlas_kyvadla_Sonia_Edde_Arael.pdf' }
      ],
      groups: []
    }
  }
};

/* ---------------- KOŠÍK ---------------- */
// Zásilkovna 89 Kč potvrdila Sonia. Balíkovna a dárkové balení jsou zatím ZÁSTUPNÉ ceny.
export const checkout = {
  shipping: [
    { id: 'email', label: 'Elektronicky', note: 'služby, rozbory a programy e-mailem, e-knihy a dárkové poukazy ke stažení hned po zaplacení', price: 0, digital: true },
    { id: 'zasilkovna', label: 'Zásilkovna', note: 'výdejní místo nebo Z-BOX', price: 89 },
    { id: 'balikovna', label: 'Balíkovna', note: 'výdejní místo České pošty', price: 79 }
  ],
  giftWrap: { label: 'Dárkové balení s poštou', price: 99 }
};

/* ---------------- SONIA EDDE – mediální činnost ---------------- */
export const sonia = {
  title: 'Sonia Edde',
  roles: 'DJka · moderátorka · organizátorka akcí',
  headline: 'DJka, moderátorka a průvodkyně tvojí akcí',
  intro: 'Hudba, mikrofon a kontakt s lidmi. To je můj svět už více než 20 let.',
  introText: 'Potkat mě můžeš za mixážním pultem, v rádiovém éteru, na televizní obrazovce i na pódiích po celé republice. Ať už hraji, moderuji nebo pomáhám připravovat program, záleží mi na tom, aby si lidé odnesli zážitek, na který budou rádi vzpomínat.',
  bridge: {
    title: 'Jsem mostem mezi světy',
    text: 'Duchovní cesta a pozemský život se v mém pojetí prolínají. Patří do něj hloubka i lehkost, klid i divokost, meditace i tanec. Jsem mostem mezi světy, které se na první pohled mohou zdát neslučitelné.'
  },
  dj: {
    title: 'DJing: dvě velké lásky v jednom',
    text: [
      'Na DJingu miluji propojení svých dvou velkých lásek — hudby a moderování. Baví mě vnímat lidi na parketu, reagovat na jejich energii a vybírat hudbu, která je zvedne ze židlí.',
      'Hraji na firemních večírcích, svatbách, soukromých oslavách, open-air akcích, festivalech i v klubech. Za mixážním pultem jsem stála na <b>Ibize</b>, v pražském <b>Duplexu</b> i v dalších vyhlášených klubech. Jsem také součástí <b>Kissparty Live</b> — hudební tour rádia Kiss, se kterou vyrážíme za posluchači napříč republikou.',
      'Hraji multižánrově a hudbu přizpůsobuji typu akce i lidem na parketu. Vedle toho mám také vlastní drum and bassové a komerční techno sety pro ty, kteří si chtějí užít pořádnou taneční jízdu.',
      '<b>Chceš DJku, která tvoji akci zároveň odmoderuje? Ráda se postarám o obojí.</b>'
    ],
    photos: ['se-dj-1', 'se-dj-slavia', 'se-dj-bigbou']
  },
  mod: {
    title: 'Moderování: mikrofon je moje přirozenost',
    text: [
      'Do showbyznysu jsem vstoupila už v patnácti letech jako zpěvačka. Postupně mě ale moje cesta přivedla k moderování, které se stalo mou profesí i životní vášní. Zpěv mi zůstal jako milovaný koníček.',
      'V rádiích a televizi působím přes patnáct let. Začínala jsem v <b>Rádiu Jihlava</b>, pokračovala přes <b>Hitrádio Vysočina</b> a později zamířila do <b>Country Radia</b>, kde působím přibližně devět let.'
    ],
    showsTitle: 'Z televizních obrazovek mě můžeš znát například z těchto pořadů:',
    shows: [
      { name: 'Úplně debilní zprávy', note: 'satirická rubrika na Prima COOL' },
      { name: 'WTF', note: 'série humorných skečů na Prima COOL' },
      { name: 'ČSMT After Show', note: 'doprovodný pořad k soutěži Česko Slovensko má talent' },
      { name: 'Sexoňa', note: 'pořad TV Barrandov' },
      { name: 'Šlajska House', note: 'reality show' }
    ],
    text2: [
      'Vedle studií je mým druhým domovem živé pódium. Mám za sebou nespočet akcí — od komorních setkání v malých hospůdkách až po velké open-air akce s návštěvností kolem <b>25 000 lidí</b>.',
      'Moderuji firemní večírky, plesy, křty, festivaly, společenské události i programy pro děti a dospělé. Umím se držet scénáře, pohotově improvizovat i reagovat na nečekané situace. Každá akce má své publikum a svůj rytmus — a právě to mě na moderování tolik baví.'
    ],
    photos: ['se-podcast', 'se-mic', 'se-radio']
  },
  events: {
    title: 'Organizace akcí: od nápadu k realizaci',
    text: [
      'Akce nejen moderuji, ale také je pomáhám vymýšlet a organizovat. Za sebou mám dlouholetou praxi v event managementu a baví mě propojovat jednotlivé nápady v program, který dává smysl a přirozeně plyne.',
      'Ráda ti pomohu s konceptem, sestavením programu i koordinací jeho průběhu. Ať připravuješ soukromou oslavu, firemní večírek nebo větší veřejnou událost, společně najdeme podobu, která bude odpovídat tvým představám, publiku i rozpočtu.'
    ],
    photos: ['se-crowd', 'se-event']
  },
  // Ukázky práce – otevírají se na YouTube v nové záložce
  videos: [
    { title: 'Zpěvačka', img: 'se-stage', pos: '50% 20%', href: 'https://www.youtube.com/watch?v=ANLrf_qD7TI' },
    { title: 'DJka', img: 'se-dj-3', pos: '50% 30%', href: 'https://www.youtube.com/watch?v=k_rxQXkeMF8' },
    { title: 'Sexoňa · TV Barrandov', img: 'se-show', pos: '60% 50%', href: 'https://www.youtube.com/watch?v=zANjKlny9H8' },
    { title: 'WTF · Prima COOL', img: 'se-tv-2', pos: '50% 22%', href: 'https://www.youtube.com/watch?v=1LujsKOXZeQ' },
    { title: 'Úplně debilní zprávy', img: 'se-tv-1', pos: '50% 22%', href: 'https://www.youtube.com/watch?v=uOYDhp9_KKE' }
  ],
  stats: [
    { n: 20, suffix: '+', label: 'let s mikrofonem a hudbou' },
    { n: 15, suffix: '+', label: 'let v rádiu a televizi' },
    { n: 25000, suffix: '', label: 'lidí na největší open-air akci' },
    { n: 5, suffix: '', label: 'televizních pořadů' }
  ],
  // galerie – každá fotka jen jednou a žádná se neopakuje z horních sekcí
  gallery: ['se-dj-hero', 'se-redcarpet', 'se-talent', 'se-selfie', 'se-red', 'se-kiss', 'se-studio', 'se-sofa'],
  booking: {
    title: 'Pojďme vytvořit akci, na kterou se nezapomíná',
    text: [
      'Hledáš DJku, moderátorku nebo někoho, kdo ti pomůže s celým programem? Ozvi se mi.',
      'Napiš mi termín, místo a typ akce, předpokládanou délku vystoupení a zda potřebuješ zajistit také zvukovou aparaturu. Pokud ještě nemáš všechny podrobnosti, doladíme je společně.',
      'Cena se odvíjí od rozsahu spolupráce, délky vystoupení, typu akce a technických požadavků. Na základě tvé poptávky ti ráda připravím nezávaznou cenovou nabídku na míru.'
    ],
    priceFrom: 'Ceny služeb od 10 000 Kč',
    services: ['DJing', 'Moderování', 'Organizace akce', 'Kombinace']
  }
};

// Numerologie: číslo životní cesty – krátké ukázkové texty, Sonia je nahradí svými.
export const lifePath = {
  1: { name: 'Průkopník', text: 'Síla začátků, odvaha a vlastní cesta. Učíš se vést, aniž bys ztratil(a) srdce.' },
  2: { name: 'Prostředník', text: 'Citlivost, spolupráce a harmonie. Tvou silou je naslouchat a spojovat.' },
  3: { name: 'Tvůrce', text: 'Radost, výraz a kreativita. Slova a umění jsou tvým nástrojem.' },
  4: { name: 'Stavitel', text: 'Řád, vytrvalost a pevné základy. Proměňuješ sny v něco skutečného.' },
  5: { name: 'Poutník', text: 'Svoboda, změna a zkušenost. Život tě učí skrze pohyb a odvahu zkoušet.' },
  6: { name: 'Pečovatel', text: 'Láska, odpovědnost a domov. Učíš se dávat, aniž bys zapomněl(a) na sebe.' },
  7: { name: 'Hledač', text: 'Moudrost, intuice a vnitřní poznání. Hledáš pravdu pod povrchem věcí.' },
  8: { name: 'Manifestor', text: 'Síla, hojnost a vliv. Učíš se zacházet s mocí moudře a v rovnováze.' },
  9: { name: 'Humanista', text: 'Soucit, uzavírání cyklů a služba celku. Tvá cesta vede přes odpuštění.' },
  11: { name: 'Mistrovské číslo 11 · Světlonoš', text: 'Silná intuice a inspirace pro druhé. Vysoká citlivost je tvým darem i úkolem.' },
  22: { name: 'Mistrovské číslo 22 · Mistr stavitel', text: 'Schopnost uskutečnit velké vize. Spojuješ duchovní s praktickým.' },
  33: { name: 'Mistrovské číslo 33 · Mistr učitel', text: 'Bezpodmínečná láska a léčení skrze službu. Učíš svým příkladem.' }
};

/* ---------------- SEO a právní texty (spravuje se v administraci) ---------------- */
export const seo = {
  title: 'Kód Vědomí – Staré poznání v novém jazyce',
  description: 'Spirituální koučink, numerologie a komunita Sonie Edde Arael. Rozbory, online programy, e-shop a blog Kódu Vědomí.',
  image: 'hero-mandala'
};

export const legal = {
  terms: { title: 'Obchodní podmínky', text: "<p><b>Kód Vědomí s.r.o.</b><br>IČO / DIČ: 29582016 / CZ29582016 (plátce DPH)<br>Sídlo: Kaprova 42/14, Staré Město, 110 00 Praha 1<br>Zapsaná v obchodním rejstříku vedeném Městským soudem v Praze, oddíl C<br>Základní kapitál: 10 000 Kč<br>Datová schránka: nm6sgmf<br>E-mail / telefon: <a href=\"mailto:info@kodvedomi.com\">info@kodvedomi.com</a> / +420 725 807 997<br>Web: www.kodvedomi.com<br>Účinnost: od 14. 12. 2026</p><h2>Článek I – Úvodní ustanovení a výklad pojmů</h2><p>1. Tyto obchodní podmínky (dále jen „VOP“) společnosti Kód Vědomí s.r.o., IČO 29582016, DIČ CZ29582016, se sídlem Kaprova 42/14, Staré Město, 110 00 Praha 1, zapsané v obchodním rejstříku vedeném Městským soudem v Praze, oddíl C (dále jen „Prodávající“ nebo „Poskytovatel“), upravují v souladu s § 1751 odst. 1 zákona č. 89/2012 Sb., občanský zákoník (dále jen „OZ“), vzájemná práva a povinnosti při uzavírání a plnění smluv prostřednictvím internetové stránky www.kodvedomi.com (dále jen „Web“) a při poskytování souvisejících produktů a služeb.</p><p>2. VOP se vztahují na: (i) koupi zboží v e-shopu; (ii) objednání rozborů (karmologický rozbor, tarotová numerologie a obdobné služby); (iii) individuální koučink a konzultace; (iv) dodání digitálního obsahu (e-knihy, PDF, audionahrávky, online programy); (v) zpřístupnění členského obsahu a komunity (čl. X).</p><p>3. Pro účely VOP znamená: „Kupující“ každého, kdo s Prodávajícím uzavře smlouvu; „Spotřebitel“ fyzickou osobu, která mimo rámec své podnikatelské činnosti nebo samostatného výkonu povolání uzavírá smlouvu s Prodávajícím nebo s ním jedná (§ 419 OZ); „Podnikatel“ osobu, která smlouvu uzavírá v souvislosti s vlastní podnikatelskou činností (§ 420 OZ); „Zboží“ hmotné věci nabízené v e-shopu; „Služby“ rozbory, koučink a konzultace; „Digitální obsah“ data vytvořená a dodávaná v digitální podobě; „Smlouva“ kupní smlouvu, smlouvu o poskytování služeb nebo smlouvu o dodání digitálního obsahu uzavřenou na základě těchto VOP.</p><p>4. VOP jsou nedílnou součástí Smlouvy. Odchylná ujednání ve Smlouvě mají přednost před zněním VOP.</p><p>5. Smlouvu mohou uzavírat osoby starší 18 let. Osoby mladší 18 let mohou Smlouvu uzavřít pouze se souhlasem zákonného zástupce; Prodávající je oprávněn si tento souhlas vyžádat.</p><p>6. Smlouva a VOP jsou vyhotoveny v českém jazyce. Komunikace s Prodávajícím probíhá v českém nebo slovenském jazyce.</p><p>7. Prodávající je oprávněn VOP měnit. Na již uzavřené Smlouvy se použije znění VOP účinné v den uzavření Smlouvy.</p><p>8. Kontaktní údaje Prodávajícího: e-mail <a href=\"mailto:info@kodvedomi.com\">info@kodvedomi.com</a>, telefon +420 725 807 997, datová schránka nm6sgmf, adresa sídla uvedená v odst. 1.</p><h2>Článek II – Povaha produktů a služeb, upozornění</h2><p>1. Rozbory (včetně karmologického rozboru a tarotové numerologie), tarotová čtení, práce s kyvadlem, koučink, online programy a obsah komunity mají povahu inspirace, sebepoznání, osobního rozvoje a zábavy. Vycházejí z výkladových metod a osobních zkušeností Prodávajícího a jejich výklad má povahu subjektivního názoru a doporučení, nikoli vědecky prokázaného faktu.</p><p>2. Tyto produkty a služby nejsou zdravotní, lékařskou, psychologickou, psychoterapeutickou, psychiatrickou, právní, daňovou ani investiční službou, nenahrazují odbornou péči a nejsou diagnózou ani léčbou. Při zdravotních nebo psychických obtížích je Kupující povinen vyhledat odpovídajícího odborníka. V případě akutní krize nebo ohrožení života volejte tísňovou linku 112.</p><p>3. Prodávající negarantuje žádný konkrétní výsledek (osobní, vztahový, finanční, zdravotní, pracovní ani jiný). Výsledek závisí také na přístupu a jednání Kupujícího. Každý se rozhoduje a jedná na vlastní odpovědnost a Prodávající neodpovídá za rozhodnutí Kupujícího učiněná na základě Služeb nebo obsahu.</p><p>4. Zboží (zejména krystaly, kyvadla, orgonitové pyramidy, vykuřovadla, šperky, ochranné náramky, měděné lahve) je prodáváno jako doplněk pro osobní užití a dekorace. Není zdravotnickým prostředkem, léčivem ani doplňkem stravy a Prodávající neslibuje žádné léčebné, ochranné ani jiné nadpřirozené účinky. Kupující je povinen dbát návodu a bezpečnostních pokynů (zejména hořlavost vykuřovadel, drobné součásti) a uchovávat Zboží mimo dosah dětí.</p><p>5. Ustanovení tohoto článku se uplatní v rozsahu, v němž to dovolují právní předpisy. Nevylučují odpovědnost za újmu na přirozených právech člověka, za újmu způsobenou úmyslně nebo z hrubé nedbalosti, ani práva Spotřebitele, která nelze smluvně omezit.</p><h2>Článek III – Uzavření Smlouvy</h2><p>1. Prezentace Zboží, Služeb a jejich cen na Webu je informativní. Prodávající není povinen uzavřít Smlouvu ohledně Zboží nebo Služeb zobrazených na Webu.</p><p>2. Objednávku činí Kupující vyplněním objednávkového formuláře a jeho odesláním tlačítkem označeným způsobem zřetelně vyjadřujícím povinnost zaplatit. Před odesláním může Kupující zadané údaje kontrolovat a měnit. Údaje musí být pravdivé a úplné. Odesláním objednávky Kupující potvrzuje, že se seznámil s těmito VOP a souhlasí s nimi; souhlas je podmínkou odeslání objednávky.</p><p>3. Odeslaná objednávka je návrhem Kupujícího na uzavření Smlouvy. Automatické potvrzení přijetí objednávky e-mailem není přijetím návrhu. Smlouva vzniká až okamžikem, kdy Prodávající doručí Kupujícímu e-mailem potvrzení o přijetí objednávky.</p><p>4. Prodávající je oprávněn objednávku před uzavřením Smlouvy odmítnout, zejména z důvodu nedostupnosti Zboží, vyčerpání kapacity pro Služby, neúplných nebo nepravdivých údajů nebo podezření ze zneužití. Již zaplacená cena bude Kupujícímu vrácena do 14 dnů.</p><p>5. Je-li na Webu nebo v objednávce uvedena zjevně chybná cena (např. v důsledku technické chyby), není Prodávající povinen Zboží či Službu za takovou cenu dodat; je oprávněn od Smlouvy odstoupit a zaplacené částky vrátit. O tom Prodávající Kupujícího bez zbytečného odkladu informuje.</p><p>6. Náklady na prostředky komunikace na dálku (např. připojení k internetu) nese Kupující; tyto náklady se neliší od základní sazby.</p><p>7. Prodávající Smlouvu archivuje v elektronické podobě a není přístupná třetím osobám. Kupující obdrží znění VOP a potvrzení objednávky e-mailem.</p><p>8. Prodávající je oprávněn pozastavit plnění, zrušit objednávku nebo zablokovat přístup k digitálnímu obsahu či komunitě při podezření ze zneužití, podvodu nebo při porušení VOP.</p><h2>Článek IV – Ceny a platební podmínky</h2><p>1. Prodávající je plátcem DPH. Ceny na Webu jsou uvedeny v Kč včetně DPH v zákonné výši, není-li uvedeno jinak. Cena dopravy a případné poplatky za platbu jsou uvedeny zvlášť; celková cena včetně všech poplatků je zobrazena v objednávce před jejím odesláním.</p><p>2. Při dodání do Slovenské republiky nebo jiného členského státu EU se uplatní sazba a pravidla DPH podle platných právních předpisů. Konečná cena je vždy zobrazena před odesláním objednávky. Je-li nabízena platba v jiné měně, rozhoduje kurz platební brány nebo banky a poplatky banky nese Kupující.</p><p>3. Cenu hradí Kupující předem, a to platební kartou prostřednictvím platební brány třetí strany, případně jiným způsobem nabídnutým v objednávce. Prodávající nezískává ani neukládá údaje o platební kartě; ty zpracovává poskytovatel platební brány podle svých podmínek.</p><p>4. Zboží, Služby a Digitální obsah jsou plněny po zaplacení ceny. Není-li cena zaplacena do 3 dnů od potvrzení objednávky (u plateb s odloženou splatností), je Prodávající oprávněn Smlouvu zrušit.</p><p>5. Daňový doklad (fakturu) vystaví Prodávající v elektronické podobě a zašle ji na e-mail Kupujícího; Kupující s elektronickým doručováním souhlasí. Kupující – Podnikatel uvede v objednávce své IČO, DIČ a fakturační údaje.</p><p>6. Slevové kódy, akce a zaváděcí ceny platí po dobu uvedenou v nabídce nebo do vyčerpání zásob či kapacity, nelze-li jinak, nelze je kombinovat a nevzniká na ně nárok zpětně. Prodávající je oprávněn akci kdykoli ukončit; na již uzavřené Smlouvy to nemá vliv.</p><p>7. Vlastnické právo ke Zboží přechází na Kupujícího zaplacením celé ceny a převzetím Zboží.</p><p>8. Je-li Kupující Podnikatel a je v prodlení s úhradou, je povinen zaplatit úrok z prodlení v zákonné výši a smluvní pokutu 0,05 % z dlužné částky za každý den prodlení.</p><h2>Článek V – Dodání Zboží</h2><p>1. Zboží je dodáváno na území České republiky a Slovenské republiky prostřednictvím dopravců Zásilkovna, Balíkovna, případně PPL nebo jiného dopravce nabízeného v objednávce (na výdejní místo nebo na adresu). Dostupné způsoby a ceny dopravy jsou uvedeny v objednávce.</p><p>2. Prodávající odešle Zboží nejpozději do 7 kalendářních dnů od uzavření Smlouvy a zaplacení ceny (podle toho, co nastane později). Doba doručení dopravcem se řídí jeho podmínkami a do této lhůty se nezapočítává. Není-li Zboží skladem, informuje Prodávající Kupujícího o delší lhůtě a Kupující může objednávku zrušit. Nebyla-li dohodnuta jiná lhůta, dodá Prodávající Zboží nejpozději do 30 dnů od uzavření Smlouvy.</p><p>3. Kupující je povinen uvést správnou adresu nebo výdejní místo a být dostupný pro převzetí. Náklady opakovaného doručení z důvodu chybně uvedených údajů nebo nepřevzetí hradí Kupující.</p><p>4. Nebezpečí škody na Zboží přechází na Kupujícího jeho převzetím. Kupujícímu se doporučuje zásilku při převzetí zkontrolovat a při porušeném obalu sepsat s dopravcem protokol a bez odkladu informovat Prodávajícího; nesplnění tohoto doporučení nemá vliv na práva Spotřebitele z vadného plnění. Kupující – Podnikatel je povinen zásilku při převzetí prohlédnout a zjevné poškození bez zbytečného odkladu oznámit.</p><p>5. Nepřevezme-li Kupující zásilku v odběrní lhůtě a neodstoupí-li od Smlouvy podle čl. VI, je Prodávající oprávněn od Smlouvy odstoupit a požadovat náhradu účelně vynaložených nákladů (doprava tam i zpět, balné), kterou může započíst proti vrácené ceně.</p><h2>Článek VI – Odstoupení od Smlouvy</h2><p>1. Spotřebitel má právo odstoupit od Smlouvy uzavřené na dálku bez udání důvodu do 14 dnů (§ 1829 odst. 1 OZ). Lhůta běží u kupní smlouvy ode dne převzetí Zboží (u více druhů Zboží nebo dodání po částech ode dne převzetí poslední dodávky), u smlouvy o poskytování služeb ode dne uzavření Smlouvy.</p><p>2. Odstoupení Spotřebitel oznámí Prodávajícímu e-mailem na adresu <a href=\"mailto:info@kodvedomi.com\">info@kodvedomi.com</a>, datovou schránkou nebo písemně na adresu sídla; lze využít vzorový formulář v Příloze č. 1. Lhůta je zachována, bylo-li oznámení odesláno nejpozději poslední den lhůty. Prodávající přijetí odstoupení potvrdí.</p><p>3. Spotřebitel je povinen Zboží vrátit Prodávajícímu nejpozději do 14 dnů od odstoupení na adresu sídla Prodávajícího nebo na adresu, kterou Prodávající sdělí. Náklady spojené s vrácením Zboží nese Spotřebitel (§ 1832 OZ). Zboží musí být vráceno kompletní, nepoškozené a bez známek používání nad rámec nezbytného seznámení s jeho vlastnostmi, nejlépe v původním obalu. Zásilky na dobírku nejsou přijímány.</p><p>4. Prodávající vrátí Spotřebiteli všechny přijaté peněžní prostředky včetně nákladů na dodání (nejlevnější nabízený způsob dopravy) do 14 dnů od oznámení odstoupení, a to stejným způsobem, jakým je přijal, nedohodnou-li se strany jinak. Prodávající není povinen vrátit peněžní prostředky dříve, než mu Spotřebitel Zboží vrátí nebo prokáže jeho odeslání.</p><p>5. Prodávající je oprávněn jednostranně započíst svůj nárok na náhradu škody způsobené snížením hodnoty vráceného Zboží (§ 1833 OZ) proti nároku Spotřebitele na vrácení ceny.</p><p>6. Podle § 1837 OZ nelze od Smlouvy odstoupit zejména u: (i) Zboží upraveného podle přání Spotřebitele nebo pro jeho osobu; (ii) Zboží v uzavřeném obalu, které z hygienických důvodů nelze vrátit a jehož obal byl porušen; (iii) Zboží, které bylo po dodání nenávratně smíseno s jiným zbožím; (iv) dodání Digitálního obsahu, který nebyl dodán na hmotném nosiči a jehož dodání bylo zahájeno s předchozím výslovným souhlasem Spotřebitele; (v) Služby plně poskytnuté s předchozím výslovným souhlasem Spotřebitele.</p><p>7. Digitální obsah a Služby. Prodávající tímto před uzavřením Smlouvy sděluje, že u Digitálního obsahu dodaného ihned po zaplacení a u Služby plně poskytnuté před uplynutím 14denní lhůty právo na odstoupení nevzniká, resp. zaniká. Kupující při objednávce zaškrtnutím příslušného souhlasu (i) výslovně žádá o dodání, resp. zahájení plnění ihned po zaplacení, (ii) bere na vědomí ztrátu práva na odstoupení v uvedených případech a (iii) bere na vědomí, že odstoupí-li od smlouvy o službě po zahájení plnění ve lhůtě, uhradí poměrnou část ceny za plnění poskytnuté do odstoupení (§ 1834 OZ). Bez udělení souhlasu nebude plnění před uplynutím 14denní lhůty zahájeno.</p><p>8. Jestliže byl ke Zboží poskytnut dárek a Spotřebitel od Smlouvy odstoupí, darovací smlouva zaniká a Spotřebitel je povinen dárek vrátit spolu se Zbožím.</p><p>9. Prodávající je oprávněn od Smlouvy odstoupit zejména při nedostupnosti Zboží nebo Služby, vyčerpání kapacity, zjevně chybné ceně nebo nezaplacení ceny. Již zaplacené částky vrátí do 14 dnů.</p><p>10. Kupující – Podnikatel nemá právo na odstoupení bez důvodu. Zrušení objednávky je možné pouze se souhlasem Prodávajícího, který může požadovat úhradu již vynaložených nákladů.</p><p>11. Storno podmínky koučinku (čl. VIII) a pravidla členství v komunitě (čl. X) nejsou ustanoveními tohoto článku dotčena.</p><h2>Článek VII – Rozbory</h2><p>1. Rozbor je individuální Služba zpracovaná na základě údajů od Kupujícího (zejména jméno, datum, případně čas a místo narození, otázky). Kupující odpovídá za správnost a úplnost údajů. Rozbor zpracovaný na základě chybných údajů není vadným plněním; opravu nebo nové zpracování může Prodávající provést za úplatu.</p><p>2. Forma a rozsah rozboru jsou uvedeny v popisu produktu na Webu; rozbor je zpravidla dodán elektronicky na e-mail Kupujícího. Prodávající dodá rozbor nejpozději do 7 kalendářních dnů od zaplacení a doručení všech potřebných podkladů. Lhůta se prodlužuje o dobu, po kterou Kupující nedodá podklady nebo nereaguje na výzvu Prodávajícího.</p><p>3. Rozbor má osobní povahu a je určen výhradně Kupujícímu. Kupující nesmí rozbor zveřejňovat, šířit ani komerčně využívat bez předchozího písemného souhlasu Prodávajícího.</p><p>4. Rozbor je zpracován s péčí řádného odborníka v dané oblasti a podle použité metody. Subjektivní nespokojenost s obsahem, skutečnost, že se výklad nenaplnil, nebo že neodpovídá očekávání, sama o sobě není vadou.</p><p>5. Opakované rozbory a doplňující konzultace nejsou součástí ceny, není-li uvedeno jinak. Právo na odstoupení se řídí čl. VI odst. 7.</p><h2>Článek VIII – Individuální koučink a konzultace</h2><p>1. Koučink probíhá formou individuálních sezení 1:1, a to online (videohovorem) nebo osobně na místě dohodnutém mezi stranami. Délka sezení, ceny a balíčky jsou uvedeny v nabídce na Webu.</p><p>2. Termín sezení se sjednává e-mailem; termín dohodnutý a potvrzený e-mailem je pro obě strany závazný. Po zprovoznění rezervačního systému napojeného na kalendář Prodávajícího je závazná rezervace potvrzená tímto systémem nebo e-mailem. Sezení se hradí předem, nejpozději před jeho konáním.</p><p>3. Kupující může sezení bezplatně přesunout nebo zrušit nejpozději 48 hodin před jeho začátkem (e-mailem nebo přes rezervační systém). Při zrušení či přesunu v pozdější době a při neúčasti má Prodávající nárok na storno poplatek 1 000 Kč za každé neuskutečněné sezení (online i osobní, bez ohledu na délku), jakožto paušální náhradu vyhrazeného času a nákladů. Poplatek může Prodávající započíst proti zaplacené ceně; po dohodě s Kupujícím může být u balíčku vypořádán tak, že se sezení považuje za čerpané. Prodávající je oprávněn poplatek prominout.</p><p>4. Pozdní příchod Kupujícího nezakládá nárok na prodloužení sezení; sezení končí v původně plánovaný čas. Nedostaví-li se Kupující do 15 minut od začátku sezení bez omluvy, považuje se sezení za neuskutečněné z jeho viny.</p><p>5. Prodávající může sezení přesunout z důvodu nemoci, vyšší moci nebo jiných vážných důvodů a nabídne náhradní termín. Nevyhovuje-li Kupujícímu žádný nabídnutý termín, vrátí Prodávající cenu neuskutečněného sezení.</p><p>6. Balíčky sezení. Kupující je povinen sezení z balíčku vyčerpat do 12 měsíců od zakoupení balíčku. Nevyčerpaná sezení po uplynutí této doby propadají bez nároku na vrácení ceny. Balíček je nepřenosný na třetí osobu bez souhlasu Prodávajícího. Nemůže-li Prodávající po dobu platnosti balíčku nabídnout termín z vlastních důvodů, platnost balíčku se přiměřeně prodlouží.</p><p>7. Zaváděcí ceny a akce platí pro omezený počet klientů nebo po omezenou dobu, nezakládají nárok na budoucí slevu a Prodávající je může kdykoli ukončit. Kapacita koučinku je omezena; Prodávající je oprávněn objednávku z kapacitních důvodů odmítnout a zaplacenou cenu vrátit.</p><p>8. Kupující poskytuje pravdivé informace, účastní se aktivně a odpovídá za technické podmínky online sezení (připojení, zařízení, nerušené prostředí). Pořizování audio nebo video záznamu sezení bez předchozího písemného souhlasu Prodávajícího je zakázáno.</p><p>9. Prodávající zachovává mlčenlivost o informacích sdělených v rámci koučinku, s výjimkou případů, kdy mu zákon ukládá povinnost informace sdělit, nebo kdy hrozí bezprostřední nebezpečí újmy Kupujícímu či jiné osobě.</p><p>10. Koučink není psychoterapie ani léčba (čl. II). Kupující prohlašuje, že není v akutní krizi vyžadující odbornou péči, resp. že takovou péči vyhledá. Poruší-li Kupující VOP nebo se chová nevhodně, je Prodávající oprávněn spolupráci ukončit bez náhrady za již vyhrazené termíny a nevyčerpaná sezení.</p><p>11. Práva Spotřebitele na odstoupení podle čl. VI nejsou tímto článkem dotčena.</p><h2>Článek IX – Digitální obsah a online programy</h2><p>1. Digitální obsah (e-knihy, PDF, audionahrávky, videa, online programy, šablony) je dodáván ihned po zaplacení odkazem ke stažení v e-mailu nebo zpřístupněním v členské zóně či na platformě. Přístup k online programům trvá po dobu uvedenou u produktu.</p><p>2. Kupující získává nevýhradní, nepřenosnou licenci k osobnímu nekomerčnímu užití Digitálního obsahu, bez územního omezení, po dobu trvání přístupu (u e-knih a PDF po dobu trvání autorských práv). Kupující smí zhotovit záložní kopii pro vlastní potřebu.</p><p>3. Kupující nesmí Digitální obsah ani přístupové údaje kopírovat, sdílet, prodávat, půjčovat, nahrávat na internet, zveřejňovat, upravovat, přepisovat, zpřístupňovat třetím osobám ani jej využívat ke strojovému učení a trénování systémů umělé inteligence.</p><p>4. Prodávající je oprávněn označit Digitální obsah identifikačními prvky (např. vodoznakem se jménem nebo e-mailem Kupujícího) pro účely dohledání porušení.</p><p>5. Technické požadavky (internet, přehrávač, čtečka PDF) zajišťuje Kupující na vlastní náklady. Prodávající je oprávněn Digitální obsah aktualizovat a upravovat, aniž by došlo k podstatnému zhoršení jeho užitných vlastností.</p><p>6. Při porušení čl. IX odst. 2 a 3 je Kupující povinen zaplatit Prodávajícímu smluvní pokutu 10 000 Kč za každé jednotlivé porušení (§ 2048 OZ); zaplacením pokuty není dotčeno právo na náhradu škody v plné výši ani právo na zablokování přístupu bez náhrady. Soud může nepřiměřeně vysokou pokutu snížit.</p><p>7. Právo na odstoupení se řídí čl. VI odst. 7, práva z vadného plnění čl. XI.</p><h2>Článek X – Komunita a členský obsah (HeroHero)</h2><p>1. Členství v placené komunitě Kódu Vědomí je zajišťováno prostřednictvím platformy HeroHero (třetí strana). Předplatné, platby, zrušení členství a vracení plateb se řídí také podmínkami a pravidly platformy HeroHero, se kterými člen souhlasí při registraci. Prodávající není provozovatelem platformy a neodpovídá za její technický provoz.</p><p>2. Členský obsah (videa, nahrávky, živá vysílání, kurzy, texty, PDF a další) je autorským dílem chráněným zákonem č. 121/2000 Sb., autorský zákon, a je určen výhradně členům pro jejich osobní užití. Bez předchozího písemného souhlasu autora je zakázáno obsah jakkoli šířit, sdílet, kopírovat, stahovat, nahrávat (včetně záznamu obrazovky a zvuku), přepisovat, upravovat, zveřejňovat, zpřístupňovat třetím osobám nebo předávat přihlašovací údaje.</p><p>3. Při porušení tohoto zákazu je Prodávající oprávněn členství okamžitě ukončit nebo zablokovat bez nároku na vrácení plateb, požadovat smluvní pokutu 10 000 Kč za každé jednotlivé porušení (§ 2048 OZ), náhradu škody přesahující pokutu a uplatnit nároky podle autorského zákona (zejména na zdržení se porušování, odstranění obsahu a vydání bezdůvodného obohacení).</p><p>4. Členové jsou povinni komunikovat s respektem. Je zakázáno zveřejňovat nenávistné, urážlivé, nezákonné nebo klamavé projevy, spam, reklamu a vydávat se za jinou osobu. Při závažném nebo opakovaném porušení je Prodávající oprávněn příspěvky odstranit a člena vyloučit bez náhrady.</p><p>5. Obsah komunity a příspěvky jiných členů vyjadřují názory jejich autorů; Prodávající za ně neodpovídá. Obsah má inspirační charakter (čl. II).</p><p>6. Zvýhodněné (zaváděcí) ceny členství pro první členy platí pouze po dobu nepřerušeného členství. Po zrušení členství, jeho ukončení nebo přerušení plateb nárok na zvýhodněnou cenu zaniká a při obnovení se uplatní aktuální cena. Bonusy poskytované v souvislosti s členstvím (např. bezplatné týdny členství u klientů koučinku) nejsou vyplatitelné v penězích ani přenosné.</p><p>7. Bezplatné části komunity (např. privátní skupina na Facebooku, profil na Instagramu) jsou poskytovány bez právního nároku. Prodávající je může kdykoli změnit nebo ukončit; platí pravidla příslušných třetích platforem.</p><h2>Článek XI – Práva z vadného plnění (reklamace)</h2><p>1. Prodávající odpovídá za to, že Zboží, Služba a Digitální obsah nemají při převzetí či dodání vady. Práva Kupujícího z vadného plnění se řídí OZ a zákonem č. 634/1992 Sb., o ochraně spotřebitele.</p><p>2. Záruční doba na Zboží činí u Spotřebitele 24 měsíců (§ 2165 OZ) a u Podnikatele 12 měsíců od převzetí. Prodávající neposkytuje delší smluvní záruku, není-li výslovně uvedeno jinak.</p><p>3. Vadou není zejména:</p><ul><li>a) přirozená odlišnost přírodních materiálů (krystaly, kameny, dřevo, kůže, měď): barva, tvar, velikost, kresba, inkluze, drobné praskliny a odchylky od fotografií či popisu;</li><li>b) běžné opotřebení a přirozená změna vzhledu (např. oxidace a patina mědi, otěr);</li><li>c) poškození nesprávným používáním, skladováním či údržbou nebo nedodržením návodu (např. mytí měděné láhve v myčce, pád, působení vysoké teploty);</li><li>d) nenaplnění očekávaných nehmotných účinků Zboží, které Prodávající neslibuje (čl. II).</li></ul><p>4. Reklamaci uplatní Kupující bez zbytečného odkladu po zjištění vady e-mailem na adrese <a href=\"mailto:info@kodvedomi.com\">info@kodvedomi.com</a>. V reklamaci uvede číslo objednávky, popis vady a požadovaný způsob vyřízení a přiloží fotografie. Zboží zašle na adresu sdělenou Prodávajícím. Prodávající vydá potvrzení o uplatnění reklamace a o reklamaci rozhodne ihned, ve složitých případech do 3 pracovních dnů; reklamaci včetně odstranění vady vyřídí do 30 dnů od uplatnění, nedohodnou-li se strany na delší lhůtě. Při oprávněné reklamaci hradí Prodávající účelně vynaložené náklady.</p><p>5. Spotřebitel má nároky z vadného plnění podle OZ (odstranění vady, přiměřená sleva, odstoupení od Smlouvy při podstatné vadě). Reklamaci Služby nebo Digitálního obsahu uplatní Kupující bez zbytečného odkladu po zjištění vady; Podnikatel nejpozději do 30 dnů od dodání nebo uskutečnění. Prodávající nabídne nápravu (doplnění, opravu, nové zpracování) nebo, není-li to možné, přiměřenou slevu či vrácení ceny.</p><h2>Článek XII – Autorská práva a duševní vlastnictví</h2><p>1. Veškerý obsah Webu a produktů (texty, články, rozbory, videa, nahrávky, kurzy, grafika, logo, vizuální identita, fotografie, název „Kód Vědomí“) je chráněn autorským právem a dalšími právními předpisy. Práva k němu náleží Prodávajícímu, případně jejich autorce Soně Edde (Arael) či jiným oprávněným osobám.</p><p>2. Bez předchozího písemného souhlasu je zakázáno obsah kopírovat, upravovat, šířit, veřejně sdělovat ani komerčně využívat. Prodávající si výslovně vyhrazuje práva k těžbě textů a dat (text and data mining) ve smyslu autorského zákona a směrnice (EU) 2019/790.</p><p>3. Právo citace podle § 31 autorského zákona zůstává zachováno v zákonném rozsahu s uvedením autora a zdroje.</p><p>4. Poskytne-li Kupující Prodávajícímu recenzi, referenci nebo fotografii, uděluje souhlas s jejich zveřejněním v propagaci Prodávajícího; jméno bude uvedeno jen s jeho souhlasem.</p><h2>Článek XIII – Odpovědnost a vyšší moc</h2><p>1. Prodávající odpovídá za škodu podle OZ. Odpovědnost vůči Podnikatelům je omezena na skutečnou škodu nejvýše do výše ceny příslušné objednávky; ušlý zisk se nehradí. Toto omezení se nevztahuje na škodu způsobenou úmyslně nebo z hrubé nedbalosti.</p><p>2. Prodávající neodpovídá zejména za: (i) rozhodnutí a jednání Kupujícího učiněná na základě rozborů, koučinku nebo obsahu; (ii) výpadky a chyby služeb třetích stran (internet, platební brána, dopravce, platforma HeroHero, e-mailové a videokonferenční služby, sociální sítě); (iii) škodu vzniklou nesprávným použitím Zboží; (iv) škodu způsobenou neposkytnutím součinnosti Kupujícím.</p><p>3. Prodávající neodpovídá za porušení povinnosti způsobené vyšší mocí (§ 2913 odst. 2 OZ), zejména epidemií, přírodní událostí, výpadkem energií či sítě, opatřením orgánů veřejné moci, stávkou dopravců nebo vážným onemocněním. Termíny se po dobu trvání překážky přiměřeně prodlužují; trvá-li překážka déle než 30 dnů, může každá strana od Smlouvy odstoupit a Prodávající vrátí platbu za nesplněné plnění.</p><p>4. Omezení odpovědnosti platí v rozsahu přípustném zákonem a nedotýká se újmy na přirozeném právu člověka na život a zdraví ani práv Spotřebitele, která nelze omezit.</p><h2>Článek XIV – Osobní údaje, cookies a obchodní sdělení</h2><p>1. Správcem osobních údajů je Kód Vědomí s.r.o. Údaje jsou zpracovávány pro plnění Smlouvy, plnění zákonných povinností (účetnictví, daně), ochranu právních nároků a na základě souhlasu nebo oprávněného zájmu pro marketing, a to v souladu s nařízením (EU) 2016/679 (GDPR) a zákonem č. 110/2019 Sb. Podrobnosti včetně práv subjektů údajů (přístup, oprava, výmaz, omezení zpracování, přenositelnost, námitka, stížnost u Úřadu pro ochranu osobních údajů) jsou uvedeny v samostatném dokumentu „Zásady ochrany osobních údajů“ zveřejněném na Webu.</p><p>2. Údaje potřebné k plnění (jméno, adresa, e-mail, telefon, výdejní místo, datum narození u rozborů) jsou v nezbytném rozsahu předávány dopravcům, poskytovateli platební brány, účetním, poskytovatelům IT služeb a platformě HeroHero.</p><p>3. Informace sdělené v rámci koučinku mohou zahrnovat údaje o zdraví; Kupující není povinen je sdělovat. Prodávající je zpracovává jen se souhlasem Kupujícího a v nezbytném rozsahu.</p><p>4. Obchodní sdělení (newsletter) zasílá Prodávající pouze se souhlasem nebo v případech dovolených § 7 odst. 3 zákona č. 480/2004 Sb., s možností kdykoli je odmítnout. Web používá cookies v souladu s nastavením a informacemi uvedenými na Webu.</p><h2>Článek XV – Řešení sporů a rozhodné právo</h2><p>1. Stížnosti a dotazy lze zasílat na <a href=\"mailto:info@kodvedomi.com\">info@kodvedomi.com</a>. Prodávající je vyřídí bez zbytečného odkladu, nejpozději do 30 dnů.</p><p>2. Spotřebitel, kterému se spor nepodařilo vyřešit přímo s Prodávajícím, se může obrátit na subjekt mimosoudního řešení spotřebitelských sporů: Česká obchodní inspekce, Štěpánská 567/15, 120 00 Praha 2, IČ 00020869, www.adr.coi.cz. Návrh lze podat do 1 roku od prvního uplatnění práva u Prodávajícího. Spotřebitelé ze Slovenské republiky se mohou obrátit též na Slovenskú obchodnú inšpekciu (www.soi.sk). Dozor nad dodržováním povinností Prodávajícího vykonává Česká obchodní inspekce.</p><p>3. Smlouvy se řídí právním řádem České republiky. U Spotřebitelů s obvyklým bydlištěm ve Slovenské republice tím není dotčena ochrana plynoucí z kogentních ustanovení práva tohoto státu (čl. 6 nařízení (ES) č. 593/2008). Pro spory s Podnikateli jsou příslušné soudy podle sídla Prodávajícího; pro spory se Spotřebiteli platí zákonná pravidla příslušnosti.</p><h2>Článek XVI – Závěrečná ustanovení</h2><p>1. Je-li nebo stane-li se některé ustanovení VOP neplatným nebo neúčinným, zůstávají ostatní ustanovení nedotčena. Neplatné ustanovení se nahradí ustanovením nejbližším jeho účelu.</p><p>2. Změny Smlouvy a odchylky od VOP vyžadují písemnou formu; postačuje e-mail. Ústní ujednání mimo Smlouvu nejsou závazná.</p><p>3. Komunikace probíhá e-mailem na adresy uvedené v objednávce a v čl. I odst. 8. Kupující odpovídá za funkčnost své e-mailové schránky. Zpráva zaslaná Podnikateli se považuje za doručenou následující pracovní den po odeslání.</p><p>4. Tyto VOP nabývají účinnosti dne 14. 12. 2026.</p><h2>Příloha č. 1 – Vzorový formulář pro odstoupení od Smlouvy</h2><p>(Vyplňte a odešlete tento formulář pouze v případě, že chcete od Smlouvy odstoupit. Použití formuláře není povinné.)</p><p>Adresát: Kód Vědomí s.r.o., Kaprova 42/14, Staré Město, 110 00 Praha 1, datová schránka nm6sgmf, e-mail <a href=\"mailto:info@kodvedomi.com\">info@kodvedomi.com</a></p><p>Oznamuji, že tímto odstupuji od smlouvy o nákupu tohoto zboží / o poskytnutí této služby (nehodící se škrtněte):</p><p>______________________________________________</p><p>Číslo objednávky: ______________________</p><p>Datum objednání / datum obdržení: ______________________</p><p>Jméno a příjmení spotřebitele: ______________________________________________</p><p>Adresa spotřebitele: ________________________________________________________</p><p>E-mail spotřebitele: ______________________</p><p>Peníze žádám vrátit stejným způsobem, jakým byly zaplaceny (platební kartou).</p><p>Datum: ______________________</p><p>Podpis spotřebitele (pouze pokud je formulář zasílán v listinné podobě): ______________________</p>" },
  privacy: { title: 'Ochrana osobních údajů', text: '<p>Zásady zpracování osobních údajů připravujeme. Do jejich zveřejnění nás prosím kontaktuj e-mailem.</p>' },
  complaints: { title: 'Reklamační řád', text: "<p>Reklamace se řídí článkem XI <a href=\"#podminky\">obchodních podmínek</a>. Pro přehled ho uvádíme i zde.</p><h2>Článek XI – Práva z vadného plnění (reklamace)</h2><p>1. Prodávající odpovídá za to, že Zboží, Služba a Digitální obsah nemají při převzetí či dodání vady. Práva Kupujícího z vadného plnění se řídí OZ a zákonem č. 634/1992 Sb., o ochraně spotřebitele.</p><p>2. Záruční doba na Zboží činí u Spotřebitele 24 měsíců (§ 2165 OZ) a u Podnikatele 12 měsíců od převzetí. Prodávající neposkytuje delší smluvní záruku, není-li výslovně uvedeno jinak.</p><p>3. Vadou není zejména:</p><ul><li>a) přirozená odlišnost přírodních materiálů (krystaly, kameny, dřevo, kůže, měď): barva, tvar, velikost, kresba, inkluze, drobné praskliny a odchylky od fotografií či popisu;</li><li>b) běžné opotřebení a přirozená změna vzhledu (např. oxidace a patina mědi, otěr);</li><li>c) poškození nesprávným používáním, skladováním či údržbou nebo nedodržením návodu (např. mytí měděné láhve v myčce, pád, působení vysoké teploty);</li><li>d) nenaplnění očekávaných nehmotných účinků Zboží, které Prodávající neslibuje (čl. II).</li></ul><p>4. Reklamaci uplatní Kupující bez zbytečného odkladu po zjištění vady e-mailem na adrese <a href=\"mailto:info@kodvedomi.com\">info@kodvedomi.com</a>. V reklamaci uvede číslo objednávky, popis vady a požadovaný způsob vyřízení a přiloží fotografie. Zboží zašle na adresu sdělenou Prodávajícím. Prodávající vydá potvrzení o uplatnění reklamace a o reklamaci rozhodne ihned, ve složitých případech do 3 pracovních dnů; reklamaci včetně odstranění vady vyřídí do 30 dnů od uplatnění, nedohodnou-li se strany na delší lhůtě. Při oprávněné reklamaci hradí Prodávající účelně vynaložené náklady.</p><p>5. Spotřebitel má nároky z vadného plnění podle OZ (odstranění vady, přiměřená sleva, odstoupení od Smlouvy při podstatné vadě). Reklamaci Služby nebo Digitálního obsahu uplatní Kupující bez zbytečného odkladu po zjištění vady; Podnikatel nejpozději do 30 dnů od dodání nebo uskutečnění. Prodávající nabídne nápravu (doplnění, opravu, nové zpracování) nebo, není-li to možné, přiměřenou slevu či vrácení ceny.</p>" }
};
