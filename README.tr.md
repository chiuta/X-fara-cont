# X fără cont

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 2.3.3 · **Son güncelleme:** 22 Kasım 2026

**Durum:** deneysel (sık değişen üçüncü taraf hizmetlere bağlıdır). **Çevrimdışı:** hayır — “Scan” düğmesine bastığınızda Wayback denetimi archive.org'a bağlanır; doğrudan, arama ve ayna bağlantıları yalnızca yerel olarak oluşturulur ve sizin tarafınızdan açılır.

Arayüz dilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

X (eski adıyla Twitter) üzerindeki herkese açık profilleri hesapsız görüntülemek için, tek bir HTML dosyasında, 8 dilli bir araç takımı.

**Canlı uygulama:** https://chiuta.github.io/X-fara-cont/

![Ekran görüntüsü](screenshot.en.png)

## Nedir

Bir profil adı veya bağlantı girersiniz; uygulama, hepsi hesapsız ve garantisiz olan dört erişim “kanalı” üretir: doğrudan bir bağlantı, bir Wayback Machine arşivi, bir arama dizini (Google/Bing) ve Nitter örneklerine bir yönlendirme. Bir kazıyıcı (scraper) değildir: X içeriğini okumaz (tarayıcı bunu CORS ile engeller), yalnızca bağlantılar oluşturur ve archive.org'da bir anlık görüntünün bulunup bulunmadığını denetler.

## Özellikler

- 8 dilde arayüz: RO, EN, FR, IT, ES, PT, DE, HU (tarayıcı dili otomatik algılanır, aksi halde RO; düğmelerle değiştirilebilir).
- `@name`, `name`, bir profil bağlantısı veya bir x.com / twitter.com gönderi bağlantısını (`…/name/status/123…`) kabul eder; ad doğrulanır (1–15 harf, rakam veya `_`), sitenin bölüm adları (`home`, `explore`, `i`, `search` vb.) reddedilir. Bir gönderi için doğrudan bağlantılar, Wayback sorgusu, Google/Bing araması ve “Yeni bir anlık görüntü iste” bağlantısı gönderinin tam adresini hedefler.
- Gönderi bağlantıları için, gönderinin oluşturulma tarihini (UTC) kimlikten yerel olarak hesaplayıp gösterir (snowflake kimlikleri bir zaman damgası içerir; hesaplama yalnızca Kasım 2010'dan sonraki kimlikler için geçerlidir). Bu, doğru Wayback anlık görüntüsünü seçmeye yardımcı olur; hiçbir ağ isteği yapılmaz.
- Wayback Machine'deki tüm kopyaların tam listesine giden “Tüm arşivlenmiş kopyalar” bağlantısı (arşiv kanalının tüm durumlarında).
- Alanın üstünde kabul edilen biçimleri gösteren bir yardım satırı; `/` tuşu odağı alana taşır.
- Kanal 1 — x.com ve twitter.com'a doğrudan bağlantılar.
- Kanal 2 — `archive.org/wayback/available` API'sini sorgular (önce x.com, sonra twitter.com) ve bir anlık görüntü bulursa onu yalıtılmış (sandbox) bir çerçevede gösterir ve Wayback Machine'e bir bağlantı sunar; aksi halde “Yeni bir anlık görüntü iste” seçeneğini sunar. Sorgunun zaman aşımı 8 saniyedir ve yeni bir tarama öncekini iptal eder.
- Kanal 3 — `site:x.com OR site:twitter.com "name"` için Google ve Bing aramaları (yalnızca tıklamayla açılır).
- Kanal 4 — Nitter örneklerinin listesine (GitHub) bağlantı ve adres kalıbı.
- **Kanıt çizelgesi (2.0.0):** bir taramadan sonra; UTC tarihi, kanonik x.com bağlantısı (twitter.com/mobile'dan normalleştirilmiş), bunun SHA-256 parmak izi, Wayback sonucu ve her yol (arşivler, arama, Nitter) içeren bir metin raporu. Son satır (`#SHA256-REPORT …`) tüm çizelgenin parmak izidir; “Mevcut bir çizelgeyi doğrula” bunu yeniden hesaplar. Kopyalama, .txt indirme ve yerel geçmiş (en fazla 20, yalnızca “Save” ile). Parmak izi hukuki delil değildir ve özgünlüğü onaylamaz.

## Kullanım kılavuzu

1. Üstteki düğmelerle dili seçin (isteğe bağlı).
2. Profil adını yazın veya bağlantıyı yapıştırın ve “Scan”e basın.
3. Her kanaldaki bağlantıları kullanın; “Wayback arşivi” için denetimin sonucunu bekleyin.
4. Arşiv yoksa, sağlanan bağlantı üzerinden yenisini isteyebilirsiniz (web.archive.org'da açılır).

## Alternatiflerin güvenilirliği (2.1.0)

- **Nitter:** uygulama **hiçbir örnek listesi tutmaz** ve bunları sınamaz; yalnızca topluluk wikisine bağlantı verir ve örneklerin çoğunun çalışmadığını belirtir. 2.1.0, hangi örneklerin çalıştığını **iddia etmediğimize** ve herhangi bir örneğin aradığınız hesabı ve IP adresinizi aldığına dair görünür bir uyarı ekler. Nitter kanalını güvenilmez sayın.
- **archive.today:** Wayback sonucunun yanında artık `https://archive.ph/newest/<x.com link>` adresine giden “Open in archive.today (alternative)” bağlantısı vardır. Bu yalnızca **sizin kendiniz açtığınız bir bağlantıdır**: uygulama archive.today'e otomatik istek yapmaz (CAPTCHA/erişilebilirlik denetimi yok) ve bir anlık görüntü olup olmadığını bilmez. `/newest/` URL kalıbını ve hizmetin erişilebilirliğini **sizin doğrulamanız gerekir**; hizmet üçüncü taraflarca işletilir, kendi şartları vardır ve bir CAPTCHA gösterebilir.

## Gizlilik ve ağ

- Yerel depolama: `localStorage`, `sessionStorage`, IndexedDB veya çerez kullanmaz.
- Telemetri yok, hesap yok, harici betik veya yazı tipi yok. Sayfadaki CSP yalnızca archive.org'a bağlantılara izin verir.
- “Scan” sırasında **profil adı archive.org'a gönderilir**: en fazla 2 sorgu (biri x.com için, biri twitter.com için; ikincisi yalnızca birincisi bir şey bulamazsa). Bir anlık görüntü varsa çerçeve web.archive.org'dan bir sayfa yükler (archive.org ile bir temas daha; IP adresiniz onlara görünür). Referrer gönderilmez.
- x.com, twitter.com, google.com, bing.com, github.com (Nitter) ve web.archive.org (kaydetme) bağlantıları yalnızca tıklarsanız açılır.
- Hiçbir tarayıcı izni istemez.

## Sınırlar ve uyarılar

- Hiçbir yol garanti edilmez: X her an kimlik doğrulama isteyebilir, arşivler eksik veya güncelliğini yitirmiş olabilir, Nitter örnekleri kararsızdır.
- Arayüzdeki X/Nitter'ın 2026'daki durumuna ilişkin ifadeler (örneğin “X diğer hemen her yolu kapattı”) yazarın gözlemleridir. Nitter/XCancel durumu 11.10.2026'da denetlendi (bkz. Geçmiş); her an değişebilir.
- Arşiv üçüncü taraf içeriği barındırabilir; çerçeve yalıtılmıştır, ancak onu herhangi bir harici sayfa gibi ele alın.
- Uygulamanın X Corp., Internet Archive, Google, Microsoft veya Nitter projesiyle bir bağlantısı yoktur.

## Yerel olarak / çevrimdışı çalıştırma

`index.html` dosyasını indirin ve bir tarayıcıda açın. Bağlantı üretimi internetsiz çalışır; arşiv denetimi ve harici bağlantılar bağlantı gerektirir.

## Geçmiş / Changelog

### 2.1.0 — 27 Ekim 2026
- archive.today alternatif bağlantısı, Nitter örnekleri hakkında açık uyarı, durum/çevrimdışı satırları, `CHANGELOG.md`. Öncesinde: v2.0.0.

### 1.2.6 — 23 Ekim 2026
- “Geçersiz profil adı” iletisi, dil değiştirildiğinde yeniden çevriliyor; boş bir gönderim artık alanı hiçbir ileti olmadan geçersiz olarak işaretlemiyor.
- Dil düğmeleri artık 44 × 44 px dokunma hedefine sahip.

### 1.2.4 — 22 Ekim 2026
- fff-kit 1.1.4: dokunma hedefleri ve en küçük metin boyutu

### 1.2.3 — 22 Ekim 2026
- fff-kit 1.1.2: PBKDF2 600.000 yineleme, tıklama hırsızlığına (clickjacking) karşı koruma.

### 1.2.2 — 22 Ekim 2026
- Mobil: 12 px'in altında metin yok ve dokunma hedefleri en az 24 px (WCAG 2.5.8).

### 1.2.1 — 22 Ekim 2026
- Başlık, meta description ve fff-kit şeffaflık paneli açıklaması artık arayüz dilini izliyor.

### 1.1.0 — 14 Ekim 2026
- Yedekleme ve veri etiketleme (fff-kit).

### 12 Ekim 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: sürüm ve son güncelleme tarihi uygulamada gösteriliyor

### 11 Ekim 2026 (üçüncü kayıt)
- 360 px'te yatay taşma giderildi (uzun bir gönderi bağlantısıyla yeniden üretildi: scrollWidth 483 → 360); bağlantılar ve Nitter kalıbı artık birkaç satıra sarılıyor.
- Gönderi tarihi kimlikten hesaplanıyor, 7 dilin tümünde.

### 11 Ekim 2026 (ikinci kayıt)
- Gönderi bağlantıları için destek (`/status/<number>`): gönderinin tam adresi için Wayback anlık görüntüsü, arama ve bağlantılar.
- Profil adı olarak kabul edilen sitenin ayrılmış adları (`home`, `explore`, `i`…) reddedildi; “Tüm arşivlenmiş kopyalar” bağlantısı; yardım satırı ve `/` kısayolu (7 dile çevrildi).
- CSP: `'unsafe-inline'` yerine hash'li `script-src`.
- Ekran görüntüsü güncellendi (yardım satırı).

### 11 Ekim 2026
- “Nitter aynaları” kartı (7 dilin tümünde) artık 11.10.2026 itibarıyla durumu gösteriyor: X'ten Ağustos 2026'da gelen durdurma ihtarı, Nitter projesinin duyurduğu yeniden başlama, XCancel'ın yeniden çevrimiçi olması, resmi nitter.net'in hâlâ çalışmaması.
- Axe: 0 ihlal, 360 px'te yatay taşma yok.

11.10.2026'da denetlenen kaynaklar: privacyguides.org (7 Eyl. 2026, “Alternate X.com frontend Nitter announces it will continue despite the cease and desist”), cybernews.com, alternativeto.net (Eyl. 2026).

## Lisans

MIT — [LICENSE](LICENSE) dosyasına bakın.

## Yazar

Alexio — Alexandru-Ionuț Chiuță, iletişim: alexio@trom.tf

## Özet

X without an account, oturum açmadan herkese açık X (Twitter) profillerine bakmak için tek dosyalık, 8 dilli bir araç takımıdır: doğrudan bağlantılar, bir Wayback Machine sorgusu, arama motoru sorguları ve Nitter aynalarına bir yönlendirme. Gönderi bağlantıları (…/status/123) da desteklenir. Bir kazıyıcı değildir. Tarayıcı depolaması ve üçüncü taraf betikleri kullanmaz. “Scan” sırasında profil adı archive.org'a gönderilir (en fazla iki sorgu) ve bulunan bir anlık görüntü web.archive.org'dan yalıtılmış bir çerçevede gösterilir. Lisans: MIT (bkz. LICENSE).

## archive.today: nelerin denetlenip nelerin denetlenemediği (2.2.0)

27.10.2026'da web'de arama yaptım ve “Archive.today” Vikipedi maddesini ve Archive Team wiki sayfasını okudum (geliştirme ortamından archive.* adreslerini açamadım). Orada bildirilenler: hizmet anonim olarak işletiliyor; gönderim API'si yok ve sık sık CAPTCHA gösteriyor; İngilizce Vikipedi, CAPTCHA sayfası üzerinden yapılan bir DDoS saldırısını ve arşivlenmiş içeriğe müdahale kanıtlarını gerekçe göstererek 2026'da buna verilen bağlantıları yasakladı. Archive Team wikisi, en son kopya için `https://archive.today/timegate/<original url>` biçimini belgeliyor. Uygulamanın kullandığı `https://archive.ph/newest/<url>` biçimi okuduğum kaynakların **hiçbirinde** geçmiyor, bu yüzden **doğrulanmamış** kalıyor; timegate biçimi de sınanamadığı için değiştirilmedi. Uygulama artık bağlantının yanında kısa bir not gösteriyor (8 dilde; fr/it/es/pt/de/hu otomatik çevirilerdir); bu not söz konusu bilgileri Vikipedi'ye atfediyor ve uygulamanın bunları doğrulamadığını belirtiyor. Bağlantı yine yalnızca sizin kendiniz açtığınız bir bağlantıdır.
