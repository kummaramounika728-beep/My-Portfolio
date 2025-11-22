let menu=document.querySelector(`#menu-icon`);
let nav=document.querySelector(`.navbar`);

menu.onclick =() => {
   menu.classList.toggle(`bx-x`);
   nav.classList.toggle(`active`);
}
window.onscroll = () =>{
   menu.classList.remove(`bx-x`);
   nav.classList.remove(`active`);
}
const typed = new Typed('.multiple-text', {
      strings: ['Frontened Developer.', 'Backend Developer.', ' SQL Database.'],
      typeSpeed: 80,
      backSpeed:80,
      backDelay:1200,
      loop:true,
});