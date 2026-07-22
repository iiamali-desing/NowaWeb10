```javascript
// ===================================
// NOVAWEB PREMIUM DESTEK SİSTEMİ
// ===================================


// DESTEK FORMU

const destekButon =
document.getElementById("destekGonder");


if(destekButon){

destekButon.addEventListener("click",()=>{


const isim =
document
.getElementById("destekAd")
.value.trim();


const mail =
document
.getElementById("destekMail")
.value.trim();


const konu =
document
.getElementById("destekKonu")
.value;


const mesaj =
document
.getElementById("destekMesaj")
.value.trim();



// BOŞ ALAN KONTROLÜ

if(

isim === "" ||
mail === "" ||
mesaj === ""

){

alert(

"Lütfen tüm alanları doldurunuz."

);

return;

}



// E-POSTA KONTROLÜ

if(

!mail.includes("@") ||
!mail.includes(".")

){

alert(

"Lütfen geçerli bir e-posta adresi giriniz."

);

return;

}



// DESTEK KONUSU KONTROLÜ

if(

konu === "Destek Konusunu Seçiniz"

){

alert(

"Lütfen bir destek konusu seçiniz."

);

return;

}



// KARAKTER KONTROLÜ

if(

mesaj.length < 15

){

alert(

"Lütfen destek talebinizi daha detaylı açıklayınız."

);

return;

}



// DESTEK NUMARASI OLUŞTURMA

let destekNo =

Math.floor(

100000 + Math.random() * 900000

);



// BAŞARILI MESAJ

alert(

"DESTEK TALEBİNİZ BAŞARIYLA OLUŞTURULDU.\n\n"

+

"Destek Numaranız : NW-"

+

destekNo

+

"\n\n"

+

"NovaWeb destek ekibi en kısa sürede sizinle iletişime geçecektir."

);



// FORMU TEMİZLE

document
.getElementById("destekAd")
.value = "";


document
.getElementById("destekMail")
.value = "";


document
.getElementById("destekMesaj")
.value = "";


document
.getElementById("destekKonu")
.selectedIndex = 0;



});


}





// PREMIUM INPUT EFEKTİ

document

.querySelectorAll(

"input,textarea,select"

)

.forEach((input)=>{


input.addEventListener("focus",()=>{


input.style.boxShadow =

"0 0 25px #00B7FF";


});


input.addEventListener("blur",()=>{


input.style.boxShadow =

"none";


});


});





// PREMIUM BUTON EFEKTİ

document

.querySelectorAll("button")

.forEach((btn)=>{


btn.addEventListener("mouseenter",()=>{


btn.style.transform =

"translateY(-8px) scale(1.03)";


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





// TEXTAREA KARAKTER SINIRI

const mesajKutusu =

document.getElementById("destekMesaj");


if(mesajKutusu){


mesajKutusu.addEventListener("input",()=>{


if(

mesajKutusu.value.length >1000

){

mesajKutusu.value =

mesajKutusu.value.slice(0,1000);


}


});


}





// SAYFA YÜKLENME ANİMASYONU

window.addEventListener("load",()=>{


document.body.style.opacity = "0";


setTimeout(()=>{


document.body.style.transition =

"1s";


document.body.style.opacity = "1";


},300);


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





// PREMIUM BİLDİRİM

setTimeout(()=>{


console.log(

"%cNOVAWEB PREMIUM SUPPORT CENTER",

"color:#00B7FF;font-size:28px;font-weight:bold;"

);


console.log(

"%c7/24 Teknik Destek Sistemi Aktif",

"color:white;font-size:18px;"

);


console.log(

"%cPremium Destek Hizmetleri Aktif",

"color:#00B7FF;font-size:18px;"

);


},500);




// ===================================
// NOVAWEB PREMIUM DESTEK SİSTEMİ HAZIR
// ===================================
```
