# X fără cont

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · **Shqip** · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versioni:** 2.3.3 · **Përditësuar së fundi:** 2026-11-22

**Statusi:** eksperimental (varet nga shërbime të palëve të treta që ndryshojnë shpesh). **Offline:** jo — kontrolli i Wayback thërret archive.org kur shtypni “Scan”; lidhjet e drejtpërdrejta, të kërkimit dhe të pasqyrave krijohen vetëm lokalisht dhe i hapni ju.

Gjuhët e ndërfaqes: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Një set veglash për shikimin e profileve publike në X (më parë Twitter) pa llogari, në 8 gjuhë, në një skedar të vetëm HTML.

**Aplikacioni live:** https://chiuta.github.io/X-fara-cont/

![Pamje ekrani](screenshot.en.png)

## Çfarë është

Futni emrin e një profili ose një lidhje; aplikacioni krijon katër “kanale” qasjeje, të gjitha pa llogari dhe pa garanci: një lidhje të drejtpërdrejtë, një arkiv Wayback Machine, një indeks kërkimi (Google/Bing) dhe një tregues për instancat Nitter. Nuk është scraper: nuk lexon përmbajtjen e X (shfletuesi e bllokon këtë përmes CORS), vetëm ndërton lidhje dhe kontrollon nëse në archive.org ka një kopje (snapshot) të disponueshme.

## Veçoritë

- Ndërfaqe në 8 gjuhë: RO, EN, FR, IT, ES, PT, DE, HU (gjuha e shfletuesit zbulohet automatikisht, përndryshe RO; mund të ndryshohet me butonat).
- Pranon `@name`, `name`, një lidhje profili ose një lidhje postimi x.com / twitter.com (`…/name/status/123…`); emri vlerësohet (1–15 shkronja, shifra ose `_`), ndërsa emrat e seksioneve të faqes (`home`, `explore`, `i`, `search`, etj.) refuzohen. Për një postim, lidhjet e drejtpërdrejta, kërkesa te Wayback, kërkimi në Google/Bing dhe lidhja “Kërko një kopje të re” synojnë adresën e saktë të postimit.
- Për lidhjet e postimeve, shfaq datën e krijimit të postimit (UTC), të llogaritur lokalisht nga ID (ID-të snowflake përmbajnë një vulë kohore; llogaritja vlen vetëm për ID-të pas nëntorit 2010). Kjo ndihmon në zgjedhjen e kopjes së duhur të Wayback; nuk bëhet asnjë kërkesë rrjeti.
- Lidhja “Të gjitha kapjet e arkivuara” për listën e plotë të kapjeve në Wayback Machine (në të gjitha gjendjet e kanalit të arkivit).
- Një rresht ndihme mbi fushën me formatet e pranuara; tasti `/` e zhvendos fokusin te fusha.
- Kanali 1 — lidhje të drejtpërdrejta me x.com dhe twitter.com.
- Kanali 2 — pyet API-n `archive.org/wayback/available` (x.com, pastaj twitter.com) dhe, nëse gjen një kopje, e shfaq në një kornizë të izoluar (sandbox) dhe ofron një lidhje me Wayback Machine; përndryshe ofron “Kërko një kopje të re”. Kërkesa ka afat 8 sekondash, dhe një skanim i ri anulon të mëparshmin.
- Kanali 3 — kërkime në Google dhe Bing për `site:x.com OR site:twitter.com "name"` (hapen vetëm me klikim).
- Kanali 4 — lidhje me listën e instancave Nitter (GitHub) dhe modeli i adresës.
- **Fleta e provave (2.0.0):** pas një skanimi, një raport tekst me datën UTC, lidhjen kanonike x.com (të normalizuar nga twitter.com/mobile), shenjën e saj SHA-256, rezultatin e Wayback dhe çdo rrugë (arkiva, kërkim, Nitter). Rreshti i fundit (`#SHA256-REPORT …`) është shenja e të gjithë fletës; “Verifiko një fletë ekzistuese” e rillogarit. Kopjim, shkarkim .txt dhe histori lokale (maks. 20, vetëm pas “Ruaj”). Shenja nuk është provë ligjore dhe nuk dëshmon autenticitetin.

## Udhëzues përdorimi

1. Zgjidhni gjuhën me butonat lart (opsionale).
2. Shkruani emrin e profilit ose ngjitni lidhjen dhe shtypni “Scan”.
3. Përdorni lidhjet në çdo kanal; për “arkivin Wayback”, prisni rezultatin e kontrollit.
4. Nëse nuk ka arkiv, mund të kërkoni një të ri përmes lidhjes së ofruar (hapet në web.archive.org).

## Besueshmëria e alternativave (2.1.0)

- **Nitter:** aplikacioni **nuk mban asnjë listë instancash** dhe nuk i teston; vetëm lidh me wiki-n e komunitetit dhe thotë se shumica e instancave janë jashtë funksionit. Versioni 2.1.0 shton një paralajmërim të dukshëm se **nuk pretendojmë** se cilat instanca funksionojnë, dhe se çdo instancë merr llogarinë që kërkoni dhe adresën tuaj IP. Trajtojeni kanalin Nitter si të pabesueshëm.
- **archive.today:** pranë rezultatit të Wayback tani ka një lidhje “Hap në archive.today (alternativë)” te `https://archive.ph/newest/<x.com link>`. Është vetëm një **lidhje që e hapni vetë**: aplikacioni nuk bën asnjë kërkesë automatike te archive.today (pa kontroll CAPTCHA/disponueshmërie) dhe nuk di nëse ekziston një kopje. Modeli i URL-së `/newest/` dhe disponueshmëria e shërbimit **duhen verifikuar nga ju**; shërbimi drejtohet nga palë të treta, ka kushtet e veta dhe mund të shfaqë një CAPTCHA.

## Privatësia dhe rrjeti

- Ruajtja lokale: nuk përdor `localStorage`, `sessionStorage`, IndexedDB apo cookies.
- Pa telemetri, pa llogari, pa skripte apo shkronja të jashtme. CSP në faqe lejon vetëm lidhje me archive.org.
- Në “Scan”, **emri i profilit dërgohet te archive.org**: deri në 2 kërkesa (një për x.com, një për twitter.com, e dyta vetëm nëse e para nuk gjen asgjë). Nëse ekziston një kopje, korniza ngarkon një faqe nga web.archive.org (një kontakt tjetër me archive.org; adresa juaj IP është e dukshme për ta). Nuk dërgohet asnjë referrer.
- Lidhjet me x.com, twitter.com, google.com, bing.com, github.com (Nitter) dhe web.archive.org (ruajtje) hapen vetëm nëse klikoni.
- Nuk kërkon asnjë leje të shfletuesit.

## Kufizime dhe paralajmërime

- Asnjë rrugë nuk është e garantuar: X mund të kërkojë autentikim në çdo kohë, arkivat mund të mungojnë ose të jenë të vjetruara, instancat Nitter janë të paqëndrueshme.
- Deklaratat në ndërfaqe për gjendjen e X/Nitter në 2026 (për shembull “X ka mbyllur pothuajse çdo rrugë tjetër”) janë vëzhgime të autorit. Gjendja e Nitter/XCancel u kontrollua më 11.10.2026 (shih Historia); mund të ndryshojë në çdo kohë.
- Arkivi mund të përmbajë përmbajtje të palëve të treta; korniza është e izoluar, por trajtojeni si çdo faqe të jashtme.
- Aplikacioni nuk është i lidhur me X Corp., Internet Archive, Google, Microsoft apo projektin Nitter.

## Ekzekutimi lokal / offline

Shkarkoni `index.html` dhe hapeni në një shfletues. Krijimi i lidhjeve funksionon pa internet; kontrolli i arkivit dhe lidhjet e jashtme kërkojnë lidhje.

## Historia / Regjistri i ndryshimeve

### 2.1.0 — 2026-10-27
- Lidhje alternative archive.today, paralajmërim i qartë për instancat Nitter, rreshta statusi/offline, `CHANGELOG.md`. Më parë: v2.0.0.

### 1.2.6 — 2026-10-23
- Mesazhi “emër profili i pavlefshëm” tani përkthehet përsëri kur ndërrohet gjuha; një dërgim bosh nuk e shënon më fushën si të pavlefshme pa asnjë mesazh.
- Butonat e gjuhës tani kanë një zonë prekjeje 44 × 44 px.

### 1.2.4 — 2026-10-22
- fff-kit 1.1.4: zona prekjeje dhe madhësi minimale teksti

### 1.2.3 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 me 600 000 iteracione, mbrojtje kundër clickjacking.

### 1.2.2 — 2026-10-22
- Celular: asnjë tekst nën 12 px dhe zona prekjeje prej të paktën 24 px (WCAG 2.5.8).

### 1.2.1 — 2026-10-22
- Titulli, përshkrimi meta dhe përshkrimi i panelit të transparencës fff-kit tani ndjekin gjuhën e ndërfaqes.

### 1.1.0 — 2026-10-14
- Kopje rezervë dhe etiketim i të dhënave (fff-kit).

### 12 tetor 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: versioni dhe data e përditësimit të fundit shfaqen në aplikacion

### 11 tetor 2026 (hyrja e tretë)
- U rregullua tejmbushja horizontale në 360 px (e riprodhuar me një lidhje të gjatë postimi: scrollWidth 483 → 360); lidhjet dhe modeli Nitter tani thyhen në disa rreshta.
- Data e postimit llogaritet nga ID, në të 7 gjuhët.

### 11 tetor 2026 (hyrja e dytë)
- Mbështetje për lidhjet e postimeve (`/status/<number>`): kopje Wayback, kërkim dhe lidhje për adresën e saktë të postimit.
- U refuzuan emrat e rezervuar të faqes (`home`, `explore`, `i`…) që pranoheshin si emra profilesh; lidhja “Të gjitha kapjet e arkivuara”; rreshti i ndihmës dhe shkurtorja `/` (përkthyer në 7 gjuhë).
- CSP: `script-src` me hash në vend të `'unsafe-inline'`.
- Pamja e ekranit u përditësua (rreshti i ndihmës).

### 11 tetor 2026
- Karta “Pasqyrat Nitter” (në të 7 gjuhët) tani tregon situatën më 11.10.2026: njoftim ndalimi nga X në gusht 2026, rinisje e shpallur nga projekti Nitter, XCancel përsëri online, nitter.net zyrtar ende nuk funksionon.
- Axe: 0 shkelje, pa tejmbushje horizontale në 360 px.

Burimet e kontrolluara më 11.10.2026: privacyguides.org (7 shtator 2026, “Alternate X.com frontend Nitter announces it will continue despite the cease and desist”), cybernews.com, alternativeto.net (shtator 2026).

## Licenca

MIT — shih skedarin [LICENSE](LICENSE).

## Autori

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Përmbledhje

X without an account është një set veglash me një skedar të vetëm, në 8 gjuhë, për të parë profilet publike të X (Twitter) pa hyrë në llogari: lidhje të drejtpërdrejta, një kërkim në Wayback Machine, kërkesa në motorë kërkimi dhe një tregues për pasqyrat Nitter. Mbështeten edhe lidhjet e postimeve (…/status/123). Nuk është scraper. Nuk përdor ruajtje të shfletuesit as skripte të palëve të treta. Në “Scan”, emri i profilit dërgohet te archive.org (deri në dy kërkime) dhe një kopje e gjetur shfaqet në një kornizë sandbox nga web.archive.org. Licenca: MIT (shih LICENSE).

## archive.today: çfarë mund dhe çfarë nuk mund të kontrollohej (2.2.0)

Më 2026-10-27 kërkova në internet dhe lexova artikullin e Wikipedia-s “Archive.today” dhe faqen wiki të Archive Team (nuk munda të hapja archive.* nga mjedisi i zhvillimit). Raportohet atje: shërbimi drejtohet në mënyrë anonime; nuk ka API dorëzimi dhe shfaq shpesh CAPTCHA; Wikipedia angleze ndaloi lidhjet me të në 2026 duke përmendur një sulm DDoS përmes faqes së saj CAPTCHA dhe prova ndërhyrjeje në përmbajtjen e arkivuar. Wiki i Archive Team dokumenton `https://archive.today/timegate/<original url>` për kopjen e fundit. Forma `https://archive.ph/newest/<url>` që përdor aplikacioni nuk shfaqet në **asnjë** nga burimet që lexova, ndaj mbetet **e pakonfirmuar**; nuk u ndryshua sepse as forma timegate nuk mund të testohej. Aplikacioni tani shfaq një shënim të shkurtër pranë lidhjes (8 gjuhë; fr/it/es/pt/de/hu janë përkthime automatike) që ia atribuon këto fakte Wikipedia-s dhe thotë se nuk u verifikuan nga aplikacioni. Lidhja mbetet vetëm një lidhje që e hapni vetë.
