// ===================================
// NOVAWEB 10.0 PREMIUM ADMİN SİSTEMİ
// ===================================


// SAYFA AÇILIŞ ANİMASYONU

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


document.addEventListener("mousemove",(e)=>{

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






// TAMAMLANMA YÜZDESİ


const yuzde =
document.getElementById("yuzde");


const yuzdeYazi =
document.getElementById("yuzdeYazi");


if(yuzde){


yuzde.addEventListener("input",()=>{


yuzdeYazi.innerHTML =

`%${yuzde.value} Tamamlandı`;


});


}






// PROJEYİ GÜNCELLE


const guncelle =
document.getElementById("guncelle");


if(guncelle){


guncelle.addEventListener("click",()=>{


const siparisNo =

document
.getElementById("adminSiparisNo")
.value;


const musteri =

document
.getElementById("adminMusteri")
.value;


const durum =

document
.getElementById("adminDurum")
.value;



if(

siparisNo == "" ||

musteri == ""

){

alert(

"Lütfen gerekli alanları doldurunuz."

);

return;


}



alert(

"PROJE GÜNCELLENDİ\n\n"

+

"Müşteri : "

+

musteri

+

"\n\nSipariş No : "

+

siparisNo

+

"\n\nDurum : "

+

durum

+

"\n\nTamamlanma : %"

+

yuzde.value

);


});


}







// PROJEYİ TESLİM ET


const teslim =
document.getElementById("teslim");


if(teslim){


teslim.addEventListener("click",()=>{


alert(

"PROJE BAŞARIYLA TESLİM EDİLDİ.\n\n"

+

"Dosya teslim sistemi aktifleştirildi."

);


});


}







// PREMIUM KART ANİMASYONU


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


kart.style.opacity =
"0";


kart.style.transform =
"translateY(80px)";


kart.style.transition =
"1s";


observer.observe(kart);


});








// PREMIUM BUTON EFEKTLERİ


document
.querySelectorAll("button")
.forEach((btn)=>{


btn.addEventListener("mouseenter",()=>{


btn.style.transform =

"translateY(-8px) scale(1.04)";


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







// BİLDİRİM SİSTEMİ


const bildirim =

document.getElementById("bildirim");


if(bildirim){


bildirim.addEventListener("input",()=>{


if(

bildirim.value.length >500

){

bildirim.value =

bildirim.value.slice(0,500);

}


});


}







// PREMIUM YÖNETİM BİLDİRİMİ


setTimeout(()=>{


alert(

"NovaWeb Yönetim Sistemine Başarıyla Giriş Yapıldı."

);


},2500);








// PREMIUM KONSOL MESAJLARI


console.log(

"%cNOVAWEB ADMİN PANELİ",

"color:#00B7FF;font-size:28px;font-weight:bold;"

);


console.log(

"%cPremium Yönetim Sistemi Aktif",

"color:white;font-size:18px;"

);


console.log(

"%cSipariş Yönetimi Aktif",

"color:#00B7FF;font-size:18px;"

);







// PREMIUM PARLAMA EFEKTİ


setInterval(()=>{


document
.querySelectorAll("button")
.forEach((btn)=>{


btn.style.transition = ".5s";


btn.style.boxShadow =

"0 0 20px #00B7FF";


setTimeout(()=>{


btn.style.boxShadow =

"none";


},800);


});


},5000);




// ===================================
// NOVAWEB 10.0 ADMİN PANELİ HAZIR
// ===================================