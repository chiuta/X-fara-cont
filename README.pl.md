# X fără cont

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Wersja:** 2.3.3 · **Ostatnia aktualizacja:** 2026-11-22

**Stan:** eksperymentalny (zależy od usług zewnętrznych, które często się zmieniają). **Offline:** nie — sprawdzenie w Wayback odwołuje się do archive.org po naciśnięciu „Scan”; linki bezpośrednie, wyszukiwania i lustra są generowane wyłącznie lokalnie i to Ty je otwierasz.

Języki interfejsu: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Zestaw narzędzi do przeglądania publicznych profili na X (dawniej Twitter) bez konta, w 8 językach, w jednym pliku HTML.

**Działająca aplikacja:** https://chiuta.github.io/X-fara-cont/

![Zrzut ekranu](screenshot.en.png)

## Czym to jest

Wpisujesz nazwę profilu lub link; aplikacja generuje cztery „kanały” dostępu, wszystkie bez konta i bez gwarancji: link bezpośredni, archiwum Wayback Machine, indeks wyszukiwarki (Google/Bing) oraz wskazanie instancji Nittera. To nie jest scraper: nie odczytuje treści X (przeglądarka blokuje to przez CORS), a jedynie buduje linki i sprawdza, czy w archive.org jest dostępna migawka.

## Funkcje

- Interfejs w 8 językach: RO, EN, FR, IT, ES, PT, DE, HU (język przeglądarki jest wykrywany automatycznie, w przeciwnym razie RO; można go zmienić przyciskami).
- Przyjmuje `@name`, `name`, link do profilu lub link do wpisu na x.com / twitter.com (`…/name/status/123…`); nazwa jest walidowana (1–15 liter, cyfr lub `_`), a nazwy sekcji serwisu (`home`, `explore`, `i`, `search` itd.) są odrzucane. W przypadku wpisu linki bezpośrednie, zapytanie do Wayback, wyszukiwanie Google/Bing i link „Poproś o nową migawkę” wskazują dokładny adres wpisu.
- Dla linków do wpisów wyświetla datę utworzenia wpisu (UTC), obliczoną lokalnie na podstawie ID (identyfikatory typu snowflake zawierają znacznik czasu; obliczenie dotyczy tylko ID z okresu po listopadzie 2010). Pomaga to w wyborze właściwej migawki z Wayback; nie jest wykonywane żadne żądanie sieciowe.
- Link „Wszystkie zarchiwizowane zapisy” do pełnej listy zapisów w Wayback Machine (we wszystkich stanach kanału archiwum).
- Wiersz pomocy nad polem z akceptowanymi formatami; klawisz `/` przenosi fokus do pola.
- Kanał 1 — linki bezpośrednie do x.com i twitter.com.
- Kanał 2 — odpytuje API `archive.org/wayback/available` (x.com, następnie twitter.com) i jeśli znajdzie migawkę, wyświetla ją w izolowanej ramce (sandbox) oraz oferuje link do Wayback Machine; w przeciwnym razie oferuje „Poproś o nową migawkę”. Zapytanie ma limit czasu 8 sekund, a nowe skanowanie anuluje poprzednie.
- Kanał 3 — wyszukiwania Google i Bing dla `site:x.com OR site:twitter.com "name"` (otwierane tylko po kliknięciu).
- Kanał 4 — link do listy instancji Nittera (GitHub) i wzorzec adresu.
- **Arkusz dowodowy (2.0.0):** po skanowaniu raport tekstowy z datą UTC, kanonicznym linkiem x.com (znormalizowanym z twitter.com/wersji mobilnej), jego odciskiem SHA-256, wynikiem Wayback i każdą ścieżką (archiwa, wyszukiwanie, Nitter). Ostatni wiersz (`#SHA256-REPORT …`) zawiera odcisk całego arkusza; „Zweryfikuj istniejący arkusz” przelicza go ponownie. Kopiowanie, pobieranie .txt i lokalna historia (maks. 20, tylko po „Zapisz”). Odcisk nie jest dowodem prawnym i nie poświadcza autentyczności.

## Instrukcja użytkownika

1. Wybierz język przyciskami u góry (opcjonalnie).
2. Wpisz nazwę profilu lub wklej link i naciśnij „Scan”.
3. Użyj linków w każdym kanale; w przypadku „archiwum Wayback” poczekaj na wynik sprawdzenia.
4. Jeśli nie ma archiwum, możesz poprosić o nowe za pomocą podanego linku (otwiera się na web.archive.org).

## Niezawodność alternatyw (2.1.0)

- **Nitter:** aplikacja **nie prowadzi żadnej listy instancji** i ich nie testuje; odsyła jedynie do wiki społeczności i informuje, że większość instancji nie działa. Wersja 2.1.0 dodaje widoczne ostrzeżenie, że **nie twierdzimy**, które instancje działają, oraz że każda instancja otrzymuje wyszukiwane konto i Twój adres IP. Traktuj kanał Nitter jako zawodny.
- **archive.today:** obok wyniku Wayback znajduje się teraz link „Otwórz w archive.today (alternatywa)” do `https://archive.ph/newest/<x.com link>`. To tylko **link, który otwierasz samodzielnie**: aplikacja nie wysyła do archive.today żadnego automatycznego żądania (bez sprawdzania CAPTCHA/dostępności) i nie wie, czy migawka istnieje. Wzorzec URL `/newest/` i dostępność usługi **musisz sprawdzić samodzielnie**; usługa jest prowadzona przez osoby trzecie, ma własne warunki i może wyświetlić CAPTCHA.

## Prywatność i sieć

- Pamięć lokalna: nie używa `localStorage`, `sessionStorage`, IndexedDB ani plików cookie.
- Brak telemetrii, brak kont, brak zewnętrznych skryptów i czcionek. CSP na stronie zezwala wyłącznie na połączenia z archive.org.
- Przy „Scan” **nazwa profilu jest wysyłana do archive.org**: do 2 zapytań (jedno dla x.com, jedno dla twitter.com, drugie tylko jeśli pierwsze nic nie znajdzie). Jeśli migawka istnieje, ramka ładuje stronę z web.archive.org (kolejny kontakt z archive.org; Twój adres IP jest dla nich widoczny). Nie jest wysyłany referrer.
- Linki do x.com, twitter.com, google.com, bing.com, github.com (Nitter) i web.archive.org (zapisywanie) otwierają się tylko po kliknięciu.
- Nie żąda żadnych uprawnień przeglądarki.

## Ograniczenia i ostrzeżenia

- Żadna ścieżka nie jest gwarantowana: X może w dowolnej chwili wymagać uwierzytelnienia, archiwa mogą być niedostępne lub nieaktualne, instancje Nittera są niestabilne.
- Stwierdzenia w interfejsie o stanie X/Nittera w 2026 r. (na przykład „X zamknął prawie każdą inną ścieżkę”) są obserwacjami autora. Stan Nittera/XCancel sprawdzono 11.10.2026 (zob. Historia); może się on zmienić w dowolnej chwili.
- Archiwum może zawierać treści osób trzecich; ramka jest izolowana, ale traktuj ją jak każdą stronę zewnętrzną.
- Aplikacja nie jest powiązana z X Corp., Internet Archive, Google, Microsoft ani projektem Nitter.

## Uruchamianie lokalnie / offline

Pobierz `index.html` i otwórz go w przeglądarce. Generowanie linków działa bez internetu; sprawdzanie archiwum i linki zewnętrzne wymagają połączenia.

## Historia / Dziennik zmian

### 2.1.0 — 2026-10-27
- Alternatywny link do archive.today, wyraźne ostrzeżenie o instancjach Nittera, wiersze stanu/offline, `CHANGELOG.md`. Wcześniej: v2.0.0.

### 1.2.6 — 2026-10-23
- Komunikat „nieprawidłowa nazwa profilu” jest ponownie tłumaczony po zmianie języka; puste zatwierdzenie nie oznacza już pola jako nieprawidłowego bez żadnego komunikatu.
- Przyciski języka mają teraz obszar dotykowy 44 × 44 px.

### 1.2.4 — 2026-10-22
- fff-kit 1.1.4: obszary dotykowe i minimalny rozmiar tekstu

### 1.2.3 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 z 600 000 iteracji, ochrona przed clickjackingiem.

### 1.2.2 — 2026-10-22
- Telefon: brak tekstu poniżej 12 px i obszary dotykowe co najmniej 24 px (WCAG 2.5.8).

### 1.2.1 — 2026-10-22
- Tytuł, opis meta i opis panelu przejrzystości fff-kit są teraz zgodne z językiem interfejsu.

### 1.1.0 — 2026-10-14
- Kopia zapasowa i oznaczanie danych (fff-kit).

### 12 października 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: w aplikacji wyświetlana jest wersja i data ostatniej aktualizacji

### 11 października 2026 (trzeci wpis)
- Naprawiono poziome przepełnienie przy 360 px (odtworzone z długim linkiem do wpisu: scrollWidth 483 → 360); linki i wzorzec Nittera zawijają się teraz na kilka wierszy.
- Data wpisu obliczana z ID, we wszystkich 7 językach.

### 11 października 2026 (drugi wpis)
- Obsługa linków do wpisów (`/status/<number>`): migawka Wayback, wyszukiwanie i linki do dokładnego adresu wpisu.
- Odrzucono zastrzeżone nazwy serwisu (`home`, `explore`, `i`…), które były przyjmowane jako nazwy profili; link „Wszystkie zarchiwizowane zapisy”; wiersz pomocy i skrót `/` (przetłumaczone na 7 języków).
- CSP: `script-src` z hashem zamiast `'unsafe-inline'`.
- Zaktualizowano zrzut ekranu (wiersz pomocy).

### 11 października 2026
- Karta „Lustra Nittera” (we wszystkich 7 językach) pokazuje teraz sytuację na dzień 11.10.2026: wezwanie od X do zaprzestania naruszeń w sierpniu 2026, zapowiedź wznowienia przez projekt Nitter, XCancel znów online, oficjalny nitter.net nadal nie działa.
- Axe: 0 naruszeń, brak poziomego przepełnienia przy 360 px.

Źródła sprawdzone 11.10.2026: privacyguides.org (7 września 2026, „Alternate X.com frontend Nitter announces it will continue despite the cease and desist”), cybernews.com, alternativeto.net (wrzesień 2026).

## Licencja

MIT — zob. plik [LICENSE](LICENSE).

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Podsumowanie

X without an account to jednoplikowy zestaw narzędzi w 8 językach do oglądania publicznych profili na X (Twitter) bez logowania: linki bezpośrednie, wyszukiwanie w Wayback Machine, zapytania do wyszukiwarek i wskazanie luster Nittera. Obsługiwane są też linki do wpisów (…/status/123). To nie jest scraper. Nie używa pamięci przeglądarki ani skryptów zewnętrznych. Przy „Scan” nazwa profilu jest wysyłana do archive.org (do dwóch wyszukiwań), a znaleziona migawka jest wyświetlana w ramce sandbox z web.archive.org. Licencja: MIT (zob. LICENSE).

## archive.today: co dało się sprawdzić, a czego nie (2.2.0)

W dniu 2026-10-27 przeszukałem sieć i przeczytałem artykuł w Wikipedii „Archive.today” oraz stronę wiki Archive Team (nie mogłem otworzyć archive.* ze środowiska deweloperskiego). Podano tam: usługa jest prowadzona anonimowo; nie ma API do przesyłania i często wyświetla CAPTCHA; angielska Wikipedia w 2026 r. zakazała linków do niej, powołując się na atak DDoS przez jej stronę CAPTCHA oraz dowody manipulowania zarchiwizowaną treścią. Wiki Archive Team dokumentuje `https://archive.today/timegate/<original url>` dla najnowszej kopii. Forma `https://archive.ph/newest/<url>` używana przez aplikację nie występuje w **żadnym** z przeczytanych przeze mnie źródeł, więc pozostaje **niepotwierdzona**; nie została zmieniona, ponieważ formy timegate również nie dało się przetestować. Aplikacja wyświetla teraz obok linku krótką notatkę (8 języków; fr/it/es/pt/de/hu to tłumaczenia automatyczne), która przypisuje te fakty Wikipedii i stwierdza, że aplikacja ich nie zweryfikowała. Link nadal jest tylko linkiem, który otwierasz samodzielnie.
