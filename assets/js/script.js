'use strict';
// navbar
const $navbar=document.querySelector("[data-navbar]");
const $navtoggler=document.querySelector("[data-nav-toggler]");
$navtoggler.addEventListener("click",()=>$navbar.classList.toggle("active"));
//header scroll


// navbarlinks


// const $navli=document.querySelectorAll("[data-navli]")
// const $navlinks=document.querySelectorAll(".navbarlink");

// $navlinks.forEach($navlink => {
//     $navlink.addEventListener("click",()=>$navlink.classList.toggle("active"));
    
// });





///////
const $header=document.querySelector("[data-header]");

window.addEventListener("scroll",e=>{
    $header.classList[window.scrollY>50?"add":"remove"]("active")
});

const $toggleBtns=document.querySelectorAll(".fav-btn");

$toggleBtns.forEach($toggleBtn => {
    $toggleBtn.addEventListener("click",()=>{
        $toggleBtn.classList.toggle("active");
    });
});

