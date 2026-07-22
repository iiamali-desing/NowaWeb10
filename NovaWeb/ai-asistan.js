// ===================================
// NOVAWEB AI PROJE ASİSTANI
// ===================================


const buton = 
document.getElementById("aiOlustur");


const mesaj =
document.getElementById("aiMesaj");


const sonuc =
document.getElementById("aiSonuc");




if(buton){


buton.addEventListener("click",()=>{


let proje = mesaj.value.trim();



if(proje === ""){


alert(
"Lütfen projenizi açıklayın."
);


return;


}




let cevap = "";



if(

proje.toLowerCase().includes("restoran") ||

proje.toLowerCase().includes("yemek")

){


cevap =

"Restoran projesi için önerimiz:\n\n" +

"✓ Online Menü\n" +

"✓ Sipariş Sistemi\n" +

"✓ Rezervasyon Sistemi\n" +

"✓ Mobil Uyumlu Tasarım\n" +

"✓ Google Harita Entegrasyonu";


}



else if(

proje.toLowerCase().includes("e-ticaret") ||

proje.toLowerCase().includes("mağaza")

){


cevap =

"E-Ticaret projesi için önerimiz:\n\n" +

"✓ Ürün Yönetimi\n" +

"✓ Sepet Sistemi\n" +

"✓ Ödeme Sistemi\n" +

"✓ Sipariş Takibi\n" +

"✓ Admin Paneli";


}



else if(

proje.toLowerCase().includes("blog")

){


cevap =

"Blog sitesi için önerimiz:\n\n" +

"✓ Yazı Yönetimi\n" +

"✓ Kategori Sistemi\n" +

"✓ SEO Ayarları\n" +

"✓ Yazar Paneli";


}



else{


cevap =

"Projeniz için önerimiz:\n\n" +

"✓ Premium Tasarım\n" +

"✓ Mobil Uyum\n" +

"✓ Yönetim Paneli\n" +

"✓ Güvenlik Sistemi\n" +

"✓ SEO Optimizasyonu\n\n" +

"NovaWeb ekibi bu projeyi özel olarak geliştirebilir.";


}




sonuc.innerHTML =

cevap.replace(/\n/g,"<br>");



});


}




console.log(

"%cNOVAWEB AI PROJE ASİSTANI AKTİF",

"color:#00B7FF;font-size:25px;font-weight:bold;"

);