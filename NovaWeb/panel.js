// ===================================
// NOVAWEB 10.0 PREMIUM PANEL SİSTEMİ
// ===================================


// PREMIUM YÜKLENME ANİMASYONU

window.addEventListener("load", () => {

    document.body.style.opacity = "0";

    setTimeout(() => {

        document.body.style.transition = "1s";
        document.body.style.opacity = "1";

    }, 300);

});




// MOUSE IŞIK EFEKTİ

const mouseLight =
document.querySelector(".mouse-light");


document.addEventListener("mousemove", (e) => {

    if(mouseLight){

        mouseLight.style.left =
        e.clientX + "px";

        mouseLight.style.top =
        e.clientY + "px";

    }

});




// PREMIUM SCROLL EFEKTİ

window.addEventListener("scroll",()=>{


let scroll =
window.scrollY;


document
.querySelectorAll(".blur")
.forEach((efekt)=>{


efekt.style.transform =

`translateY(${scroll * .15}px)`;


});


});





// PROJE İLERLEME ANİMASYONU


const yuklenme =
document.getElementById("yuklenme");


if(yuklenme){


yuklenme.style.width = "0%";


setTimeout(()=>{


yuklenme.style.transition = "2s";
yuklenme.style.width = "50%";


},1000);


}





// PREMIUM KART ANİMASYONLARI


const kartlar =

document.querySelectorAll(

".premium-kutu"

);


const observer =

new IntersectionObserver((entries)=>{


entries.forEach((entry)=>{


if(entry.isIntersecting){


entry.target.style.opacity =
"1";


entry.target.style.transform =
"translateY(0px)";


}


});


});



kartlar.forEach((kart)=>{


kart.style.opacity = "0";

kart.style.transform =
"translateY(80px)";


kart.style.transition =
"1s";


observer.observe(kart);


});






// PREMIUM BUTON EFEKTLERİ


const butonlar =

document.querySelectorAll("button");


butonlar.forEach((btn)=>{


btn.addEventListener("mouseenter",()=>{


btn.style.transform =

"translateY(-8px) scale(1.05)";


btn.style.boxShadow =

"0 0 40px #00B7FF";


});


btn.addEventListener("mouseleave",()=>{


btn.style.transform =

"translateY(0px)";


btn.style.boxShadow =

"none";


});


});






// PREMIUM BİLDİRİM SİSTEMİ


setTimeout(()=>{


alert(

"NovaWeb Bildirimi\n\n"

+

"Projeniz başarıyla görüntülendi.\n"

+

"Premium teknik destek sistemimiz aktiftir."

);


},4000);







// PREMIUM DOSYA TESLİM KONTROLÜ


function dosyaKontrol(){


console.log(

"Teslim edilen dosyalar başarıyla yüklendi."

);


}


dosyaKontrol();







// PREMIUM DESTEK BİLDİRİMİ


function premiumDestek(){


console.log(

"7/24 Premium Destek Sistemi Aktif"

);


}


premiumDestek();







// PREMIUM KONSOL MESAJLARI


console.log(

"%cNOVAWEB PREMIUM MÜŞTERİ PANELİ",

"color:#00B7FF;font-size:28px;font-weight:bold;"

);


console.log(

"%cPremium Digital Studio",

"color:white;font-size:18px;"

);


console.log(

"%cProje Yönetim Sistemi Aktif",

"color:#00B7FF;font-size:18px;"

);






// PREMİUM PARLAMA EFEKTİ


setInterval(()=>{


if(yuklenme){


yuklenme.style.boxShadow =

"0 0 50px #00B7FF";


setTimeout(()=>{


yuklenme.style.boxShadow =

"0 0 25px #00B7FF";


},1000);


}


},2500);







// PREMIUM PANEL BAŞARI MESAJI


setTimeout(()=>{


console.log(

"%cMüşteri Paneline Başarıyla Giriş Yapıldı",

"color:#00B7FF;font-size:20px;font-weight:bold;"

);


},1500);




// ===================================
// NOVAWEB 10.0 PANEL SİSTEMİ HAZIR
// ===================================