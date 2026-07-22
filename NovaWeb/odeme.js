window.onload = function () {

    const paketler =
    document.querySelectorAll(".premium-kutu button");

    const paketYazisi =
    document.getElementById("paketSecimi");

    const odemeButon =
    document.getElementById("odemeButon");

    let secilenPaket = "";

    paketler.forEach((buton) => {

        buton.onclick = function () {

            secilenPaket =
            this.parentElement
            .querySelector("h2")
            .innerText;

            paketYazisi.innerHTML =
            "Seçilen Paket: " + secilenPaket;

        };

    });

    odemeButon.onclick = function () {

        if (secilenPaket === "") {

            alert(
                "Lütfen önce bir paket seçin!"
            );

            return;

        }

        alert(
            "Ödeme başarılı!\n\n" +
            secilenPaket +
            " siparişiniz oluşturuldu."
        );

    };

};
