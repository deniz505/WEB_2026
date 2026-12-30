
let sayi = 0;

function tikla() {
    sayi++;

    document.getElementById("sayac").innerHTML = sayi;

    document.getElementById("mesaj").innerHTML =
        "Tıklamaya devam et!";
}

function sifirla() {
    sayi = 0;

    document.getElementById("sayac").innerHTML = sayi;

    document.getElementById("mesaj").innerHTML =
        "Başlamak için butona bas";
}
