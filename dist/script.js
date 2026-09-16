const menu=document.querySelector('.menu-toggle'),nav=document.querySelector('#nav');
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}
menu.addEventListener('click',()=>menu.setAttribute('aria-expanded',String(nav.classList.toggle('open'))));
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('click',e=>{if(!e.target.closest('.header'))closeMenu();});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});

/* ---- Dark mode toggle ---- */
const darkToggle=document.getElementById('dark-toggle');
function applyTheme(dark){
  document.documentElement.setAttribute('data-theme',dark?'dark':'');
  if(darkToggle){
    darkToggle.querySelector('span').textContent=dark?'☀️':'🌙';
    darkToggle.setAttribute('aria-label',dark?'Cambiar a modo claro':'Cambiar a modo oscuro');
  }
}
const prefersDark=matchMedia('(prefers-color-scheme: dark)');
const storedTheme=localStorage.getItem('tecsolmec-theme');
applyTheme(storedTheme==='dark'||(storedTheme===null&&prefersDark.matches));
if(darkToggle){
  darkToggle.addEventListener('click',()=>{
    const isDark=document.documentElement.getAttribute('data-theme')==='dark';
    const next=!isDark;
    applyTheme(next);
    localStorage.setItem('tecsolmec-theme',next?'dark':'light');
  });
}

const heroImage=document.querySelector('.hero-visual > img');
const slides=[
['assets/taller.jpeg','Operario trabajando con amoladora sobre una estructura metálica','Preparación de estructuras.\nEl proyecto empieza en el taller.','46% 45%'],
['assets/montaje.jpeg','Grúa y personal preparando una maniobra industrial','Montaje e intervención en campo.\nDel taller a la operación.','50% 40%'],
['assets/contenedor.jpeg','Conjunto metálico rojo dentro de un contenedor','Estructuras, uniones y mecanismos.\nSoluciones que toman forma.','50% 45%']
];
document.querySelectorAll('[data-hero]').forEach(button=>button.addEventListener('click',()=>{
 if(button.getAttribute('aria-pressed')==='true')return;
 const i=Number(button.dataset.hero),s=slides[i];heroImage.src=s[0];heroImage.alt=s[1];heroImage.style.objectPosition=s[3];
 document.querySelector('.hero-visual figcaption p').textContent=s[2];document.querySelector('.image-index > span').textContent='/ 0'+(i+1);
 document.querySelectorAll('[data-hero]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
 if(!reducedMotion.matches)heroImage.animate([{opacity:.35,transform:'scale(1.035)'},{opacity:1,transform:'scale(1)'}],{duration:500,easing:'ease-out'});
}));
const cards=[...document.querySelectorAll('.project-card')];
document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{
 document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
 cards.forEach(c=>{c.hidden=button.dataset.filter!=='all'&&c.dataset.category!==button.dataset.filter;if(!c.hidden)c.classList.add('visible');});
 document.querySelector('#project-count').textContent=cards.filter(c=>!c.hidden).length+' trabajos para explorar';
}));
const dialog=document.querySelector('#photo-dialog');let currentIndex=0;
function showPhoto(index){
 currentIndex=(index+cards.length)%cards.length;const card=cards[currentIndex],image=card.querySelector('img');
 document.querySelector('#dialog-image').src=image.src;document.querySelector('#dialog-image').alt=image.alt;
 document.querySelector('#dialog-title').textContent=card.querySelector('h3').textContent;
 document.querySelector('#dialog-description').textContent=card.querySelector(':scope > p').textContent;
 document.querySelector('#gallery-count').textContent=(currentIndex+1)+' / '+cards.length;
}
document.querySelectorAll('[data-project]').forEach(b=>b.addEventListener('click',()=>{showPhoto(Number(b.dataset.project));dialog.showModal();document.body.classList.add('modal-open');}));
document.querySelector('.gallery-prev').addEventListener('click',()=>showPhoto(currentIndex-1));
document.querySelector('.gallery-next').addEventListener('click',()=>showPhoto(currentIndex+1));
dialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();showPhoto(currentIndex-1);}if(e.key==='ArrowRight'){e.preventDefault();showPhoto(currentIndex+1);}});
document.querySelector('.close-dialog').addEventListener('click',()=>dialog.close());
dialog.addEventListener('close',()=>document.body.classList.remove('modal-open'));
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
if('IntersectionObserver' in window&&!reducedMotion.matches){
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target);}}),{threshold:.08});
 document.querySelectorAll('.section-heading,.services article,.project-card,.about > div,.contact').forEach((el,i)=>{el.classList.add('reveal');el.style.setProperty('--delay',(i%4)*65+'ms');observer.observe(el);});
 reducedMotion.addEventListener('change',e=>{if(e.matches)document.querySelectorAll('.reveal').forEach(el=>el.classList.add('visible'));});
}
const sections=[...document.querySelectorAll('main > section[id]')];let scheduled=false;
function updateScroll(){
 const max=document.documentElement.scrollHeight-innerHeight;document.querySelector('.reading-progress').style.transform='scaleX('+(max>0?scrollY/max:0)+')';
 document.querySelector('.header').classList.toggle('scrolled',scrollY>30);let current='inicio';sections.forEach(s=>{if(s.getBoundingClientRect().top<180)current=s.id;});
 nav.querySelectorAll('a').forEach(a=>{if(a.hash==='#'+current)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});scheduled=false;
}
addEventListener('scroll',()=>{if(!scheduled){scheduled=true;requestAnimationFrame(updateScroll);}},{passive:true});addEventListener('resize',updateScroll);updateScroll();
