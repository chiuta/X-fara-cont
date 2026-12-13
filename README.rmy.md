# X fără cont

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · **Romani čhib** · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versia:** 2.3.3 · **Palutni nevipe:** 22 novembri 2026

**Statusi:** eksperimentalo (te lel katar servisi taro trito, save but ćerdile). **Bi internetosko:** na — o dikhipe an o Wayback bičhalel pe ko archive.org kana ćinđes “Scan”; e direktune, e rodipnaskre thaj e linkura le oglindenge si ćerde numa pe than thaj phrandime tutar.

Čhiba le interfaćeski: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Jekh kutija le instrumentenđi te dikhes e publikune profilura ko X (maj anglal Twitter) bi kontosko, an 8 čhiba, an jekh HTML-fajli.

**Aplikacia dži-dživdi:** https://chiuta.github.io/X-fara-cont/

![Sikavipe le ekranosko](screenshot.en.png)

## So si

Ćhivesa e anav le profilosko vaj jekh link; i aplikacia ćerel štar “kanalura” de lakhipe, sa bi kontosko thaj bi garancia: jekh direktuno link, jekh arhiva Wayback Machine, jekh rodipnaskro indeksi (Google/Bing) thaj jekh sikavno kaj e instancie Nitter. Na si scraper: na genel so si ko X (o browseri phandel adava prekal CORS), numa ćerel linkura thaj dikhel te si snapshot ko archive.org.

## Funkcie

- Interfaća an 8 čhiba: RO, EN, FR, IT, ES, PT, DE, HU (e čhiba le browserosko pindžarel pe korkori, aver RO; šaj te phares le butonenca).
- Lel `@name`, `name`, jekh link le profilosko vaj jekh link le postosko x.com / twitter.com (`…/name/status/123…`); o anav si verificime (1–15 literi, cifre vaj `_`), thaj e anava le sekciengre le sajtoske (`home`, `explore`, `i`, `search` thaj aver) na lel len. Baši jekh post, e direktune linkura, i rodipen ko Wayback, o Google/Bing thaj o link “Mang jekh nevo snapshot” džan ko tomnaro adresa le postosko.
- Baši e linkura le postenđe sikavel e data kana ćerdilo o post (UTC), kalkulime pe than katar o ID (e ID-ura snowflake si ane jekh timestamp; i kalkulacia lel numa e ID-ura palal o novembri 2010). Si lašo te ćinol o sasto snapshot Wayback; na ćerel pe ni jekh rodipen ando mreža.
- O link “Sa e arhivime kopie” kaj i sasti lista e kopienđi ando Wayback Machine (an sa e stări le arhivakere kanalosko).
- Jekh rindo le genipe opral o than le formatenđe save lel pe; i tasta `/` mukhel o fokus ko than.
- Kanali 1 — direktune linkura ko x.com thaj twitter.com.
- Kanali 2 — pučhel o API `archive.org/wayback/available` (x.com, paluteste twitter.com) thaj, te arakhel snapshot, sikavel les an jekh izolimo (sandbox) frame thaj del jekh link ko Wayback Machine; aver del “Mang jekh nevo snapshot”. O pučhipe si 8 sekundi timeout, thaj jekh neva skanirimi na pal e purani.
- Kanali 3 — rodipnaske Google thaj Bing pala `site:x.com OR site:twitter.com "name"` (phrandol pe numa pe klik).
- Kanali 4 — link ko lista e instancienđi Nitter (GitHub) thaj o modelo le adresako.
- **Lil le dokazenđo (2.0.0):** palal o skanirimi, jekh raporto an tekst e datasa UTC, o kanonikuno link x.com (normalizime katar twitter.com/mobile), lesko fingerprint SHA-256, o rezultato ko Wayback thaj sa o drom (arhive, rodipen, Nitter). I palutni rinda (`#SHA256-REPORT …`) ćerel fingerprint le sasto lilesko; “Verifikin jekh lil so si” kalkulil les palpale. Kopirimi, ṭhutkimi .txt thaj lokalno istoria (maximum 20, numa pe “Save”). O fingerprint na si zakonuno dokazi thaj na dokazil i autentićitate.

## Ghid le xasnaritorenđo

1. Alosar e čhiba le butonenca opral (te kames).
2. Ćhiv e anav le profilosko vaj ćhiv o link thaj ćin “Scan”.
3. Xasnaisar e linkura an sako kanali; baši “arhiva Wayback”, ažukar o rezultato le verifikaćiako.
4. Te nai arhiva, šaj mangės jekh nevi katar o link save del pe (phrandol pe ko web.archive.org).

## Siguripe le alternativenđo (2.1.0)

- **Nitter:** i aplikacia **na rakhel ni jekh lista instancienđi** thaj na ćerel len test; džal numa ko wiki le komunitetoske thaj phenel kaj but instancie si dine tele. I 2.1.0 ćhivel jekh dikhimasko dikhipe kaj **na** phenas save instancie keren buti, thaj kaj sako instancia lel o kontu so rodes thaj ćiro adresa IP. Xasnaisar o kanali Nitter sar bi siguro.
- **archive.today:** paše lo rezultato Wayback si akana jekh link “Open in archive.today (alternative)” ko `https://archive.ph/newest/<x.com link>`. Si numa jekh **link so phrandes korkoro**: i aplikacia na ćerel ni jekh automatikuno pučhipe ko archive.today (ni verifikaćia CAPTCHA/lakhipe) thaj na džanel te si snapshot. O modelo URL `/newest/` thaj o lakhipe le servisosko **te verifikines korkoro**; o servisi si le trite manušengo, ṭhovel peske pe regule thaj šaj te sikavel CAPTCHA.

## Privatnost thaj rețea

- Lokalno ćhuvipe: na xasnaisarel `localStorage`, `sessionStorage`, IndexedDB vaj cookies.
- Bi telemetria, bi kontura, bi anglune skripturi vaj fontura. O CSP ando lil muk numa e kontaktura ko archive.org.
- Kana ćines “Scan”, **o anav le profilosko bičhalel pe ko archive.org**: ji ko 2 pučhipen (jekh baši x.com, jekh baši twitter.com, o dujto numa te o dujto na arakhla ništo). Te si snapshot, o frame ladel jekh lil katar web.archive.org (jekh kontakt maj ko archive.org; len si dikhlo tiro IP). Na bičhalel pe referrer.
- E linkura ko x.com, twitter.com, google.com, bing.com, github.com (Nitter) thaj web.archive.org (ćhuvipe) phrandon pe numa te ćines pe lende.
- Na mangel ni jekh permisia le browserosko.

## Limite thaj ogrubi

- Ni jekh drom na si garantime: o X šaj te mangel autentifikaćia sako vrjama, e arhive šaj te našti si vaj te si purane, e instancie Nitter si bi stabile.
- E phendimata ando interfaća pal o stări le X/Nitter ando 2026 (sar “o X phandlja kolaj sa e aver droma”) si dikhipena le autoreske. O stări le Nitter/XCancel sas verifikime ko 11.10.2026 (dikh Istoria); šaj te ćerdol aver sako vrjama.
- I arhiva šaj te ankalavel zuralipe le trite manušengo; o frame si izolimo, ama xasnaisar les sar sako avri lil.
- I aplikacia na si phandli e X Corp., Internet Archive, Google, Microsoft vaj e proekteja Nitter.

## Te prindžares pe than / bi internetosko

Ladel `index.html` thaj phrand les ando browseri. I generacia le linkurengi kerel buti bi internetosko; i verifikacia le arhivako thaj e avrutne linkura mangen kontakt.

## Istoria / Changelog

### 2.1.0 — 27 oktombri 2026
- Alternativo link archive.today, hari ogrubi pal e instancie Nitter, rindi le statusosko/bi internetosko, `CHANGELOG.md`. Anglal: v2.0.0.

### 1.2.6 — 23 oktombri 2026
- O mesaji “nevalido anav le profilosko” si palpale talmaćimo kana paruvel pe i čhib; jekh bufo bičhalipe na markirel pale o than sar nevalido bi ni jekh mesaji.
- E butonura le čhibjengre si akana 44 × 44 px baši o ćhuvipe le angustenca.

### 1.2.4 — 22 oktombri 2026
- fff-kit 1.1.4: than baši o ćhuvipe thaj minimalo bariipe le tekstosko

### 1.2.3 — 22 oktombri 2026
- fff-kit 1.1.2: PBKDF2 600.000 iteracie, aparipe maškar clickjacking.

### 1.2.2 — 22 oktombri 2026
- Mobil: ni jekh tekst telal 12 px thaj than baši o ćhuvipe minimum 24 px (WCAG 2.5.8).

### 1.2.1 — 22 oktombri 2026
- O titlu, o meta description thaj o describipe le panelosko le transparencako fff-kit džan akana pala i čhib le interfaćeski.

### 1.1.0 — 14 oktombri 2026
- Backup thaj markirimi le datenđo (fff-kit).

### 12 oktombri 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: i versia thaj i data le palutne nevipaski sikavel pe ando aplikacia

### 11 oktombri 2026 (o trito rindo)
- Lačharda pe o orizontalno kidipe pe 360 px (ćerdilo pe jekh bari link le postosko: scrollWidth 483 → 360); e linkura thaj o modelo Nitter phagon pe akana pe but rindi.
- I data le postosko kalkulime katar o ID, an sa e 7 čhiba.

### 11 oktombri 2026 (o dujto rindo)
- Suporto baši e linkura le postenđe (`/status/<number>`): snapshot Wayback, rodipen thaj linkura baši o tomnaro adresa le postosko.
- Na lel pe e rezervime anava le sajtoske (`home`, `explore`, `i`…) save lenas pe sar anava le profilurengo; link “Sa e arhivime kopie”; rindi le genipaski thaj o shortcut `/` (talmaćime an 7 čhiba).
- CSP: `script-src` e hash thaj na `'unsafe-inline'`.
- Sikavipe le ekranosko nevo (i rindi le genipaski).

### 11 oktombri 2026
- I karta “Oglindi Nitter” (an sa e 7 čhiba) sikavel akana o stări sar ko 11.10.2026: pherdo ogrubi le X ko avgusto 2026, o neverin le proektosko Nitter, XCancel pale online, o oficialo nitter.net ćhi kerel buti.
- Axe: 0 violacie, bi orizontalno kidipe pe 360 px.

Izvora verifikime ko 11.10.2026: privacyguides.org (7 sept. 2026, “Alternate X.com frontend Nitter announces it will continue despite the cease and desist”), cybernews.com, alternativeto.net (sept. 2026).

## Licenca

MIT — dikh o fajli [LICENSE](LICENSE).

## Autori

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Rezumato

X without an account si jekh kutija instrumentenđi an jekh fajli, an 8 čhiba, te dikhes e publikune profilura le X (Twitter) bi te del pe an kontu: direktune linkura, jekh rodipen ko Wayback Machine, pučhipena ko rodipnaskre motora thaj jekh sikavno ko oglindi Nitter. E linkura le postenđe (…/status/123) si dine suportosa. Na si scraper. Na xasnaisarel ćhuvipe le browserosko thaj skripturi le trite manušengo. Kana ćines “Scan”, o anav le profilosko bičhalel pe ko archive.org (ji ko duj pučhipena) thaj jekh snapshot so arakhlo sikavel pe an jekh izolimo frame katar web.archive.org. Licenca: MIT (dikh LICENSE).

## archive.today: so šaj sas verifikime thaj so na (2.2.0)

Ko 2026-10-27 rodem ko internet thaj genem i artikla le Wikipedijakiri “Archive.today” thaj i pagina le wiki Archive Team (na šaj phrandem archive.* katar o than le zurarimasko). Phendo si adaj: o servisi si bi anav; na si les API baši bičhalipe thaj sikavel ćirla CAPTCHA; i Wikipedija an engleziko phandlja e linkura ande lesko ando 2026 pala jekh DDoS-atako prekal lesko lil CAPTCHA thaj dokaza kaj ćerde paruvipena ando arhivime ankalavipe. O wiki Archive Team ćhivel `https://archive.today/timegate/<original url>` baši i palutni kopia. O model `https://archive.ph/newest/<url>` so xasnaisarel i aplikacia si ando **ni jekh** katar e izvora so genem, vaj si **na verifikime**; na paruvdem les, bi i forma timegate na šaj ćerdilo test. I aplikacia sikavel akana jekh hari nota paše o link (an 8 čhiba; fr/it/es/pt/de/hu si automatikune talmaćimata) so ćhivel adala fakte ko Wikipedia thaj phenel kaj i aplikacia na verifikisarda len. O link si pale numa jekh link so phrandes korkoro.
