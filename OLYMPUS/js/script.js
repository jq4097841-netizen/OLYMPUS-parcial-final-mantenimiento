'use strict';
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const menu = $('#menuToggle'), nav = $('#mainNav');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
$$('.filter-btn').forEach(b=>b.addEventListener('click',()=>{const c=b.dataset.filter;$$('.filter-btn').forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',String(x===b));});$$('.product-card').forEach(x=>x.hidden=c!=='todos'&&x.dataset.category!==c);$$('.catalog-category').forEach(x=>x.hidden=c!=='todos'&&x.dataset.section!==c);}));
$$('.faq-question').forEach(b=>b.addEventListener('click',()=>{const open=b.closest('.faq-item').classList.toggle('open');b.setAttribute('aria-expanded',String(open));}));
const whatsapp = message => window.open('https://wa.me/573245561213?text='+encodeURIComponent(message),'_blank','noopener,noreferrer');
$$('.order-button').forEach(b=>b.addEventListener('click',()=>{const card=b.closest('.product-card');whatsapp('Hola, OLYMPUS. Me interesa '+card.querySelector('h3').textContent+' ('+card.querySelector('strong').textContent+'). ¿Qué tallas tienen disponibles?');}));
$('#contactForm').addEventListener('submit',e=>{e.preventDefault();const f=e.currentTarget;if(!f.reportValidity())return;whatsapp('Hola, OLYMPUS.\nNombre: '+$('#name').value+'\nCorreo: '+$('#email').value+'\nMensaje: '+$('#message').value);});
const viewer=$('#photoViewer'), photo=$('#largePhoto');let gallery=[], index=0;
function show(){const b=gallery[index];const bg=getComputedStyle(b).backgroundImage;const match=bg.match(/^url\(["']?(.*?)["']?\)$/);if(!match)return;photo.src=match[1];photo.alt=b.dataset.caption||'';$('#photoCaption').textContent=photo.alt;}
$$('.zoom-photo').forEach(b=>b.addEventListener('click',()=>{gallery=[...b.closest('.barcelona-gallery').querySelectorAll('.zoom-photo')];index=gallery.indexOf(b);show();if(!viewer.open)viewer.showModal();}));
function move(n){if(gallery.length){index=(index+n+gallery.length)%gallery.length;show();}}
$('#closePhoto').addEventListener('click',()=>viewer.close());$('#prevPhoto').addEventListener('click',()=>move(-1));$('#nextPhoto').addEventListener('click',()=>move(1));viewer.addEventListener('click',e=>{if(e.target===viewer)viewer.close();});viewer.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')move(-1);if(e.key==='ArrowRight')move(1);});
$('#year').textContent=new Date().getFullYear();
