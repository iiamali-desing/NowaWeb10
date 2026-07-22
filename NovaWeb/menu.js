// ================================
// NOVAWEB MOBİL MENÜ SİSTEMİ
// ================================


const menuBtn =
document.getElementById("menuBtn");


const menu =
document.getElementById("menu");



if(menuBtn){


menuBtn.addEventListener("click",()=>{


menu.classList.toggle("active");


});


}





// Menü linkine basınca kapat

document
.querySelectorAll(".menu a")
.forEach(link=>{


link.addEventListener("click",()=>{


menu.classList.remove("active");


});


});