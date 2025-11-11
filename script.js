// script.js - menu, page transitions and reveal on scroll
document.addEventListener('DOMContentLoaded', function(){
  // Mobile menu toggle
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-links');
  if(toggle && nav){
    toggle.addEventListener('click', () => nav.classList.toggle('show'));
  }

  // Fade-in on scroll for .fade-in elements
  const faders = Array.from(document.querySelectorAll('.fade-in'));
  const onScroll = () => {
    faders.forEach(el => {
      const rect = el.getBoundingClientRect();
      if(rect.top < window.innerHeight - 80) el.classList.add('visible');
    });
  };
  onScroll();
  window.addEventListener('scroll', onScroll);
  window.addEventListener('resize', onScroll);

  // Page link transition: fade out current page before navigating
  const links = Array.from(document.querySelectorAll('a.nav-link, a.btn'));
  links.forEach(a=>{
    // only internal links
    if(!a.href) return;
    try{
      const url = new URL(a.href, location.href);
      if(url.origin !== location.origin) return;
      if(a.classList.contains('no-transition')) return;
      a.addEventListener('click', function(e){
        const href = a.getAttribute('href');
        if(!href || href.startsWith('#')) return;
        e.preventDefault();
        document.body.classList.add('page--exiting');
        setTimeout(()=>{ location.href = href; }, 380);
      });
    }catch(err){}
  });

  // Prevent double submissions on contact form (if used)
  const forms = document.querySelectorAll('form');
  forms.forEach(f=>{
    f.addEventListener('submit', (e)=>{
      const btn = f.querySelector('button[type="submit"]');
      if(btn){ btn.disabled = true; btn.textContent = 'Envoi...'; }
    });
  });
});
// Animation effet dactylographie du slogan
const text = "Mots Flash – Miroir de L'afrique.";
const typing = document.getElementById("typing");
let i = 0;
function typeEffect() {
  if (i < text.length) {
    typing.innerHTML += text.charAt(i);
    i++;
    setTimeout(typeEffect, 80);
  }
}
window.onload = typeEffect;

