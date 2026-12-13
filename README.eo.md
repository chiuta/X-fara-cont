# X fără cont

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · **Esperanto** · [Latina](README.la.md)

**Versio:** 2.3.3 · **Laste ĝisdatigita:** 2026-11-22

**Stato:** eksperimenta (dependas de triaj servoj, kiuj ofte ŝanĝiĝas). **Senrete:** ne — la kontrolo de Wayback kontaktas archive.org kiam vi premas “Scan”; la rektaj ligiloj, la serĉaj kaj spegulaj ligiloj estas kreataj nur loke kaj vi mem malfermas ilin.

Interfacaj lingvoj: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Ilaro por rigardi publikajn profilojn en X (antaŭe Twitter) sen konto, en 8 lingvoj, en unu sola HTML-dosiero.

**Vivanta aplikaĵo:** https://chiuta.github.io/X-fara-cont/

![Ekrankopio](screenshot.en.png)

## Kio ĝi estas

Vi enmetas profilan nomon aŭ ligilon; la aplikaĵo kreas kvar alirajn “kanalojn”, ĉiuj sen konto kaj sen garantioj: rekta ligilo, arkivo de Wayback Machine, serĉa indekso (Google/Bing) kaj montrilo al Nitter-instancoj. Ĝi ne estas scraper: ĝi ne legas la enhavon de X (la retumilo blokas tion per CORS), ĝi nur konstruas ligilojn kaj kontrolas ĉu en archive.org disponeblas momentkopio (snapshot).

## Funkcioj

- Interfaco en 8 lingvoj: RO, EN, FR, IT, ES, PT, DE, HU (la lingvo de la retumilo estas aŭtomate detektata, alie RO; ĝi ŝanĝeblas per la butonoj).
- Akceptas `@name`, `name`, profilan ligilon aŭ afiŝan ligilon de x.com / twitter.com (`…/name/status/123…`); la nomo estas validigata (1–15 literoj, ciferoj aŭ `_`), kaj la nomoj de la retejaj sekcioj (`home`, `explore`, `i`, `search`, ktp.) estas rifuzataj. Por afiŝo, la rektaj ligiloj, la Wayback-demando, la serĉo en Google/Bing kaj la ligilo “Peti novan momentkopion” celas la ĝustan adreson de la afiŝo.
- Por afiŝaj ligiloj, ĝi montras la kreodaton de la afiŝo (UTC), kalkulitan loke el la ID (snowflake-ID enhavas tempomarkon; la kalkulo validas nur por ID-oj post novembro 2010). Tio helpas elekti la taŭgan Wayback-momentkopion; neniu reta peto estas farata.
- La ligilo “Ĉiuj arkivitaj kaptaĵoj” al la plena listo de kaptaĵoj en Wayback Machine (en ĉiuj statoj de la arkiva kanalo).
- Helpa linio super la kampo kun la akceptataj formatoj; la klavo `/` movas la fokuson al la kampo.
- Kanalo 1 — rektaj ligiloj al x.com kaj twitter.com.
- Kanalo 2 — demandas la API-on `archive.org/wayback/available` (x.com, poste twitter.com) kaj, se ĝi trovas momentkopion, montras ĝin en izolita (sandbox) kadro kaj proponas ligilon al Wayback Machine; alie ĝi proponas “Peti novan momentkopion”. La demando havas tempolimon de 8 sekundoj, kaj nova skanado nuligas la antaŭan.
- Kanalo 3 — serĉoj en Google kaj Bing por `site:x.com OR site:twitter.com "name"` (malfermataj nur per alklako).
- Kanalo 4 — ligilo al la listo de Nitter-instancoj (GitHub) kaj la adresa ŝablono.
- **Pruvofolio (2.0.0):** post skanado, teksta raporto kun la UTC-dato, la kanonika x.com-ligilo (normaligita el twitter.com/poŝa versio), ĝia SHA-256-ciferpremo, la Wayback-rezulto kaj ĉiu vojo (arkivoj, serĉo, Nitter). La lasta linio (`#SHA256-REPORT …`) estas la ciferpremo de la tuta folio; “Kontroli ekzistantan folion” rekalkulas ĝin. Kopiado, elŝuto .txt kaj loka historio (maks. 20, nur per “Konservi”). La ciferpremo ne estas jura pruvo kaj ne atestas aŭtentecon.

## Uzgvidilo

1. Elektu la lingvon per la butonoj supre (laŭvole).
2. Tajpu la profilan nomon aŭ algluu la ligilon kaj premu “Scan”.
3. Uzu la ligilojn en ĉiu kanalo; por la “Wayback-arkivo”, atendu la rezulton de la kontrolo.
4. Se ne ekzistas arkivo, vi povas peti novan per la proponita ligilo (ĝi malfermiĝas en web.archive.org).

## Fidindeco de la alternativoj (2.1.0)

- **Nitter:** la aplikaĵo **ne tenas liston de instancoj** kaj ne testas ilin; ĝi nur ligas al la komunuma vikio kaj diras, ke plej multaj instancoj ne funkcias. La versio 2.1.0 aldonas videblan averton, ke ni **ne asertas**, kiuj instancoj funkcias, kaj ke ĉiu instanco ricevas la serĉatan konton kaj vian IP-adreson. Traktu la Nitter-kanalon kiel nefidindan.
- **archive.today:** apud la Wayback-rezulto nun estas ligilo “Malfermi en archive.today (alternativo)” al `https://archive.ph/newest/<x.com link>`. Ĝi estas nur **ligilo, kiun vi mem malfermas**: la aplikaĵo faras neniun aŭtomatan peton al archive.today (neniu kontrolo de CAPTCHA/disponeblo) kaj ne scias ĉu momentkopio ekzistas. La URL-ŝablono `/newest/` kaj la disponebleco de la servo **estas kontrolendaj de vi**; la servon prizorgas triaj personoj, ĝi havas proprajn kondiĉojn kaj povas montri CAPTCHA.

## Privateco kaj reto

- Loka stokado: ĝi ne uzas `localStorage`, `sessionStorage`, IndexedDB nek kuketojn (cookies).
- Neniu telemetrio, neniuj kontoj, neniuj eksteraj skriptoj aŭ tiparoj. La CSP en la paĝo permesas konektojn nur al archive.org.
- Ĉe “Scan”, **la profila nomo estas sendata al archive.org**: ĝis 2 demandoj (unu por x.com, unu por twitter.com, la dua nur se la unua trovas nenion). Se momentkopio ekzistas, la kadro ŝargas paĝon el web.archive.org (plia kontakto kun archive.org; via IP-adreso estas videbla por ili). Neniu referrer estas sendata.
- Ligiloj al x.com, twitter.com, google.com, bing.com, github.com (Nitter) kaj web.archive.org (konservado) malfermiĝas nur se vi alklakas ilin.
- Ĝi petas neniujn permesojn de la retumilo.

## Limigoj kaj avertoj

- Neniu vojo estas garantiita: X povas postuli aŭtentigon iam ajn, arkivoj povas malesti aŭ esti malĝisdataj, Nitter-instancoj estas malstabilaj.
- La asertoj en la interfaco pri la stato de X/Nitter en 2026 (ekzemple “X fermis preskaŭ ĉiun alian vojon”) estas observoj de la aŭtoro. La stato de Nitter/XCancel estis kontrolita la 11.10.2026 (vidu Historio); ĝi povas ŝanĝiĝi iam ajn.
- La arkivo povas enhavi enhavon de triaj partoj; la kadro estas izolita, sed traktu ĝin kiel ajnan eksteran paĝon.
- La aplikaĵo ne estas ligita kun X Corp., Internet Archive, Google, Microsoft nek la projekto Nitter.

## Lokan funkciigo / senrete

Elŝutu `index.html` kaj malfermu ĝin en retumilo. La kreado de ligiloj funkcias sen interreto; la arkiva kontrolo kaj la eksteraj ligiloj bezonas konekton.

## Historio / Ŝanĝolisto

### 2.1.0 — 2026-10-27
- Alternativa ligilo al archive.today, eksplicita averto pri Nitter-instancoj, linioj pri stato/senrete, `CHANGELOG.md`. Antaŭe: v2.0.0.

### 1.2.6 — 2026-10-23
- La mesaĝo “nevalida profila nomo” denove estas tradukata kiam la lingvo ŝanĝiĝas; malplena sendo ne plu markas la kampon kiel nevalidan sen ajna mesaĝo.
- La lingvaj butonoj nun havas tuŝan celon de 44 × 44 px.

### 1.2.4 — 2026-10-22
- fff-kit 1.1.4: tuŝaj celoj kaj minimuma teksta grando

### 1.2.3 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 kun 600 000 iteracioj, protekto kontraŭ clickjacking.

### 1.2.2 — 2026-10-22
- Poŝtelefono: neniu teksto sub 12 px kaj tuŝaj celoj de almenaŭ 24 px (WCAG 2.5.8).

### 1.2.1 — 2026-10-22
- La titolo, la meta-priskribo kaj la priskribo de la travidebla panelo de fff-kit nun sekvas la interfacan lingvon.

### 1.1.0 — 2026-10-14
- Savkopio kaj etikedado de datumoj (fff-kit).

### 12-a de oktobro 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: la versio kaj la dato de la lasta ĝisdatigo estas montrataj en la aplikaĵo

### 11-a de oktobro 2026 (tria enskribo)
- Riparita horizontala superfluo ĉe 360 px (reprodukita per longa afiŝa ligilo: scrollWidth 483 → 360); la ligiloj kaj la Nitter-ŝablono nun disrompiĝas en plurajn liniojn.
- Afiŝa dato kalkulita el la ID, en ĉiuj 7 lingvoj.

### 11-a de oktobro 2026 (dua enskribo)
- Subteno por afiŝaj ligiloj (`/status/<number>`): Wayback-momentkopio, serĉo kaj ligiloj por la preciza adreso de la afiŝo.
- Rifuzitaj la rezervitaj retejaj nomoj (`home`, `explore`, `i`…), kiuj estis akceptataj kiel profilaj nomoj; ligilo “Ĉiuj arkivitaj kaptaĵoj”; helpa linio kaj la ŝparklavo `/` (tradukita en 7 lingvojn).
- CSP: `script-src` kun haketo anstataŭ `'unsafe-inline'`.
- Ekrankopio ĝisdatigita (la helpa linio).

### 11-a de oktobro 2026
- La karto “Nitter-speguloj” (en ĉiuj 7 lingvoj) nun montras la situacion je la 11.10.2026: ĉesigo-averto de X en aŭgusto 2026, reludo anoncita de la projekto Nitter, XCancel denove enreta, la oficiala nitter.net ankoraŭ ne funkcias.
- Axe: 0 malobservoj, neniu horizontala superfluo ĉe 360 px.

Fontoj kontrolitaj la 11.10.2026: privacyguides.org (7-a de septembro 2026, “Alternate X.com frontend Nitter announces it will continue despite the cease and desist”), cybernews.com, alternativeto.net (septembro 2026).

## Licenco

MIT — vidu la dosieron [LICENSE](LICENSE).

## Aŭtoro

Alexio — Alexandru-Ionuț Chiuță, kontakto: alexio@trom.tf

## Resumo

X without an account estas unudosiera ilaro en 8 lingvoj por rigardi publikajn profilojn de X (Twitter) sen ensaluto: rektaj ligiloj, Wayback Machine-serĉo, demandoj al serĉiloj kaj montrilo al Nitter-speguloj. Afiŝaj ligiloj (…/status/123) ankaŭ estas subtenataj. Ĝi ne estas scraper. Ĝi ne uzas retumilan stokadon nek triajn skriptojn. Ĉe “Scan”, la profila nomo estas sendata al archive.org (ĝis du serĉoj) kaj trovita momentkopio estas montrata en sandbox-kadro el web.archive.org. Licenco: MIT (vidu LICENSE).

## archive.today: kio povis kaj kio ne povis esti kontrolita (2.2.0)

La 2026-10-27 mi serĉis en la reto kaj legis la Vikipedian artikolon “Archive.today” kaj la vikian paĝon de Archive Team (mi ne povis malfermi archive.* el la evolua medio). Oni raportas tie: la servo estas prizorgata anonime; ĝi havas neniun sendan API-on kaj ofte montras CAPTCHA; la angla Vikipedio en 2026 malpermesis ligilojn al ĝi, citante DDoS-atakon per ĝia CAPTCHA-paĝo kaj pruvojn pri manipulado de arkivita enhavo. La vikio de Archive Team dokumentas `https://archive.today/timegate/<original url>` por la plej nova kopio. La formo `https://archive.ph/newest/<url>` uzata de la aplikaĵo aperas en **neniu** el la fontoj, kiujn mi legis, do ĝi restas **nekonfirmita**; ĝi ne estis ŝanĝita, ĉar ankaŭ la timegate-formo ne povis esti testita. La aplikaĵo nun montras mallongan noton apud la ligilo (8 lingvoj; fr/it/es/pt/de/hu estas aŭtomataj tradukoj), kiu atribuas ĉi tiujn faktojn al Vikipedio kaj diras, ke la aplikaĵo ne kontrolis ilin. La ligilo ankoraŭ estas nur ligilo, kiun vi mem malfermas.
