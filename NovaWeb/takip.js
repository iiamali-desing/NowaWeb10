// ====================================
// NOVAWEB 10.0 PREMIUM TAKİP SİSTEMİ
// ====================================


// SİPARİŞ DURUMLARI

const siparisler = {

    "NW-2026-12345": {
        durum: "Tasarım Hazırlanıyor",
        yuzde: 25
    },

    "NW-2026-45678": {
        durum: "Kodlama Yapılıyor",
        yuzde: 50
    },

    "NW-2026-98765": {
        durum: "Testler Tamamlandı",
        yuzde: 75
    },

    "NW-2026-55555": {
        durum: "Sipariş Teslim Edildi",
        yuzde: 100
    }

};




// SİPARİŞ SORGULAMA


const buton =
document.getElementById("takipButon");


const siparisNo =
document.getElementById("siparisNo");


const sonuc =
document.getElementById("sonuc");



if (buton) {


    buton.addEventListener("click", () => {


        const girilenNo =

        siparisNo.value.trim();


        if (girilenNo == "") {


            alert(
                "Lütfen sipariş numaranızı giriniz."
            );


            return;

        }



        if (siparisler[girilenNo]) {


            let bilgi =

            siparisler[girilenNo];



            sonuc.innerHTML = `

            <h2>
            Sipariş Bulundu
            </h2>

            <br>

            <p>
            Sipariş Numarası :
            ${girilenNo}
            </p>

            <br>

            <p>
            Sipariş Durumu :
            ${bilgi.durum}
            </p>

            <br>

            <p>
            Tamamlanma :
            %${bilgi.yuzde}
            </p>

            <br>

            <div style="

            width:100%;
            height:25px;

            background:#111827;

            border-radius:50px;

            overflow:hidden;

            ">

            <div style="

            width:${bilgi.yuzde}%;

            height:100%;

            background:#00B7FF;

            box-shadow:
            0 0 30px #00B7FF;

            border-radius:50px;

            transition:1s;

            ">

            </div>

            </div>

            `;


            sonuc.style.boxShadow =
            "0 0 50px #00B7FF";


        }


        else {


            sonuc.innerHTML = `

            <h2>

            Sipariş Bulunamadı

            </h2>

            <br>

            <p>

            Girmiş olduğunuz sipariş numarası
            sistemde bulunmamaktadır.

            </p>

            `;


            sonuc.style.boxShadow =
            "0 0 50px red";


        }


    });


}





// PREMIUM INPUT EFEKTİ


if (siparisNo) {


    siparisNo.addEventListener("focus", () => {


        siparisNo.style.boxShadow =
        "0 0 30px #00B7FF";


    });


    siparisNo.addEventListener("blur", () => {


        siparisNo.style.boxShadow =
        "none";


    });


}





// MOUSE IŞIK EFEKTİ


const mouseLight =
document.querySelector(".mouse-light");


document.addEventListener("mousemove", (e) => {


    if (mouseLight) {


        mouseLight.style.left =
        e.clientX + "px";


        mouseLight.style.top =
        e.clientY + "px";


    }


});






// PREMIUM SCROLL EFEKTİ


window.addEventListener("scroll", () => {


    const scroll =
    window.scrollY;


    document

    .querySelectorAll(".blur")

    .forEach((efekt) => {


        efekt.style.transform =

        `translateY(${scroll * .15}px)`;


    });


});






// PREMIUM YÜKLENME ANİMASYONU


window.addEventListener("load", () => {


    document.body.style.opacity = "0";


    setTimeout(() => {


        document.body.style.transition =
        "1s";


        document.body.style.opacity =
        "1";


    }, 300);


});






// PREMIUM KONSOL MESAJLARI


console.log(

"%cNOVAWEB PREMIUM TAKİP SİSTEMİ",

"color:#00B7FF;font-size:25px;font-weight:bold;"

);


console.log(

"%cSipariş Takip Sistemi Aktif",

"color:white;font-size:18px;"

);




// ENTER TUŞU DESTEĞİ


if (siparisNo) {


    siparisNo.addEventListener("keydown", (e) => {


        if (e.key === "Enter") {


            buton.click();


        }


    });


}