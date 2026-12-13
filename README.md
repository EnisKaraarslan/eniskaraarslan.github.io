# Enis Karaarslan – kişisel akademik site

Derleme adımı olmayan, düz HTML/CSS/JS ile yazılmış iki dilli (TR/EN) bir GitHub Pages sitesi.

## Yayına alma

1. GitHub'da `eniskaraarslan.github.io` adında **herkese açık** bir depo oluştur.
2. Bu klasördeki tüm dosyaları (`.nojekyll` dahil) deponun köküne yükle.
3. Depoda **Settings → Pages** altında kaynak olarak `main` dalını ve `/ (root)` klasörünü seç.
4. Birkaç dakika sonra site `https://eniskaraarslan.github.io` adresinde açılır.

## İçeriği güncelleme

Tüm metinler `data/content.js` dosyasındadır; her metin `{ tr: "...", en: "..." }` biçiminde iki dilde yazılır.

| Ne | Nerede |
| --- | --- |
| Özet, araştırma alanları, görevler, eğitim | `data/content.js` → `bio`, `interests`, `positions`, `education` |
| Ana sayfadaki seçilmiş yayınlar | `data/content.js` → `selected` |
| Projeler | `data/content.js` → `projects.groups` |
| Dersler | `data/content.js` → `teaching.terms` |
| Hobiler | `data/content.js` → `hobbies.items` |
| Fotoğraf | `assets/foto.jpg` dosyasını değiştir (kare, en az 480 piksel) |
| Renkler ve yazı tipleri | `assets/style.css` başındaki `:root` değişkenleri |

## Yayınlar (Google Scholar listesi)

Yayınlar sayfası `data/publications.js` dosyasını gösterir. Bu dosya, Google Scholar'dan dışa
aktarılan `data/scholar.bib` dosyasından otomatik üretilir.

**Yeni yayın eklemek için:**

1. Google Scholar profilinde başlık satırındaki kutuyla tüm yayınları seç → **Dışa aktar → BibTeX**.
2. Çıkan metni GitHub'da `data/scholar.bib` dosyasının içeriğiyle değiştirip kaydet.
3. "Verileri güncelle" işi kendiliğinden çalışır ve listeyi bir iki dakikada yeniler.

Kayıtlar şu başlıklara ayrılır: dergi makaleleri, bildiriler, kitap bölümleri, kitaplar ve
editörlükler, patent; "Diğer çalışmalar" altında ön baskılar, doktora tezi, yönetilen tezler,
çeviri, mesleki ve popüler yazılar, sunumlar ve ders notları, kılavuzlar ve raporlar.

- Yanlış başlığa düşen ya da gösterilmesini istemediğin kayıt için `data/pub-overrides.json`
  dosyasını düzenle (`category` ile başlık değiştir, `drop` ile gizle).
- Aynı başlıklı yinelenen kayıtlardan bilgisi en dolu olan tutulur.
- ORCID yalnızca eksik DOI bağlantılarını tamamlamak için kullanılır; ORCID'e ulaşılamasa da liste çalışır.
- Ana sayfadaki "Seçilmiş Yayınlar" `data/content.js` içindeki `selected` listesinden gelir.

## Atıf göstergeleri

Ana sayfadaki kutular `data/metrics.js` dosyasını gösterir. `.github/workflows/update-data.yml`
işi her pazartesi çalışıp değerleri günceller; Actions sekmesinden elle de başlatılabilir.

| Kaynak | Nasıl güncellenir | Gereken secret |
| --- | --- | --- |
| OpenAlex | Otomatik | `OPENALEX_API_KEY` |
| Scopus | Otomatik (kurum erişimi gerekir) | `SCOPUS_API_KEY`, gerekirse `SCOPUS_INSTTOKEN` |
| Google Scholar | Profil sayfası okunmaya çalışılır; Google engellerse eski değer kalır | yok |
| Web of Science | Elle: `data/metrics.js` içinde değerleri yaz | yok |

Secret eklemek: depo → **Settings → Secrets and variables → Actions → New repository secret**.
Değeri olmayan kaynak sitede gösterilmez. Bir kaynağı tamamen elle yönetmek istersen
`data/metrics.js` içinde o kaynağın `"auto"` değerini `false` yap.

## Yeni sayfa ekleme

Var olan bir `.html` dosyasını kopyala, `data-page` değerini değiştir; `assets/site.js` içinde
`PAGES`, `VIEWS` ve `UI.*.nav` listelerine aynı adı ekle.
