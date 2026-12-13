# X fără cont

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verze:** 2.3.3 · **Naposledy aktualizováno:** 2026-11-22

**Stav:** experimentální (závisí na službách třetích stran, které se často mění). **Offline:** ne — kontrola ve Wayback se při stisknutí „Scan“ obrací na archive.org; přímé odkazy, odkazy na vyhledávání a na zrcadla se vytvářejí pouze lokálně a otevíráte je sami.

Jazyky rozhraní: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Sada nástrojů pro prohlížení veřejných profilů na X (dříve Twitter) bez účtu, v 8 jazycích, v jediném souboru HTML.

**Živá aplikace:** https://chiuta.github.io/X-fara-cont/

![Snímek obrazovky](screenshot.en.png)

## Co to je

Zadáte jméno profilu nebo odkaz; aplikace vytvoří čtyři „kanály“ přístupu, všechny bez účtu a bez záruk: přímý odkaz, archiv Wayback Machine, vyhledávací index (Google/Bing) a odkaz na instance Nitteru. Není to scraper: nečte obsah X (prohlížeč to blokuje prostřednictvím CORS), pouze sestavuje odkazy a kontroluje, zda je na archive.org k dispozici snímek.

## Funkce

- Rozhraní v 8 jazycích: RO, EN, FR, IT, ES, PT, DE, HU (jazyk prohlížeče se zjišťuje automaticky, jinak RO; lze jej změnit tlačítky).
- Přijímá `@name`, `name`, odkaz na profil nebo odkaz na příspěvek na x.com / twitter.com (`…/name/status/123…`); jméno se ověřuje (1–15 písmen, číslic nebo `_`) a názvy sekcí webu (`home`, `explore`, `i`, `search` atd.) se odmítají. U příspěvku míří přímé odkazy, dotaz do Wayback, vyhledávání Google/Bing i odkaz „Požádat o nový snímek“ na přesnou adresu příspěvku.
- U odkazů na příspěvky zobrazuje datum vytvoření příspěvku (UTC), vypočtené lokálně z ID (ID typu snowflake obsahují časové razítko; výpočet platí jen pro ID z doby po listopadu 2010). To pomáhá při výběru správného snímku ve Wayback; neprobíhá žádný síťový požadavek.
- Odkaz „Všechny archivované snímky“ na úplný seznam snímků ve Wayback Machine (ve všech stavech archivního kanálu).
- Řádek nápovědy nad polem s přijímanými formáty; klávesa `/` přesune fokus do pole.
- Kanál 1 — přímé odkazy na x.com a twitter.com.
- Kanál 2 — dotazuje API `archive.org/wayback/available` (x.com, poté twitter.com) a pokud najde snímek, zobrazí jej v izolovaném (sandboxovaném) rámci a nabídne odkaz na Wayback Machine; jinak nabídne „Požádat o nový snímek“. Dotaz má časový limit 8 sekund a nové skenování předchozí zruší.
- Kanál 3 — vyhledávání Google a Bing pro `site:x.com OR site:twitter.com "name"` (otevírá se pouze po kliknutí).
- Kanál 4 — odkaz na seznam instancí Nitteru (GitHub) a vzor adresy.
- **Důkazní list (2.0.0):** po skenování textová zpráva s datem UTC, kanonickým odkazem x.com (normalizovaným z twitter.com/mobilní verze), jeho otiskem SHA-256, výsledkem Wayback a každou cestou (archivy, vyhledávání, Nitter). Poslední řádek (`#SHA256-REPORT …`) obsahuje otisk celého listu; „Ověřit existující list“ jej přepočítá. Kopírování, stažení .txt a lokální historie (max. 20, pouze po „Uložit“). Otisk není právním důkazem a nepotvrzuje pravost.

## Návod k použití

1. Vyberte jazyk tlačítky nahoře (nepovinné).
2. Napište jméno profilu nebo vložte odkaz a stiskněte „Scan“.
3. Použijte odkazy v jednotlivých kanálech; u „archivu Wayback“ počkejte na výsledek kontroly.
4. Pokud archiv neexistuje, můžete požádat o nový prostřednictvím poskytnutého odkazu (otevře se na web.archive.org).

## Spolehlivost alternativ (2.1.0)

- **Nitter:** aplikace **nevede žádný seznam instancí** a netestuje je; pouze odkazuje na komunitní wiki a uvádí, že většina instancí je mimo provoz. Verze 2.1.0 přidává viditelné upozornění, že **netvrdíme**, které instance fungují, a že každá instance obdrží vyhledávaný účet i vaši IP adresu. Kanál Nitter považujte za nespolehlivý.
- **archive.today:** vedle výsledku Wayback je nyní odkaz „Otevřít v archive.today (alternativa)“ na `https://archive.ph/newest/<x.com link>`. Je to pouze **odkaz, který otevíráte sami**: aplikace neposílá archive.today žádný automatický požadavek (žádná kontrola CAPTCHA/dostupnosti) a neví, zda snímek existuje. Vzor URL `/newest/` a dostupnost služby **musíte ověřit sami**; službu provozují třetí strany, má vlastní podmínky a může zobrazit CAPTCHA.

## Soukromí a síť

- Lokální úložiště: nepoužívá `localStorage`, `sessionStorage`, IndexedDB ani cookies.
- Žádná telemetrie, žádné účty, žádné externí skripty ani písma. CSP na stránce povoluje pouze připojení k archive.org.
- Při „Scan“ se **jméno profilu odesílá na archive.org**: nejvýše 2 dotazy (jeden pro x.com, jeden pro twitter.com, druhý pouze pokud první nic nenajde). Pokud snímek existuje, rámec načte stránku z web.archive.org (další kontakt s archive.org; vaše IP adresa je pro ně viditelná). Neodesílá se žádný referrer.
- Odkazy na x.com, twitter.com, google.com, bing.com, github.com (Nitter) a web.archive.org (ukládání) se otevřou pouze po kliknutí.
- Nežádá o žádná oprávnění prohlížeče.

## Omezení a upozornění

- Žádná cesta není zaručena: X může kdykoli vyžadovat přihlášení, archivy mohou chybět nebo být zastaralé, instance Nitteru jsou nestabilní.
- Tvrzení v rozhraní o stavu X/Nitteru v roce 2026 (například „X uzavřel téměř každou jinou cestu“) jsou pozorování autora. Stav Nitteru/XCancel byl zkontrolován 11. 10. 2026 (viz Historie); může se kdykoli změnit.
- Archiv může obsahovat obsah třetích stran; rámec je izolovaný, ale zacházejte s ním jako s jakoukoli externí stránkou.
- Aplikace nemá žádnou spojitost se společnostmi X Corp., Internet Archive, Google, Microsoft ani s projektem Nitter.

## Spuštění lokálně / offline

Stáhněte `index.html` a otevřete jej v prohlížeči. Vytváření odkazů funguje bez internetu; kontrola archivu a externí odkazy vyžadují připojení.

## Historie / Seznam změn

### 2.1.0 — 2026-10-27
- Alternativní odkaz na archive.today, výslovné upozornění na instance Nitteru, řádky stavu/offline, `CHANGELOG.md`. Dříve: v2.0.0.

### 1.2.6 — 2026-10-23
- Zpráva „neplatné jméno profilu“ se při přepnutí jazyka opět překládá; prázdné odeslání již neoznačí pole jako neplatné bez jakékoli zprávy.
- Tlačítka jazyka mají nyní dotykovou plochu 44 × 44 px.

### 1.2.4 — 2026-10-22
- fff-kit 1.1.4: dotykové plochy a minimální velikost textu

### 1.2.3 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 s 600 000 iteracemi, ochrana proti clickjackingu.

### 1.2.2 — 2026-10-22
- Mobil: žádný text pod 12 px a dotykové plochy alespoň 24 px (WCAG 2.5.8).

### 1.2.1 — 2026-10-22
- Titulek, meta popis a popis panelu transparentnosti fff-kit nyní odpovídají jazyku rozhraní.

### 1.1.0 — 2026-10-14
- Záloha a označování dat (fff-kit).

### 12. října 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: v aplikaci se zobrazuje verze a datum poslední aktualizace

### 11. října 2026 (třetí záznam)
- Opraveno vodorovné přetékání při 360 px (reprodukováno s dlouhým odkazem na příspěvek: scrollWidth 483 → 360); odkazy a vzor Nitteru se nyní zalamují na více řádků.
- Datum příspěvku vypočtené z ID, ve všech 7 jazycích.

### 11. října 2026 (druhý záznam)
- Podpora odkazů na příspěvky (`/status/<number>`): snímek Wayback, vyhledávání a odkazy na přesnou adresu příspěvku.
- Odmítnuty vyhrazené názvy webu (`home`, `explore`, `i`…), které se přijímaly jako jména profilů; odkaz „Všechny archivované snímky“; řádek nápovědy a zkratka `/` (přeloženo do 7 jazyků).
- CSP: `script-src` s hashem místo `'unsafe-inline'`.
- Snímek obrazovky aktualizován (řádek nápovědy).

### 11. října 2026
- Karta „Zrcadla Nitteru“ (ve všech 7 jazycích) nyní ukazuje situaci k 11. 10. 2026: výzva společnosti X k zanechání činnosti v srpnu 2026, projektem Nitter oznámené pokračování, XCancel opět online, oficiální nitter.net stále nefunguje.
- Axe: 0 porušení, žádné vodorovné přetékání při 360 px.

Zdroje zkontrolované 11. 10. 2026: privacyguides.org (7. září 2026, „Alternate X.com frontend Nitter announces it will continue despite the cease and desist“), cybernews.com, alternativeto.net (září 2026).

## Licence

MIT — viz soubor [LICENSE](LICENSE).

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Shrnutí

X without an account je jednosouborová sada nástrojů v 8 jazycích pro prohlížení veřejných profilů na X (Twitter) bez přihlášení: přímé odkazy, vyhledání ve Wayback Machine, dotazy do vyhledávačů a odkaz na zrcadla Nitteru. Podporovány jsou i odkazy na příspěvky (…/status/123). Není to scraper. Nepoužívá úložiště prohlížeče ani skripty třetích stran. Při „Scan“ se jméno profilu odesílá na archive.org (nejvýše dvě vyhledání) a nalezený snímek se zobrazí v sandboxovaném rámci z web.archive.org. Licence: MIT (viz LICENSE).

## archive.today: co se dalo a nedalo ověřit (2.2.0)

Dne 2026-10-27 jsem prohledal web a přečetl článek na Wikipedii „Archive.today“ a stránku wiki Archive Teamu (z vývojového prostředí jsem nemohl otevřít archive.*). Uvádí se tam: službu provozují anonymně; nemá API pro odesílání a často zobrazuje CAPTCHA; anglická Wikipedie v roce 2026 zakázala odkazy na ni s odkazem na útok DDoS přes její stránku CAPTCHA a důkazy o manipulaci s archivovaným obsahem. Wiki Archive Teamu dokumentuje `https://archive.today/timegate/<original url>` pro poslední kopii. Tvar `https://archive.ph/newest/<url>` používaný aplikací se v **žádném** ze zdrojů, které jsem četl, nevyskytuje, takže zůstává **nepotvrzený**; nezměnil jsem jej, protože ani tvar timegate nebylo možné otestovat. Aplikace nyní vedle odkazu zobrazuje krátkou poznámku (8 jazyků; fr/it/es/pt/de/hu jsou automatické překlady), která tato fakta přisuzuje Wikipedii a uvádí, že je aplikace neověřila. Odkaz je stále pouze odkazem, který otevíráte sami.
