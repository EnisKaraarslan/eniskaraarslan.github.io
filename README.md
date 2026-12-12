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

## Yayınlar ve ORCID

Yayınlar sayfasındaki tam liste, sayfa her açıldığında ORCID'in herkese açık API'sinden çekilir
(`https://pub.orcid.org/v3.0/0000-0002-3595-8783/works`). Yeni bir yayın eklemek için
ORCID kaydını güncellemen yeterlidir; sitede bir şey değiştirmen gerekmez.

- Yalnızca ORCID'de görünürlüğü **"Everyone"** olan yayınlar listelenir.
- ORCID özet verisinde yazar listesi bulunmaz; bu yüzden listede başlık, dergi, yıl ve tür gösterilir.
- ORCID'e ulaşılamazsa `data/content.js` içindeki `selected` listesi gösterilir.
- Ana sayfadaki "Seçilmiş Yayınlar" ORCID'den gelmez; `selected` listesini elle düzenlersin.

## Yeni sayfa ekleme

Var olan bir `.html` dosyasını kopyala, `data-page` değerini değiştir; `assets/site.js` içinde
`PAGES`, `VIEWS` ve `UI.*.nav` listelerine aynı adı ekle.
