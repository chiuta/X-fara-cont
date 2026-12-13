# X fără cont

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · **Qırımtatarca** · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versiya:** 2.3.3 · **Soñki yañartuv:** 2026-11-22

**Vaziyet:** tecribeli (tez-tez deñişken üçünci taraf hızmetlerine bağlı). **Oflayn:** yoq — Wayback teşkerüvi «Tara» tuğmesine basqanda archive.org'qa müracaat eter; to'ğridan-to'ğrı, qıdıruv ve ayna bağlantıları yalıñız mahalliy olaraq yaratıla ve sizniñ tarafıñızdan açıla.

Interfeys tilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

X'niñ (evelki Twitter) açıq profillerine hesapsız baqmaq içün 8 tilde, bir HTML dosyasında alet toplamı.

**Canlı ilova:** https://chiuta.github.io/X-fara-cont/

![Ekran körünişi](screenshot.en.png)

## Bu nedir

Profil adını yaki bağlantını kirsetesiñiz; ilova dört kirüv «kanalı» yaratır, olarnıñ hepsi hesapsız ve kafaletsiz: to'ğridan-to'ğrı bağlantı, Wayback Machine arhivi, qıdıruv indeksi (Google/Bing) ve Nitter nüsahlarına işaretçi. Bu scraper degil: X mazmunını oqumay (brauzer bunı CORS vasıtasınen bloklay), yalıñız bağlantılar yaratır ve archive.org'ta bir snapshot'nıñ bar-yoqlığını teşkerir.

## İmkânlar

- 8 tilde interfeys: RO, EN, FR, IT, ES, PT, DE, HU (brauzer tili avtomatik añıqlana, aksi halda RO; tuğmeler vasıtasınen deñiştirile bilir).
- `@ad`, `ad`, profil bağlantısı yaki x.com / twitter.com post bağlantısı (`…/ad/status/123…`) qabul eter; ad teşkerile (1–15 harf, rakam yaki `_`), saytnıñ bölük adları (`home`, `explore`, `i`, `search` ve ilâh.) ret etile. Post içün to'ğridan-to'ğrı bağlantılar, Wayback sorğusı, Google/Bing qıdıruvı ve «Yañı snapshot talap et» bağlantısı postnıñ tam adresini nişan ala.
- Post bağlantıları içün postnıñ yaratılğan tarihını (UTC) köstere; bu ID'den mahalliy olaraq esaplana (snowflake ID'ler zaman damğasını ihtiva eter; esaplav yalıñız 2010 senesi noyabrinden soñraki ID'ler içün yarar). Bu, doğru Wayback snapshot'nı saylamağa yardım eter; hiç bir ağ sorğusı yapılmay.
- Wayback Machine'daki bütün tutuvlarnıñ tam cedveline «Bütün arhivlengen tutuvlar» bağlantısı (arhiv kanalınıñ bütün vaziyetlerinde).
- Saha üstünde qabul etilgen formatlar ile yardım satırı; `/` tuşı odaqnı sahağa taşıy.
- 1-nci kanal — x.com ve twitter.com'ğa to'ğridan-to'ğrı bağlantılar.
- 2-nci kanal — `archive.org/wayback/available` API'sine sorğu yibere (evvel x.com, soñra twitter.com) ve snapshot taparsa, onı izolâtsiyalı (sandbox) çerçevede köstere ve Wayback Machine'ğa bağlantı teklif eter; aksi halda «Yañı snapshot talap et» teklif eter. Sorğunıñ vaqıt çegi 8 saniye, yañı taramaq evvelkisini ret eter.
- 3-nci kanal — `site:x.com OR site:twitter.com "ad"` içün Google ve Bing qıdıruvları (yalıñız basqanda açıla).
- 4-ncü kanal — Nitter nüsahları cedveline (GitHub) bağlantı ve adres nümunesi.
- **Delil varağı (2.0.0):** taramadan soñra UTC tarihı, kanonik x.com bağlantısı (twitter.com/mobil'den normallaştırılğan), onıñ SHA-256 barmaq izi, Wayback neticesi ve hər yol (arhivler, qıdıruv, Nitter) ile metin raporı. Soñki satır (`#SHA256-REPORT …`) bütün varaqnıñ barmaq izini köstere; «Mevcut varaqnı teşker» onı yañıdan esaplay. Köçürüv, .txt olaraq yüklev ve mahalliy tarih (en çoq 20, yalıñız «Saqla» ile). Barmaq izi yuridik delil degil ve aslını tasdiqlamay.

## Qullanıcı qılavuzı

1. Üstteki tuğmelerle tilni saylañız (ihtiyariy).
2. Profil adını yazıñız yaki bağlantını yapıştırıñız ve «Tara»ğa basıñız.
3. Er kanaldaki bağlantılardan faydalanıñız; «Wayback arhivi» içün teşkerüv neticesini bekleñiz.
4. Arhiv yoq olsa, berilgen bağlantı vasıtasınen yañısını talap ete bilesiñiz (web.archive.org'ta açıla).

## Alternativlerniñ ışançlılığı (2.1.0)

- **Nitter:** ilova **nüsahlar cedvelini saqlamay** ve olarnı sınamay; yalıñız cemaat wiki'sine bağlantı berile ve nüsahlarnıñ çoqusı çalışmay dep bildirile. 2.1.0 körünür bir ögütüv ekley: qaysı nüsahlarnıñ çalışqanını biz **tasdiqlamaymız**, ve er bir nüsha sız qıdırğan hesapnı ve IP adresiñizni ala. Nitter kanalına ışanılmaz dep qarañız.
- **archive.today:** Wayback neticesiniñ yanında endi `https://archive.ph/newest/<x.com bağlantısı>` adresine «archive.today'da aç (alternativ)» bağlantısı bar. Bu yalıñız **özüñiz açqan bağlantıdır**: ilova archive.today'ğa hiç bir avtomatik sorğu yapmay (CAPTCHA/mevcutlıq teşkerüvi yoq) ve snapshot bar-yoqlığını bilmey. `/newest/` URL nümunesi ve hızmetniñ mevcutlığı sizniñ tarafıñızdan **teşkerilmege tiyiş**; hızmetni üçünci taraflar yürsete, onıñ öz şartları bar ve CAPTCHA köstere bile.

## Mahremiyet ve ağ

- Mahalliy saqlav: `localStorage`, `sessionStorage`, IndexedDB yaki cookie qullanmay.
- Telemetriya, hesaplar, taşqı skriptler yaki şriftler yoq. Saifedeki CSP yalıñız archive.org'qa bağlantılarğa izin bere.
- «Tara»da **profil adı archive.org'qa yiberile**: eñ çoq 2 sorğu (biri x.com içün, biri twitter.com içün, ikincisi yalıñız birincisi bir şey tapmasa). Snapshot bar olsa, çerçeve web.archive.org'tan saifeni yükley (archive.org ile bir temas daha; IP adresiñiz olarğa körüne). Referrer yiberilmey.
- x.com, twitter.com, google.com, bing.com, github.com (Nitter) ve web.archive.org (saqlav) bağlantıları yalıñız basqanıñızda açıla.
- Brauzer izinlerini talap etmey.

## Çeklemeler ve ihtarlar

- Hiç bir yol kafaletli degil: X ister bir vaqıtta kimlik tasdiqını talap ete bile, arhivler eksik yaki eskirgen ola bile, Nitter nüsahları qararsız.
- İnterfeystaki 2026'da X/Nitter vaziyeti aqqındaki beyanatlar (meselâ «X deyerli er diger yolnı yapqan») müellifniñ közetüvleridir. Nitter/XCancel vaziyeti 11.10.2026 tarihında teşkerildi (Tarihçeni baqıñız); o ister bir vaqıtta deñişe bile.
- Arhivde üçünci taraf mazmunı ola bile; çerçeve izolâtsiyalı, amma onı ister bir taşqı saife kibi qabul etiñiz.
- İlova X Corp., Internet Archive, Google, Microsoft yaki Nitter proyekti ile bağlı degil.

## Mahalliy / oflayn çalıştırmaq

`index.html` dosyasını yüklep brauzerde açıñız. Bağlantı yaratuv internetsiz çalışa; arhiv teşkerüvi ve taşqı bağlantılar içün bağlantı kerek.

## Tarihçe / Deñişiklikler

### 2.1.0 — 2026-10-27
- archive.today alternativ bağlantısı, Nitter nüsahları aqqında açıq ihtar, vaziyet/oflayn satırları, `CHANGELOG.md`. Evvelcesi: v2.0.0.

### 1.2.6 — 2026-10-23
- «Yaramaz profil adı» haberi endi til deñiştirilgende yañıdan tercime etile; boş yibermede saha endi hiç bir haber olmadan yaramaz dep işaretlenmey.
- Til tuğmelerinde endi 44 × 44 px tokunuv nişanı bar.

### 1.2.4 — 2026-10-22
- fff-kit 1.1.4: tokunuv nişanları ve eñ az metin ölçüsi

### 1.2.3 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iteratsiya, clickjacking'ge qarşı qorçalav.

### 1.2.2 — 2026-10-22
- Mobil: 12 px'ten kiçik metin yoq ve eñ az 24 px tokunuv nişanları (WCAG 2.5.8).

### 1.2.1 — 2026-10-22
- Başlıq, meta tasvir ve fff-kit şeffaflıq panelinıñ tasviri endi interfeys tilini ketirip bara.

### 1.1.0 — 2026-10-14
- Yedeklev ve malümatlarnı etiketlev (fff-kit).

### 12 Oktyabr 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: versiya ve soñki yañartuv tarihı ilovada köstere

### 11 Oktyabr 2026 (üçünci yazma)
- 360 px'te gorizontal taşuv düzeltildi (uzun post bağlantısı ile tekrarlandı: scrollWidth 483 → 360); bağlantılar ve Nitter nümunesi endi birçoq satırğa bölüne.
- Postnıñ tarihı ID'den esaplana, bütün 7 tilde.

### 11 Oktyabr 2026 (ekinci yazma)
- Post bağlantıları (`/status/<sayı>`) desteklenüvi: postnıñ tam adresi içün Wayback snapshot'ı, qıdıruv ve bağlantılar.
- Saytnıñ ayırılğan adları (`home`, `explore`, `i`…) profil adı olaraq qabul etilüvden ret etildi; «Bütün arhivlengen tutuvlar» bağlantısı; yardım satırı ve `/` qısqa yolı (7 tilge tercime etildi).
- CSP: `'unsafe-inline'` yerine hash ile `script-src`.
- Ekran körünişi yañartıldı (yardım satırı).

### 11 Oktyabr 2026
- «Nitter aynaları» kartı (bütün 7 tilde) endi 11.10.2026 tarihındaki vaziyetni köstere: X'niñ 2026 senesi avğustında yibergen toqtatuv talabı, Nitter proyektiniñ devam etüvni haber bermesi, XCancel'niñ yañıdan çalışuvı, resmiy nitter.net'niñ ele çalışmağanı.
- Axe: 0 buzuv, 360 px'te gorizontal taşuv yoq.

11.10.2026 tarihında teşkerilgen menbalar: privacyguides.org (2026 s. 7 sentyabr, «Alternate X.com frontend Nitter announces it will continue despite the cease and desist»), cybernews.com, alternativeto.net (2026 s. sentyabr).

## Lisenziya

MIT — [LICENSE](LICENSE) dosyasına baqıñız.

## Müellif

Alexio — Alexandru-Ionuț Chiuță, bağlantı: alexio@trom.tf

## Qısqa mazmun

Hesapsız X — kirmeden X (Twitter) açıq profillerine baqmaq içün bir dosyadan ibaret, 8 tilli alet toplamı: to'ğridan-to'ğrı bağlantılar, Wayback Machine'da qıdıruv, qıdıruv sistemalarına sorğular ve Nitter aynalarına işaretçi. Post bağlantıları (…/status/123) da desteklene. Bu scraper degil. Brauzer saqlavını ve üçünci taraf skriptlerini qullanmay. «Tara»da profil adı archive.org'qa yiberile (eñ çoq eki qıdıruv) ve tapılğan snapshot web.archive.org'tan sandbox çerçevede köstere. Lisenziya: MIT (LICENSE'ge baqıñız).

## archive.today: nelerni teşkermek mümkün oldı ve olmadı (2.2.0)

2026-10-27 tarihında internette qıdırdım ve Vikipediya'nıñ «Archive.today» maqalesini ve Archive Team wiki saifesini oqudım (archive.* saytlarını yaratuv muhitinden aça bilmedim). Orada bildirilgenler: hızmet anonim olaraq yürsetile; onıñ yibermek API'si yoq ve tez-tez CAPTCHA kösterile; ingliz Vikipediyası 2026'da oña bağlantılarnı yasaq etti, CAPTCHA saifesi vasıtasınen DDoS hücumını ve arhivlengen mazmunnıñ deñiştirilgenine delillerni sebep köstergen. Archive Team wiki `https://archive.today/timegate/<original url>` formasını soñki nüsha içün tasvirley. İlova qullanğan `https://archive.ph/newest/<url>` forması oqulğan menbalarnıñ **hiç birinde** yoq, şunıñ içün o **tasdiqlanmağan** qala; o deñiştirilmedi, çünki timegate formasını da sınamaq mümkün olmadı. İlova endi bağlantınıñ yanında qısqa bir not köstere (8 tilde; fr/it/es/pt/de/hu avtomatik tercimelerdir), bu faktlarnı Vikipediya'ğa ata ve ilova tarafından teşkerilmegenini ayta. Bağlantı ele yalıñız özüñiz açqan bağlantıdır.
