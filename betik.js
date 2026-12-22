let kavramlar = [];
let seciliHafta = "tumu";

const kartKapsayici = document.getElementById("kart-kapsayici");
const durumBilgisi = document.getElementById("durum-bilgisi");
const aramaKutusu = document.getElementById("kavram-arama");
const haftaDugmeleri = document.querySelectorAll(".hafta-dugmeleri button");
const temaDugmesi = document.getElementById("tema-dugmesi");

// Türkçe karakterlere duyarlı küçük harf çevirme (İ -> i, I -> ı)
function kucukHarfeCevir(metin) {
    return (metin || "").toLocaleLowerCase("tr");
}

// Verilen listeyi mevcut CSS sınıf yapına uygun kartlar halinde çizer
function kartlariCiz(liste) {
    kartKapsayici.innerHTML = "";

    if (liste.length === 0) {
        durumBilgisi.textContent = "Aramanıza uygun kavram yok.";
        return;
    }

    durumBilgisi.textContent = liste.length + " kavram gösteriliyor";

    liste.forEach(function (kavram) {
        const kart = document.createElement("article");
        kart.className = "kart";

        const baslik = document.createElement("h2");
        baslik.textContent = kavram.terim + " ";

        if (kavram.ingilizce) {
            const ingilizceSpan = document.createElement("span");
            ingilizceSpan.className = "ingilizce";
            ingilizceSpan.textContent = kavram.ingilizce;
            baslik.appendChild(ingilizceSpan);
        }

        const etiket = document.createElement("p");
        etiket.className = "etiket";
        etiket.textContent = "Hafta " + kavram.hafta;

        const tanimMetni = kavram.tanım || kavram.tanim || "";
        const tanim = document.createElement("p");
        tanim.textContent = tanimMetni;

        kart.appendChild(baslik);
        kart.appendChild(etiket);
        kart.appendChild(tanim);

        if (kavram.ornek) {
            const ornek = document.createElement("p");
            ornek.className = "ornek";

            const ornekBaslik = document.createElement("strong");
            ornekBaslik.textContent = "Örnek: ";

            ornek.appendChild(ornekBaslik);
            ornek.appendChild(document.createTextNode(kavram.ornek));
            kart.appendChild(ornek);
        }

        kartKapsayici.appendChild(kart);
    });
}

// Arama metni ve seçili haftaya göre kavramları süzer
function suzVeCiz() {
    const aranan = kucukHarfeCevir(aramaKutusu.value.trim());

    const suzulmus = kavramlar.filter(function (kavram) {
        const haftaUyuyor = seciliHafta === "tumu" || String(kavram.hafta) === seciliHafta;
        if (!haftaUyuyor) {
            return false;
        }

        if (aranan === "") {
            return true;
        }

        const terimKucuk = kucukHarfeCevir(kavram.terim);
        const ingilizceKucuk = kucukHarfeCevir(kavram.ingilizce);
        const tanimKucuk = kucukHarfeCevir(kavram.tanım || kavram.tanim);

        return (
            terimKucuk.includes(aranan) ||
            ingilizceKucuk.includes(aranan) ||
            tanimKucuk.includes(aranan)
        );
    });

    kartlariCiz(suzulmus);
}

// kavramlar.json dosyasını fetch ile çeker
async function kavramlariYukle() {
    durumBilgisi.classList.remove("hata");
    durumBilgisi.textContent = "Kavramlar yükleniyor...";

    try {
        const yanit = await fetch("kavramlar.json");
        if (!yanit.ok) {
            throw new Error("HTTP " + yanit.status);
        }
        kavramlar = await yanit.json();
        suzVeCiz();
    } catch (hata) {
        durumBilgisi.classList.add("hata");
        durumBilgisi.textContent = "Kavramlar yüklenirken bir hata oluştu (" + hata.message + ").";
        console.error("Veri çekme hatası:", hata);
    }
}

// Arama kutusu olayı
aramaKutusu.addEventListener("input", suzVeCiz);

// Hafta düğmeleri olayı
haftaDugmeleri.forEach(function (dugme) {
    dugme.addEventListener("click", function () {
        haftaDugmeleri.forEach(function (d) {
            d.classList.remove("aktif");
        });
        dugme.classList.add("aktif");
        seciliHafta = dugme.dataset.hafta;
        suzVeCiz();
    });
});

// Ek özellik: Açık / Koyu tema düğmesi
temaDugmesi.addEventListener("click", function () {
    document.body.classList.toggle("koyu-tema");
    const koyuMu = document.body.classList.contains("koyu-tema");
    temaDugmesi.textContent = koyuMu ? "Açık Tema" : "Koyu Tema";
});

// Sayfa açılınca verileri yükle
kavramlariYukle();
