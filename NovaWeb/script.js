// ====================================
// NOVAWEB 10.0 PREMIUM SCRIPT
// ====================================


// PREMIUM LOADING SCREEN

window.addEventListener("load", () => {

    setTimeout(() => {

        const loadingScreen =
            document.querySelector(".loading-screen");

        if (loadingScreen) {

            loadingScreen.style.transition = "1s";
            loadingScreen.style.opacity = "0";

            setTimeout(() => {

                loadingScreen.style.display = "none";

            }, 1000);

        }

    }, 2000);

});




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




// SAYFA İLERLEME ÇUBUĞU


window.addEventListener("scroll", () => {

    const scrollTop =
    document.documentElement.scrollTop;

    const yukseklik =

    document.documentElement.scrollHeight -

    document.documentElement.clientHeight;


    const yuzde =

    (scrollTop / yukseklik) * 100;


    const scrollBar =
    document.querySelector(".scroll-bar");


    if (scrollBar) {

        scrollBar.style.width =
        yuzde + "%";

    }

});





// PREMIUM SAYFA GEÇİŞLERİ


const linkler =
document.querySelectorAll("a");


linkler.forEach((link) => {


    link.addEventListener("click", (e) => {


        const hedef =
        link.getAttribute("href");


        if (

            hedef &&
            !hedef.startsWith("#")

        ) {


            e.preventDefault();


            const gecis =
            document.querySelector(".page-transition");


            if (gecis) {

                gecis.classList.add("active");

            }


            setTimeout(() => {

                window.location.href =
                hedef;

            }, 900);


        }


    });


});






// PREMIUM KART ANİMASYONU


const kartlar =

document.querySelectorAll(

".kart,.hizmet-kart"

);



const observer =

new IntersectionObserver((entries) => {


    entries.forEach((entry) => {


        if (entry.isIntersecting) {

            entry.target.style.opacity =
            "1";


            entry.target.style.transform =
            "translateY(0px)";

        }


    });


});



kartlar.forEach((kart) => {


    kart.style.opacity = "0";

    kart.style.transform =
    "translateY(100px)";


    kart.style.transition =
    "1s";


    observer.observe(kart);


});






// PREMIUM BUTTON EFEKTİ


const butonlar =
document.querySelectorAll("button");


butonlar.forEach((btn) => {


    btn.addEventListener("mouseenter", () => {


        btn.style.boxShadow =

        "0 0 50px #00B7FF";


    });


    btn.addEventListener("mouseleave", () => {


        btn.style.boxShadow =
        "none";


    });


});







// PREMIUM BLUR EFEKTİ


window.addEventListener("scroll", () => {


    const scroll =
    window.scrollY;


    document

    .querySelectorAll(".blur")

    .forEach((efekt) => {


        efekt.style.transform =

        `translateY(${scroll * 0.15}px)`;


    });


});






// LOGO PARLAMA EFEKTİ


const logo =
document.querySelector(".logo");


if (logo) {


    setInterval(() => {


        logo.style.transition = ".8s";


        logo.style.textShadow =

        "0 0 50px #00B7FF";


        setTimeout(() => {


            logo.style.textShadow =

            "0 0 15px #00B7FF";


        },700);


    },3000);


}






// PREMIUM SCROLL ANİMASYONU


const bolumler =

document.querySelectorAll(

".hero,.premium,.son"

);


const observer2 =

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



bolumler.forEach((bolum)=>{


    bolum.style.opacity = "0";


    bolum.style.transform =
    "translateY(80px)";


    bolum.style.transition =
    "1s";


    observer2.observe(bolum);


});






// PREMIUM KONSOL MESAJI


console.log(

"%cNOVAWEB 10.0 AKTİF",

"color:#00B7FF;font-size:25px;font-weight:bold;"

);


console.log(

"%cPremium Digital Studio",

"color:white;font-size:18px;"

);
// PREMIUM SAYAÇLAR


function sayac(id,sayi){


let sayac = 0;


const element =

document.getElementById(id);



if(!element){

return;

}



const interval = setInterval(()=>{


sayac++;


element.innerHTML =

sayac + "+";


if(sayac >= sayi){

clearInterval(interval);

}


},30);



}



sayac("siparisSayisi",250);

sayac("projeSayisi",175);

sayac("musteriSayisi",140);

sayac("destekSayisi",500);