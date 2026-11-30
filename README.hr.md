# X fără cont

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · **Hrvatski** · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzija:** 2.3.3 · **Zadnje ažuriranje:** 2026-11-22

**Status:** eksperimentalni (ovisi o uslugama trećih strana koje se često mijenjaju). **Izvan mreže:** ne — provjera Waybacka obraća se archive.org kada pritisnete „Skeniraj“; izravne veze, veze za pretraživanje i zrcala samo se lokalno generiraju, a otvarate ih vi.

Jezici sučelja: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Skup alata za pregled javnih profila na X-u (ranije Twitter) bez računa, na 8 jezika, u jednoj HTML datoteci.

**Aplikacija uživo:** https://chiuta.github.io/X-fara-cont/

![Snimka zaslona](screenshot.en.png)

## Što je to

Unosite ime profila ili poveznicu; aplikacija generira četiri „kanala“ pristupa, sve bez računa i bez jamstava: izravnu poveznicu, arhivu Wayback Machine, indeks pretraživanja (Google/Bing) i pokazivač na instance Nittera. Nije scraper: ne čita sadržaj X-a (preglednik to blokira putem CORS-a), samo gradi poveznice i provjerava je li na archive.org dostupna snimka.

## Značajke

- Sučelje na 8 jezika: RO, EN, FR, IT, ES, PT, DE, HU (jezik preglednika prepoznaje se automatski, inače RO; može se promijeniti gumbima).
- Prihvaća `@ime`, `ime`, poveznicu na profil ili poveznicu na objavu na x.com / twitter.com (`…/ime/status/123…`); ime se provjerava (1–15 slova, znamenki ili `_`), a nazivi odjeljaka stranice (`home`, `explore`, `i`, `search` itd.) odbijaju se. Za objavu, izravne veze, upit prema Waybacku, pretraživanje Googleom/Bingom i poveznica „Zatraži novu snimku“ ciljaju točnu adresu objave.
- Za poveznice na objave prikazuje datum nastanka objave (UTC), lokalno izračunat iz ID-a (snowflake ID-ovi sadrže vremensku oznaku; izračun vrijedi samo za ID-ove nakon studenoga 2010.). To pomaže pri odabiru prave snimke Waybacka; ne šalje se nikakav mrežni zahtjev.
- Poveznica „Sva arhivirana hvatanja“ na puni popis hvatanja u Wayback Machineu (u svim stanjima arhivskog kanala).
- Redak pomoći iznad polja s prihvaćenim formatima; tipka `/` premješta fokus na polje.
- Kanal 1 — izravne veze na x.com i twitter.com.
- Kanal 2 — upituje API `archive.org/wayback/available` (x.com, zatim twitter.com) i, ako pronađe snimku, prikazuje je u izoliranom (sandbox) okviru i nudi poveznicu na Wayback Machine; inače nudi „Zatraži novu snimku“. Upit ima vremensko ograničenje od 8 sekundi, a novo skeniranje otkazuje prethodno.
- Kanal 3 — pretraživanja Googleom i Bingom za `site:x.com OR site:twitter.com "ime"` (otvaraju se samo klikom).
- Kanal 4 — poveznica na popis instanci Nittera (GitHub) i obrazac adrese.
- **Dokazni list (2.0.0):** nakon skeniranja tekstualno izvješće s datumom UTC, kanonskom x.com poveznicom (normaliziranom iz twitter.com/mobilne), njezinim SHA-256 otiskom, rezultatom Waybacka i svakim putem (arhive, pretraživanje, Nitter). Zadnji redak (`#SHA256-REPORT …`) sadrži otisak cijelog lista; „Provjeri postojeći list“ ponovno ga izračunava. Kopiranje, preuzimanje kao .txt i lokalna povijest (najviše 20, samo na „Spremi“). Otisak nije pravni dokaz i ne potvrđuje autentičnost.

## Korisnički priručnik

1. Odaberite jezik gumbima na vrhu (neobavezno).
2. Upišite ime profila ili zalijepite poveznicu i pritisnite „Skeniraj“.
3. Koristite poveznice u svakom kanalu; za „arhivu Wayback“ pričekajte rezultat provjere.
4. Ako arhive nema, možete zatražiti novu putem ponuđene poveznice (otvara se na web.archive.org).

## Pouzdanost alternativa (2.1.0)

- **Nitter:** aplikacija **ne vodi popis instanci** i ne testira ih; samo upućuje na wiki zajednice i navodi da većina instanci ne radi. Verzija 2.1.0 dodaje vidljivo upozorenje da **ne** tvrdimo koje instance rade i da svaka instanca dobiva račun koji tražite i vašu IP adresu. Nitter kanal smatrajte nepouzdanim.
- **archive.today:** pokraj rezultata Waybacka sada je poveznica „Otvori u archive.today (alternativa)“ na `https://archive.ph/newest/<x.com poveznica>`. To je samo **poveznica koju sami otvarate**: aplikacija ne šalje automatske zahtjeve na archive.today (nema provjere CAPTCHA-e/dostupnosti) i ne zna postoji li snimka. Obrazac URL-a `/newest/` i dostupnost usluge **morate provjeriti vi**; uslugu vode treće strane, ima vlastite uvjete i može prikazati CAPTCHA-u.

## Privatnost i mreža

- Lokalna pohrana: ne koristi `localStorage`, `sessionStorage`, IndexedDB ni kolačiće.
- Bez telemetrije, bez računa, bez vanjskih skripti ili fontova. CSP na stranici dopušta veze samo prema archive.org.
- Na „Skeniraj“ **ime profila šalje se na archive.org**: najviše 2 upita (jedan za x.com, jedan za twitter.com, drugi samo ako prvi ništa ne nađe). Ako snimka postoji, okvir učitava stranicu s web.archive.org (još jedan kontakt s archive.org; vaša IP adresa njima je vidljiva). Referrer se ne šalje.
- Veze na x.com, twitter.com, google.com, bing.com, github.com (Nitter) i web.archive.org (spremanje) otvaraju se samo ako kliknete.
- Ne traži nikakva dopuštenja preglednika.

## Ograničenja i upozorenja

- Nijedan put nije zajamčen: X u bilo kojem trenutku može zahtijevati prijavu, arhive mogu nedostajati ili biti zastarjele, instance Nittera su nestabilne.
- Izjave u sučelju o stanju X-a/Nittera u 2026. (na primjer „X je zatvorio gotovo svaki drugi put“) autorova su zapažanja. Stanje Nittera/XCancela provjereno je 11.10.2026 (vidi Povijest); može se promijeniti u bilo kojem trenutku.
- Arhiva može sadržavati sadržaj trećih strana; okvir je izoliran, ali tretirajte ga kao bilo koju vanjsku stranicu.
- Aplikacija nije povezana s X Corp., Internet Archive, Googleom, Microsoftom ni projektom Nitter.

## Lokalno pokretanje / izvan mreže

Preuzmite `index.html` i otvorite ga u pregledniku. Generiranje poveznica radi bez interneta; provjera arhive i vanjske veze trebaju vezu.

## Povijest / Popis promjena

### 2.1.0 — 2026-10-27
- alternativna poveznica archive.today, izričito upozorenje o instancama Nittera, retci statusa/izvan mreže, `CHANGELOG.md`. Prije: v2.0.0.

### 1.2.6 — 2026-10-23
- Poruka „nevažeće ime profila“ sada se ponovno prevodi pri promjeni jezika; prazno slanje više ne označava polje kao nevažeće bez ikakve poruke.
- Gumbi za jezik sada imaju dodirnu površinu od 44 × 44 px.

### 1.2.4 — 2026-10-22
- fff-kit 1.1.4: dodirne površine i minimalna veličina teksta

### 1.2.3 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 sa 600 000 iteracija, zaštita od clickjackinga.

### 1.2.2 — 2026-10-22
- Mobilni: bez teksta manjeg od 12 px i dodirne površine od najmanje 24 px (WCAG 2.5.8).

### 1.2.1 — 2026-10-22
- Naslov, meta opis i opis ploče transparentnosti fff-kita sada prate jezik sučelja.

### 1.1.0 — 2026-10-14
- Sigurnosna kopija i označavanje podataka (fff-kit).

### 12. listopada 2026. (v1.0.0)
- 1.0.0 — 2026-10-12: verzija i datum zadnjeg ažuriranja prikazuju se u aplikaciji

### 11. listopada 2026. (treći unos)
- Ispravljeno horizontalno preljevanje na 360 px (reproducirano s dugom poveznicom na objavu: scrollWidth 483 → 360); poveznice i obrazac Nittera sada se lome u više redaka.
- Datum objave računa se iz ID-a, na svih 7 jezika.

### 11. listopada 2026. (drugi unos)
- Podrška za poveznice na objave (`/status/<broj>`): snimka Waybacka, pretraživanje i veze za točnu adresu objave.
- Odbijeni su rezervirani nazivi stranice (`home`, `explore`, `i`…) koji su se prihvaćali kao imena profila; poveznica „Sva arhivirana hvatanja“; redak pomoći i prečac `/` (prevedeno na 7 jezika).
- CSP: `script-src` s hashem umjesto `'unsafe-inline'`.
- Snimka zaslona ažurirana (redak pomoći).

### 11. listopada 2026.
- Kartica „Nitter zrcala“ (na svih 7 jezika) sada prikazuje stanje na dan 11.10.2026: obavijest X-a o prestanku (cease-and-desist) u kolovozu 2026., nastavak rada koji je najavio projekt Nitter, XCancel ponovno na mreži, službeni nitter.net i dalje ne radi.
- Axe: 0 povreda, bez horizontalnog preljevanja na 360 px.

Izvori provjereni 11.10.2026: privacyguides.org (7. ruj. 2026., „Alternate X.com frontend Nitter announces it will continue despite the cease and desist“), cybernews.com, alternativeto.net (ruj. 2026.).

## Licencija

MIT — vidi datoteku [LICENSE](LICENSE).

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Sažetak

X bez računa skup je alata u jednoj datoteci, na 8 jezika, za pregled javnih profila na X-u (Twitter) bez prijave: izravne veze, pretraživanje u Wayback Machineu, upiti tražilicama i pokazivač na Nitter zrcala. Podržane su i poveznice na objave (…/status/123). Nije scraper. Ne koristi pohranu preglednika ni skripte trećih strana. Na „Skeniraj“ ime profila šalje se na archive.org (najviše dva upita), a pronađena snimka prikazuje se u izoliranom okviru s web.archive.org. Licencija: MIT (vidi LICENSE).

## archive.today: što se moglo i što se nije moglo provjeriti (2.2.0)

Dana 2026-10-27 pretražio sam web i pročitao članak Wikipedije „Archive.today“ i stranicu wikija Archive Team (nisam mogao otvoriti archive.* iz razvojnog okruženja). Tamo se navodi: uslugu vodi anonimna osoba; nema API za slanje i često prikazuje CAPTCHA-u; engleska Wikipedija 2026. zabranila je poveznice na nju, pozivajući se na DDoS napad preko njezine CAPTCHA stranice i dokaze o izmjeni arhiviranog sadržaja. Wiki Archive Team dokumentira `https://archive.today/timegate/<original url>` za najnoviju kopiju. Oblik `https://archive.ph/newest/<url>` koji aplikacija koristi pojavljuje se u **nijednom** od pročitanih izvora, pa ostaje **nepotvrđen**; nije mijenjan jer ni oblik timegate nije bilo moguće testirati. Aplikacija sada pokraj poveznice prikazuje kratku napomenu (na 8 jezika; fr/it/es/pt/de/hu automatski su prijevodi) koja te činjenice pripisuje Wikipediji i kaže da ih aplikacija nije provjerila. Poveznica je i dalje samo poveznica koju sami otvarate.
