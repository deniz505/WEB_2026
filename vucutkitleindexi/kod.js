
function hesapla() {

    let boy = Number(document.getElementById("boy").value);
    let kilo = Number(document.getElementById("kilo").value);

    if (boy <= 0 || kilo <= 0 ||
        !Number.isFinite(boy) || !Number.isFinite(kilo)) {
        document.getElementById("sonuc").innerHTML =
            "Lütfen geçerli değerler giriniz!";
        document.getElementById("durum").innerHTML = "";
        return;
    }

    let boyMetre = boy / 100;

    let vki = kilo / (boyMetre * boyMetre);

    document.getElementById("sonuc").innerHTML =
        "VKİ Değeriniz: " + vki.toFixed(2);

    let durum = "";

    if (vki < 18.5) {
        durum = "Zayıf";
    }
    else if (vki < 25) {
        durum = "Normal kilolu";
    }
    else if (vki < 30) {
        durum = "Fazla kilolu";
    }
    else {
        durum = "Obezite aralığında";
    }

    document.getElementById("durum").innerHTML =
        "Durumunuz: " + durum;
}
