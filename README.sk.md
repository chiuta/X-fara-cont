# X fără cont

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · **Slovenčina** · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzia:** 2.3.3 · **Posledná aktualizácia:** 2026-11-22

**Stav:** experimentálny (závisí od služieb tretích strán, ktoré sa často menia). **Offline:** nie — kontrola Wayback volá archive.org, keď stlačíte „Skenovať“; priame odkazy, odkazy na vyhľadávanie a zrkadlá sa iba lokálne generujú a otvárate ich vy.

Jazyky rozhrania: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Súprava nástrojov na prezeranie verejných profilov na X (predtým Twitter) bez účtu, v 8 jazykoch, v jedinom súbore HTML.

**Živá aplikácia:** https://chiuta.github.io/X-fara-cont/

![Snímka obrazovky](screenshot.en.png)

## Čo to je

Zadáte názov profilu alebo odkaz; aplikácia vygeneruje štyri „kanály“ prístupu, všetky bez účtu a bez záruk: priamy odkaz, archív Wayback Machine, vyhľadávací index (Google/Bing) a odkaz na inštancie Nitter. Nie je to scraper: nečíta obsah X (prehliadač to blokuje cez CORS), iba vytvára odkazy a overuje, či je na archive.org dostupná snímka.

## Funkcie

- Rozhranie v 8 jazykoch: RO, EN, FR, IT, ES, PT, DE, HU (jazyk prehliadača sa zistí automaticky, inak RO; možno ho zmeniť tlačidlami).
- Akceptuje `@meno`, `meno`, odkaz na profil alebo odkaz na príspevok na x.com / twitter.com (`…/meno/status/123…`); meno sa overuje (1–15 písmen, číslic alebo `_`) a názvy sekcií stránky (`home`, `explore`, `i`, `search` atď.) sa odmietajú. Pri príspevku smerujú priame odkazy, dopyt na Wayback, vyhľadávanie Google/Bing aj odkaz „Požiadať o novú snímku“ na presnú adresu príspevku.
- Pri odkazoch na príspevky zobrazí dátum vytvorenia príspevku (UTC) vypočítaný lokálne z ID (ID typu snowflake obsahujú časovú značku; výpočet platí len pre ID z obdobia po novembri 2010). Pomáha to pri výbere správnej snímky Wayback; neuskutoční sa žiadna sieťová požiadavka.
- Odkaz „Všetky archivované zachytenia“ na úplný zoznam zachytení vo Wayback Machine (vo všetkých stavoch archívneho kanála).
- Riadok pomocníka nad poľom s akceptovanými formátmi; kláves `/` presunie fokus na pole.
- Kanál 1 — priame odkazy na x.com a twitter.com.
- Kanál 2 — dotazuje API `archive.org/wayback/available` (x.com, potom twitter.com) a ak nájde snímku, zobrazí ju v izolovanom (sandbox) ráme a ponúkne odkaz na Wayback Machine; inak ponúkne „Požiadať o novú snímku“. Dopyt má časový limit 8 sekúnd a nové skenovanie zruší predchádzajúce.
- Kanál 3 — vyhľadávanie v Google a Bing pre `site:x.com OR site:twitter.com "meno"` (otvára sa len po kliknutí).
- Kanál 4 — odkaz na zoznam inštancií Nitter (GitHub) a vzor adresy.
- **Dôkazný list (2.0.0):** po skenovaní textová správa s dátumom UTC, kanonickým odkazom x.com (normalizovaným z twitter.com/mobilného), jeho odtlačkom SHA-256, výsledkom Wayback a každou cestou (archívy, vyhľadávanie, Nitter). Posledný riadok (`#SHA256-REPORT …`) obsahuje odtlačok celého listu; „Overiť existujúci list“ ho prepočíta. Kopírovanie, stiahnutie vo formáte .txt a lokálna história (max. 20, len po „Uložiť“). Odtlačok nie je právnym dôkazom a nepotvrdzuje pravosť.

## Používateľská príručka

1. Vyberte jazyk tlačidlami v hornej časti (voliteľné).
2. Napíšte názov profilu alebo vložte odkaz a stlačte „Skenovať“.
3. Použite odkazy v každom kanáli; pri „archíve Wayback“ počkajte na výsledok kontroly.
4. Ak archív neexistuje, môžete požiadať o nový cez poskytnutý odkaz (otvára sa na web.archive.org).

## Spoľahlivosť alternatív (2.1.0)

- **Nitter:** aplikácia **nevedie zoznam inštancií** a netestuje ich; iba odkazuje na wiki komunity a uvádza, že väčšina inštancií nefunguje. Verzia 2.1.0 pridáva viditeľné upozornenie, že **netvrdíme**, ktoré inštancie fungujú, a že každá inštancia dostane účet, ktorý vyhľadávate, aj vašu IP adresu. Kanál Nitter považujte za nespoľahlivý.
- **archive.today:** vedľa výsledku Wayback je teraz odkaz „Otvoriť v archive.today (alternatíva)“ na `https://archive.ph/newest/<odkaz x.com>`. Je to iba **odkaz, ktorý otvárate sami**: aplikácia neposiela žiadne automatické požiadavky na archive.today (žiadna kontrola CAPTCHA/dostupnosti) a nevie, či snímka existuje. Vzor URL `/newest/` a dostupnosť služby **musíte overiť vy**; službu prevádzkujú tretie strany, má vlastné podmienky a môže zobraziť CAPTCHA.

## Súkromie a sieť

- Lokálne úložisko: nepoužíva `localStorage`, `sessionStorage`, IndexedDB ani cookies.
- Žiadna telemetria, žiadne účty, žiadne externé skripty ani písma. CSP na stránke povoľuje pripojenia iba na archive.org.
- Pri „Skenovať“ sa **názov profilu odosiela na archive.org**: najviac 2 dopyty (jeden pre x.com, jeden pre twitter.com, druhý len ak prvý nič nenájde). Ak snímka existuje, rám načíta stránku z web.archive.org (ďalší kontakt s archive.org; vaša IP adresa je pre nich viditeľná). Referrer sa neodosiela.
- Odkazy na x.com, twitter.com, google.com, bing.com, github.com (Nitter) a web.archive.org (ukladanie) sa otvoria, len ak na ne kliknete.
- Nevyžaduje žiadne povolenia prehliadača.

## Obmedzenia a upozornenia

- Žiadna cesta nie je zaručená: X môže kedykoľvek vyžadovať autentifikáciu, archívy môžu chýbať alebo byť zastarané, inštancie Nitter sú nestabilné.
- Vyhlásenia v rozhraní o stave X/Nitter v roku 2026 (napríklad „X uzavrel takmer každú inú cestu“) sú pozorovaniami autora. Stav Nitter/XCancel bol overený 11.10.2026 (pozri História); môže sa kedykoľvek zmeniť.
- Archív môže obsahovať obsah tretích strán; rám je izolovaný, ale zaobchádzajte s ním ako s akoukoľvek externou stránkou.
- Aplikácia nie je spojená so spoločnosťami X Corp., Internet Archive, Google, Microsoft ani s projektom Nitter.

## Lokálne spustenie / offline

Stiahnite `index.html` a otvorte ho v prehliadači. Generovanie odkazov funguje bez internetu; kontrola archívu a externé odkazy vyžadujú pripojenie.

## História / Zoznam zmien

### 2.1.0 — 2026-10-27
- alternatívny odkaz archive.today, výslovné upozornenie na inštancie Nitter, riadky stavu/offline, `CHANGELOG.md`. Predtým: v2.0.0.

### 1.2.6 — 2026-10-23
- Správa „neplatný názov profilu“ sa teraz pri prepnutí jazyka opäť prekladá; prázdne odoslanie už neoznačí pole ako neplatné bez akejkoľvek správy.
- Tlačidlá jazyka majú teraz dotykovú plochu 44 × 44 px.

### 1.2.4 — 2026-10-22
- fff-kit 1.1.4: dotykové plochy a minimálna veľkosť textu

### 1.2.3 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 so 600 000 iteráciami, ochrana proti clickjackingu.

### 1.2.2 — 2026-10-22
- Mobil: žiadny text pod 12 px a dotykové plochy aspoň 24 px (WCAG 2.5.8).

### 1.2.1 — 2026-10-22
- Titulok, meta popis a popis panela transparentnosti fff-kit teraz sledujú jazyk rozhrania.

### 1.1.0 — 2026-10-14
- Záloha a označovanie údajov (fff-kit).

### 12. október 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: verzia a dátum poslednej aktualizácie sa zobrazujú v aplikácii

### 11. október 2026 (tretí záznam)
- Opravené horizontálne pretekanie pri 360 px (reprodukované s dlhým odkazom na príspevok: scrollWidth 483 → 360); odkazy a vzor Nitter sa teraz zalamujú do viacerých riadkov.
- Dátum príspevku sa počíta z ID, vo všetkých 7 jazykoch.

### 11. október 2026 (druhý záznam)
- Podpora odkazov na príspevky (`/status/<číslo>`): snímka Wayback, vyhľadávanie a odkazy na presnú adresu príspevku.
- Odmietnuté vyhradené názvy stránky (`home`, `explore`, `i`…), ktoré sa prijímali ako názvy profilov; odkaz „Všetky archivované zachytenia“; riadok pomocníka a skratka `/` (preložené do 7 jazykov).
- CSP: `script-src` s hashom namiesto `'unsafe-inline'`.
- Snímka obrazovky aktualizovaná (riadok pomocníka).

### 11. október 2026
- Karta „Zrkadlá Nitter“ (vo všetkých 7 jazykoch) teraz ukazuje situáciu k 11.10.2026: výzva X na zastavenie činnosti (cease-and-desist) v auguste 2026, obnovenie činnosti oznámené projektom Nitter, XCancel opäť online, oficiálny nitter.net stále nefunguje.
- Axe: 0 porušení, bez horizontálneho pretekania pri 360 px.

Zdroje overené 11.10.2026: privacyguides.org (7. sept. 2026, „Alternate X.com frontend Nitter announces it will continue despite the cease and desist“), cybernews.com, alternativeto.net (sept. 2026).

## Licencia

MIT — pozri súbor [LICENSE](LICENSE).

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Zhrnutie

X bez účtu je súprava nástrojov v jedinom súbore, v 8 jazykoch, na prezeranie verejných profilov na X (Twitter) bez prihlásenia: priame odkazy, vyhľadávanie vo Wayback Machine, dopyty do vyhľadávačov a odkaz na zrkadlá Nitter. Podporované sú aj odkazy na príspevky (…/status/123). Nie je to scraper. Nepoužíva úložisko prehliadača ani skripty tretích strán. Pri „Skenovať“ sa názov profilu odosiela na archive.org (najviac dva dopyty) a nájdená snímka sa zobrazí v izolovanom ráme z web.archive.org. Licencia: MIT (pozri LICENSE).

## archive.today: čo sa dalo a nedalo overiť (2.2.0)

Dňa 2026-10-27 som prehľadal web a prečítal článok Wikipédie „Archive.today“ a stránku wiki Archive Team (archive.* som z vývojového prostredia nedokázal otvoriť). Uvádza sa tam: službu prevádzkuje anonymný prevádzkovateľ; nemá API na odosielanie a často zobrazuje CAPTCHA; anglická Wikipédia v roku 2026 zakázala odkazy naň, pričom sa odvolala na DDoS útok cez jeho stránku CAPTCHA a dôkazy o manipulácii s archivovaným obsahom. Wiki Archive Team dokumentuje `https://archive.today/timegate/<original url>` pre najnovšiu kópiu. Tvar `https://archive.ph/newest/<url>`, ktorý aplikácia používa, sa **v žiadnom** z prečítaných zdrojov nenachádza, preto zostáva **nepotvrdený**; nezmenil sa, lebo ani tvar timegate sa nedal otestovať. Aplikácia teraz vedľa odkazu zobrazuje krátku poznámku (v 8 jazykoch; fr/it/es/pt/de/hu sú automatické preklady), ktorá tieto fakty pripisuje Wikipédii a hovorí, že ich aplikácia neoverila. Odkaz je stále iba odkaz, ktorý otvárate sami.
