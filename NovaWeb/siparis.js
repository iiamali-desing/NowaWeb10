// ===================================
// NOVAWEB 10.0 PREMIUM SİPARİŞ SİSTEMİ
// ===================================


// AD SOYAD KONTROLÜ

const isim = document.getElementById("isim");

if(isim){

isim.addEventListener("input",()=>{

isim.value = isim.value.replace(/[^a-zA-ZğüşıöçĞÜŞİÖÇ\s]/g,'');

});

}



// TELEFON KONTROLÜ


const telefon =
document.getElementById("telefon");


if(telefon){


telefon.addEventListener("input",()=>{


telefon.value =

telefon.value.replace(/\D/g,'');


if(telefon.value.length >11){

telefon.value =
telefon.value.slice(0,11);

}


});


}



// E-POSTA KONTROLÜ


const eposta =
document.getElementById("eposta");


if(eposta){


eposta.addEventListener("blur",()=>{


if(


!eposta.value.includes("@") ||

!eposta.value.includes(".")


){

alert(

"Lütfen geçerli bir e-posta adresi giriniz."

);


}


});


}





// PREMIUM INPUT EFEKTİ


const inputlar =

document.querySelectorAll(

"input,textarea,select"

);


inputlar.forEach((input)=>{


input.addEventListener("focus",()=>{


input.style.boxShadow =

"0 0 25px #00B7FF";


});


input.addEventListener("blur",()=>{


input.style.boxShadow =

"none";


});


});







// OTOMATİK SİPARİŞ NUMARASI


function siparisNoOlustur(){


let sayi =

Math.floor(

10000 + Math.random()*90000

);


return "NW-2026-" + sayi;


}






// PREMIUM BAŞARI BİLDİRİMİ


function basariliSiparis(){


let siparisNo =

siparisNoOlustur();


alert(

"Siparişiniz başarıyla oluşturuldu.\n\n"

+

"Sipariş Numaranız : "

+

siparisNo

+

"\n\nNovaWeb ekibi en kısa sürede sizinle iletişime geçecektir."

);


}







// SİPARİŞ OLUŞTUR BUTONU


const butonlar =

document.querySelectorAll("button");


if(butonlar.length >0){


butonlar[0]

.addEventListener("click",(e)=>{


e.preventDefault();



if(

isim.value.trim()=="" ||

eposta.value.trim()=="" ||

telefon.value.trim()==""

){

alert(

"Lütfen zorunlu alanları doldurunuz."

);


return;

}



if(telefon.value.length !=11){


alert(

"Telefon numarası 11 haneli olmalıdır."

);


return;


}


basariliSiparis();



});


}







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







// TEXTAREA KARAKTER SAYACI


const aciklama =

document.getElementById("aciklama");


if(aciklama){


aciklama.addEventListener("input",()=>{


if(

aciklama.value.length >1500

){

aciklama.value =

aciklama.value.slice(0,1500);

}


});


}






// PREMIUM KONSOL MESAJI


console.log(

"%cNOVAWEB PREMIUM SİPARİŞ SİSTEMİ",

"color:#00B7FF;font-size:25px;font-weight:bold;"

);



console.log(

"%cSipariş Sistemi Aktif",

"color:white;font-size:18px;"

);




// YÜKLENME ANİMASYONU


window.addEventListener("load",()=>{


document.body.style.opacity = "0";


setTimeout(()=>{


document.body.style.transition = "1s";


document.body.style.opacity = "1";


},300);


});



// PREMIUM HOVER EFEKTİ


document

.querySelectorAll("button")

.forEach((btn)=>{


btn.addEventListener("mouseenter",()=>{


btn.style.transform =

"translateY(-8px) scale(1.03)";


});


btn.addEventListener("mouseleave",()=>{


btn.style.transform =

"translateY(0px)";


});


});
