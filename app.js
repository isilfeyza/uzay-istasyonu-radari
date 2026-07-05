// 1. Haritayý oluþturup HTML'deki 'harita' isimli kutumuza yerleþtiriyoruz.
// [0, 0] baþlangýç koordinatýmýz (dünyanýn tam ortasý), 3 ise haritanýn yakýnlaþma seviyesi.
var harita = L.map('harita').setView([0, 0], 3);

// 2. Uydu görünümünü (gerçek dünyadan alýnmýþ fotoðraflarý) haritamýza ekliyoruz.
L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
    attribution: 'Esri Uydu Görüntüsü'
}).addTo(harita);

// 3. Haritaya koyacaðýmýz iþaretçi (Marker). Þimdilik [0, 0] yani dünyanýn merkezinde baþlasýn.
var issMarker = L.marker([0, 0]).addTo(harita);

var ilkYukleme = true; // Sayfa ilk açýldýðýnda bu 'true' (doðru) olacak.

// 4. Uzay Ýstasyonunun anlýk yerini internetten bulan fonksiyon
async function issKonumunuAl() {

    // API (Canlý Veri Merkezi) adresine gidip bilgiyi istiyoruz
    const cevap = await fetch('https://api.wheretheiss.at/v1/satellites/25544');

    // Gelen veri paketini açýyoruz (JSON formatýna çeviriyoruz)
    const veri = await cevap.json();

    // Verinin içinden enlem (latitude) ve boylam (longitude) deðerlerini cýmbýzla çekiyoruz
    const enlem = veri.latitude;
    const boylam = veri.longitude;

    // Haritadaki iþaretçimizin yerini, internetten gelen bu yeni koordinatlara taþýyoruz
    issMarker.setLatLng([enlem, boylam]);

    // Eðer sayfa ÝLK kez açýlýyorsa haritayý oraya odakla
    if (ilkYukleme === true) {
    // Haritayý da o noktaya kaydýrýyoruz ki istasyon ekranýn dýþýna kaçmasýn
        harita.setView([enlem, boylam], 4);
        ilkYukleme = false; // Odaklama bitti, bunu 'false' yapýyoruz ki bir daha bizi rahatsýz etmesin!
    }

    // Ýnternetten gelen verileri HTML'deki parlak yeþil yazýlarýn içine yazdýrýyoruz
    document.getElementById('enlem-yazi').innerText = enlem.toFixed(2); // Virgülden sonra sadece 2 basamak göster
    document.getElementById('boylam-yazi').innerText = boylam.toFixed(2); // Virgülden sonra sadece 2 basamak göster
    document.getElementById('hiz-yazi').innerText = Math.round(veri.velocity); // Hýzý yuvarla (Örn: 27600 km/s)
}

// 5. Motoru çalýþtýrýyoruz! Fonksiyonu ilk kez çaðýrýyoruz.
issKonumunuAl();

// 6. En can alýcý nokta: Bu iþlemi her 2 saniyede bir (2000 milisaniye) otomatik olarak tekrarla!
setInterval(issKonumunuAl, 2000);



// 7. Kendi Lokal Ýkonlarýmýzý Tanýmlýyoruz
// Not: Bu dosyalar 'uzay-projesi' klasöründe, index.html ile ayný yerde olmalýdýr.

var uyduIkonu = L.icon({
    iconUrl: 'uydu.png', // Sadece dosya adýný yazýyoruz (lokal dosya)
    iconSize: [50, 50],
    iconAnchor: [25, 25]
});

var roketIkonu = L.icon({
    iconUrl: 'roket.png', // Sadece dosya adýný yazýyoruz (lokal dosya)
    iconSize: [40, 40],
    iconAnchor: [20, 20]
});

var neonIkonu = L.icon({
    iconUrl: 'neon.png', // Sadece dosya adýný yazýyoruz (lokal dosya)
    iconSize: [20, 20],
    iconAnchor: [10, 10]
});

// Program ilk açýldýðýnda varsayýlan olarak "Uydu" ikonunu kullansýn
issMarker.setIcon(uyduIkonu);


// 8. Kumandayý (Açýlýr Menüyü) Koda Baðlýyoruz
// (Bu kýsým ayný kaldý ama tekrar yapýþtýrabilirsin)
var kumanda = document.getElementById('ikon-secici');

kumanda.addEventListener('change', function () {
    var secilenDeger = kumanda.value;

    if (secilenDeger === 'uydu') {
        issMarker.setIcon(uyduIkonu);
    }
    else if (secilenDeger === 'roket') {
        issMarker.setIcon(roketIkonu);
    }
    else if (secilenDeger === 'neon') {
        issMarker.setIcon(neonIkonu);
    }
});