```javascript
// ==================================
// NOVAWEB PREMIUM GİRİŞ SİSTEMİ
// ==================================



// MÜŞTERİ GİRİŞİ

const musteriGiris =

document.getElementById("musteriGiris");


if(musteriGiris){


musteriGiris.addEventListener("click",()=>{


const mail =

document
.getElementById("musteriMail")
.value;


const sifre =

document
.getElementById("musteriSifre")
.value;



if(

mail=="" ||

sifre==""

){

alert(

"Lütfen tüm alanları doldurunuz."

);

return;

}



alert(

"Giriş başarılı.\n\n"

+

"Müşteri paneline yönlendiriliyorsunuz."

);


setTimeout(()=>{


window.location.href =

"panel.html";


},1000);



});


}





// ADMİN GİRİŞİ


const adminGiris =

document.getElementById("adminGiris");


if(adminGiris){


adminGiris.addEventListener("click",()=>{


const kullanici =

document
.getElementById("adminKullanici")
.value;


const sifre =

document
.getElementById("adminSifre")
.value;



if(

kullanici=="" ||

sifre==""

){

alert(

"Lütfen tüm alanları doldurunuz."

);

return;

}



alert(

"Admin paneline giriş yapıldı."

);


setTimeout(()=>{


window.location.href =

"admin.html";


},1000);


});


}




// PREMIUM GİRİŞ ANİMASYONU


window.addEventListener("load",()=>{


document.body.style.opacity="0";


setTimeout(()=>{


document.body.style.transition="1s";


document.body.style.opacity="1";


},300);


});




// PREMIUM KONSOL MESAJI


console.log(

"%cNOVAWEB LOGIN SYSTEM AKTİF",

"color:#00B7FF;font-size:25px;font-weight:bold;"

);
```
