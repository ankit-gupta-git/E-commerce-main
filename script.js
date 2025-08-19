let toogleButton = document.querySelector("#menu");
let navbar = document.querySelector(".nav_sec-2");

let flag = 0;
toogleButton.addEventListener("click",function(){
    if(flag == 0){
        navbar.style.visibility = "visible";
        flag = 1;
    } else{
        navbar.style.visibility = "hidden";
        flag=0;
    }
})

if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/service-worker.js').then(registration => {
        console.log('Service Worker registered with scope:', registration.scope);
      }, err => {
        console.log('Service Worker registration failed:', err);
      });
    });
  }
  