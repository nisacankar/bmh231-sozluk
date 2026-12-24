# BMH231 Web Programlama - Kavram Sözlüğü

- **Ad Soyad:** Nisa Cankar
- **Öğrenci No:** 16008125025
- **Proje Açıklaması:** BMH231 Web Programlama dersi kapsamında işlenen temel web teknolojileri kavramlarını kendi cümlelerim ve örneklerimle açıklayan, JSON verisinden dinamik olarak üretilen kavram sözlüğü web uygulaması.
- **Canlı Site Adresi:** https://nisacankar.github.io/bmh231-sozluk/

## Özellikler

- `fetch` (`async/await`, `response.ok`, `try/catch`) ile `kavramlar.json` dosyasından dinamik veri çekme
- Veri yüklenirken `"Kavramlar yükleniyor..."` ve hata durumunda anlaşılır hata iletisi
- `document.createElement` ve `textContent` ile kartların otomatik oluşturulması (`kartlariCiz`)
- Terim, İngilizce ad ve tanım içinde Türkçe karakter uyumlu (`toLocaleLowerCase("tr")`) anlık arama
- Hafta düğmeleri ile filtreleme ve arama ile birlikte çalışma
- Toplam gösterilen kavram sayısı (`N kavram gösteriliyor`) ve sonuç bulunamadığında `"Aramanıza uygun kavram yok."` uyarısı
- **Ek Özellik:** Açık / Koyu tema değiştirme düğmesi (`classList.toggle`)
- Masaüstü ve mobil ekranlara uyumlu (responsive) tasarım

## Dosya Yapısı

- `index.html` – Sayfa iskeleti, arama/hafta kontrolleri ve boş kart kapsayıcısı
- `stil.css` – Açık/koyu tema ve duyarlı CSS stilleri
- `betik.js` – Veri çekme, kart üretimi, arama, hafta süzgeci ve tema geçişi
- `kavramlar.json` – Hafta 3–12 arasını kapsayan 32 kavram
- `README.md` – Proje açıklaması ve kullanım bilgileri
