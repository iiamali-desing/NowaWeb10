```javascript
// ====================================
// NOVAWEB PREMIUM DOWNLOAD CENTER
// ====================================


// SAYFA ANİMASYONU

window.addEventListener("load",()=>{


document.body.style.opacity = "0";


setTimeout(()=>{


document.body.style.transition = "1s";


document.body.style.opacity = "1";


},300);


});




// PREMIUM İNDİRME BUTONU


const buton =

document.querySelector("button");


if(buton){


buton.addEventListener("click",()=>{


alert(

"Dosyalarınız indirilmeye hazır.\n\n"

+

"Gerçek projelerde teslim edilen dosyalar bu alandan görüntülenecektir."

);


});


}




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





// PREMIUM KONSOL MESAJLARI


console.log(

"%cNOVAWEB DOWNLOAD CENTER",

"color:#00B7FF;font-size:28px;font-weight:bold;"

);


console.log(

"%cPremium Dosya Teslim Sistemi Aktif",

"color:white;font-size:18px;"

);




// PREMIUM BUTON EFEKTLERİ


document
.querySelectorAll("button")
.forEach((btn)=>{


btn.addEventListener("mouseenter",()=>{


btn.style.transform =

"translateY(-8px) scale(1.04)";


});


btn.addEventListener("mouseleave",()=>{


btn.style.transform =

"translateY(0px)";


});


});


// ====================================
// NOVAWEB DOWNLOAD CENTER HAZIR
// ====================================
```
