# X fără cont

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · **Latina**

**Versio:** 2.3.3 · **Ultima renovatio:** 2026-11-22

**Status:** experimentalis (pendet a servitiis tertiarum partium, quae saepe mutantur). **Sine rete:** minime — probatio Wayback archive.org appellat cum “Scan” premis; nexus directi, nexus quaestionis et speculorum localiter tantum generantur et a te aperiuntur.

Linguae interfaciei: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Instrumentorum copia ad publica profila in X (olim Twitter) sine ratione spectanda, in 8 linguis, in uno fasciculo HTML.

**Applicatio viva:** https://chiuta.github.io/X-fara-cont/

![Imago tabulae](screenshot.en.png)

## Quid sit

Nomen profili vel nexum inseris; applicatio quattuor “canales” aditus creat, omnes sine ratione et sine garantiis: nexum directum, tabularium Wayback Machine, indicem quaestionis (Google/Bing) et indicium ad instantias Nitter. Non est scraper: contentum X non legit (navigatrum hoc per CORS prohibet), nexus tantum aedificat et probat num in archive.org instantanea (snapshot) praesto sit.

## Facultates

- Interfacies in 8 linguis: RO, EN, FR, IT, ES, PT, DE, HU (lingua navigatri sponte detegitur, alioquin RO; mutari potest bullis).
- Accipit `@name`, `name`, nexum profili vel nexum publicationis x.com / twitter.com (`…/name/status/123…`); nomen examinatur (1–15 litterae, numeri vel `_`), et nomina sectionum situs (`home`, `explore`, `i`, `search`, etc.) reiciuntur. Pro publicatione, nexus directi, quaestio Wayback, quaestio Google/Bing et nexus “Novam instantaneam petere” ad ipsam publicationis inscriptionem spectant.
- Pro nexibus publicationum diem creationis publicationis (UTC) ostendit, localiter ex ID computatum (ID snowflake notam temporis continent; computatio ad ID post Novembrem 2010 tantum valet). Hoc adiuvat ad rectam instantaneam Wayback eligendam; nulla rogatio retis fit.
- Nexus “Omnes captiones archivatae” ad plenum indicem captionum in Wayback Machine (in omnibus statibus canalis tabularii).
- Linea auxilii supra campum cum formis acceptis; clavis `/` focum ad campum movet.
- Canalis 1 — nexus directi ad x.com et twitter.com.
- Canalis 2 — API `archive.org/wayback/available` interrogat (x.com, deinde twitter.com) et, si instantaneam invenit, eam in cancello segregato (sandbox) ostendit et nexum ad Wayback Machine offert; alioquin “Novam instantaneam petere” offert. Interrogatio terminum 8 secundorum habet, et nova perscrutatio priorem abrogat.
- Canalis 3 — quaestiones Google et Bing pro `site:x.com OR site:twitter.com "name"` (clic tantum aperiuntur).
- Canalis 4 — nexus ad indicem instantiarum Nitter (GitHub) et exemplar inscriptionis.
- **Pagina probationis (2.0.0):** post perscrutationem, relatio textualis cum die UTC, nexu canonico x.com (ex twitter.com/mobili normalizato), eius digitali impressione SHA-256, eventu Wayback et omni via (tabularia, quaestio, Nitter). Ultima linea (`#SHA256-REPORT …`) totius paginae impressionem continet; “Paginam exstantem verificare” eam denuo computat. Exscriptio, depositio .txt et historia localis (maxime 20, tantum per “Servare”). Impressio non est probatio iuridica nec authenticitatem attestatur.

## Instructio utentis

1. Linguam bullis supra elige (optio).
2. Nomen profili scribe vel nexum insere et “Scan” preme.
3. Nexibus in unoquoque canali utere; pro “tabulario Wayback”, eventum probationis exspecta.
4. Si tabularium non est, novum per nexum datum petere potes (aperitur in web.archive.org).

## Fiducia alternativarum (2.1.0)

- **Nitter:** applicatio **nullum indicem instantiarum servat** easque non probat; ad vicipaediam communitatis tantum nectit et plerasque instantias non operari declarat. Versio 2.1.0 admonitionem conspicuam addit nos **non adfirmare** quae instantiae operentur, et omnem instantiam rationem quam quaeris et inscriptionem IP tuam accipere. Canalem Nitter ut infidum tracta.
- **archive.today:** iuxta eventum Wayback nunc est nexus “Aperire in archive.today (alternativa)” ad `https://archive.ph/newest/<x.com link>`. Est tantum **nexus quem ipse aperis**: applicatio nullam rogationem automaticam ad archive.today facit (nulla probatio CAPTCHA/praesentiae) neque scit an instantanea exstet. Exemplar URL `/newest/` et praesentia servitii **a te verificanda sunt**; servitium a tertiis administratur, condiciones proprias habet et CAPTCHA ostendere potest.

## Secretum et rete

- Repositio localis: `localStorage`, `sessionStorage`, IndexedDB neque crustula (cookies) adhibet.
- Nulla telemetria, nullae rationes, nulla scripta vel typi externi. CSP in pagina nexus ad archive.org tantum permittit.
- In “Scan”, **nomen profili ad archive.org mittitur**: usque ad 2 quaestiones (una pro x.com, una pro twitter.com, altera tantum si prima nihil invenit). Si instantanea exstat, cancellus paginam ex web.archive.org onerat (alius contactus cum archive.org; inscriptio IP tua eis visibilis est). Nullus referrer mittitur.
- Nexus ad x.com, twitter.com, google.com, bing.com, github.com (Nitter) et web.archive.org (servatio) tantum aperiuntur si clicas.
- Nullas permissiones navigatri petit.

## Limites et admonitiones

- Nulla via garantita est: X authenticationem quovis tempore postulare potest, tabularia deesse vel obsoleta esse possunt, instantiae Nitter instabiles sunt.
- Adfirmationes in interfacie de statu X/Nitter anno 2026 (exempli gratia “X fere omnem aliam viam clausit”) auctoris observationes sunt. Status Nitter/XCancel die 11.10.2026 probatus est (vide Historiam); quovis tempore mutari potest.
- Tabularium contentum tertiarum partium continere potest; cancellus segregatus est, sed eum ut quamlibet paginam externam tracta.
- Applicatio cum X Corp., Internet Archive, Google, Microsoft neque cum incepto Nitter coniuncta non est.

## Localiter currere / sine rete

`index.html` depone et in navigatro aperi. Generatio nexuum sine interrete operatur; probatio tabularii et nexus externi nexum requirunt.

## Historia / Index mutationum

### 2.1.0 — 2026-10-27
- Nexus alternativus ad archive.today, expressa admonitio de instantiis Nitter, lineae status/sine rete, `CHANGELOG.md`. Antea: v2.0.0.

### 1.2.6 — 2026-10-23
- Nuntius “nomen profili invalidum” iterum vertitur cum lingua mutatur; submissio vacua campum non iam invalidum notat sine ullo nuntio.
- Bullae linguae nunc aream tactus 44 × 44 px habent.

### 1.2.4 — 2026-10-22
- fff-kit 1.1.4: areae tactus et magnitudo textus minima

### 1.2.3 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 cum 600 000 iterationibus, protectio contra clickjacking.

### 1.2.2 — 2026-10-22
- Mobile: nullus textus infra 12 px et areae tactus saltem 24 px (WCAG 2.5.8).

### 1.2.1 — 2026-10-22
- Titulus, descriptio meta et descriptio tabulae perspicuitatis fff-kit nunc linguam interfaciei sequuntur.

### 1.1.0 — 2026-10-14
- Exemplar subsidiarium et notatio datorum (fff-kit).

### 12 Octobris 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: versio et dies ultimae renovationis in applicatione ostenduntur

### 11 Octobris 2026 (tertia inscriptio)
- Superfluxus horizontalis ad 360 px correctus (cum longo nexu publicationis repetitus: scrollWidth 483 → 360); nexus et exemplar Nitter nunc in plures lineas franguntur.
- Dies publicationis ex ID computatus, in omnibus 7 linguis.

### 11 Octobris 2026 (secunda inscriptio)
- Subsidium pro nexibus publicationum (`/status/<number>`): instantanea Wayback, quaestio et nexus ad ipsam publicationis inscriptionem.
- Nomina reservata situs (`home`, `explore`, `i`…), quae ut nomina profilorum accipiebantur, reiecta; nexus “Omnes captiones archivatae”; linea auxilii et compendium `/` (in 7 linguas versa).
- CSP: `script-src` cum hash pro `'unsafe-inline'`.
- Imago tabulae renovata (linea auxilii).

### 11 Octobris 2026
- Tabella “Specula Nitter” (in omnibus 7 linguis) nunc condicionem die 11.10.2026 ostendit: monitio cessandi ab X mense Augusto 2026, continuatio a incepto Nitter nuntiata, XCancel iterum in rete, nitter.net officialis adhuc non operatur.
- Axe: 0 violationes, nullus superfluxus horizontalis ad 360 px.

Fontes die 11.10.2026 probati: privacyguides.org (7 Septembris 2026, “Alternate X.com frontend Nitter announces it will continue despite the cease and desist”), cybernews.com, alternativeto.net (Septembri 2026).

## Licentia

MIT — vide fasciculum [LICENSE](LICENSE).

## Auctor

Alexio — Alexandru-Ionuț Chiuță, contactus: alexio@trom.tf

## Summarium

X without an account est instrumentorum copia in uno fasciculo, in 8 linguis, ad publica profila X (Twitter) sine ingressu spectanda: nexus directi, inquisitio in Wayback Machine, quaestiones ad machinas quaerendi et indicium ad specula Nitter. Nexus publicationum (…/status/123) quoque supportantur. Non est scraper. Repositione navigatri neque scriptis tertiarum partium utitur. In “Scan”, nomen profili ad archive.org mittitur (usque ad duas inquisitiones) et instantanea inventa in cancello sandbox ex web.archive.org ostenditur. Licentia: MIT (vide LICENSE).

## archive.today: quid probari potuerit et quid non potuerit (2.2.0)

Die 2026-10-27 in rete quaesivi et articulum Vicipaediae “Archive.today” paginamque vici Archive Team legi (archive.* ex ambitu evolutionis aperire non potui). Ibi refertur: servitium anonymice administratur; nullam API submissionis habet et saepe CAPTCHA ostendit; Vicipaedia Anglica anno 2026 nexus ad id vetuit, impetum DDoS per paginam CAPTCHA eius et indicia manipulationis contenti archivati citans. Vicus Archive Team `https://archive.today/timegate/<original url>` pro ultimo exemplari documentat. Forma `https://archive.ph/newest/<url>` ab applicatione adhibita in **nullo** fonte a me lecto apparet, itaque **inconfirmata** manet; non est mutata quia ne forma timegate quidem probari potuit. Applicatio nunc breve monitum iuxta nexum ostendit (8 linguae; fr/it/es/pt/de/hu versiones automaticae sunt), quod haec facta Vicipaediae attribuit et ab applicatione non verificata esse dicit. Nexus adhuc tantum nexus est quem ipse aperis.
