
let toplam = 0;

function urunEkle(urunAdi, fiyat) {

    
    let fis = document.getElementById("fisListesi");

    
    let yeniUrun = document.createElement("li");

    yeniUrun.innerHTML = urunAdi + " - " + fiyat + " TL";

    
    fis.appendChild(yeniUrun);

    
    toplam = toplam + fiyat;

    
    document.getElementById("toplam").innerHTML =
        "Toplam: " + toplam + " TL";
}

function fisTemizle() {

    
    toplam = 0;

    
    document.getElementById("fisListesi").innerHTML = "";

    
    document.getElementById("toplam").innerHTML =
        "Toplam: 0 TL";
}
