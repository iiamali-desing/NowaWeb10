```javascript
// ====================================
// NOVAWEB PREMIUM BİLDİRİM MERKEZİ
// ====================================


// SAYFA AÇILIŞ ANİMASYONU

window.addEventListener("load",()=>{

document.body.style.opacity = "0";

setTimeout(()=>{

document.body.style.transition = "1s";

document.body.style.opacity = "1";

},300);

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

alert(

"NovaWeb Bildirim Merkezi Aktif.\n\n"

+

"Yeni proje güncellemeleriniz başarıyla yüklendi."

);


},2000);






// KONSOL MESAJLARI

console.log(

"%cNOVAWEB NOTIFICATION CENTER",

"color:#00B7FF;font-size:28px;font-weight:bold;"

);


console.log(

"%cPremium Bildirim Sistemi Aktif",

"color:white;font-size:18px;"

);


console.log(

"%cProje Güncellemeleri Başarıyla Yüklendi",

"color:#00B7FF;font-size:18px;"

);


// ====================================
// NOVAWEB BİLDİRİM MERKEZİ HAZIR
// ====================================
```
