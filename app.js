'use strict';
const $=id=>document.getElementById(id);
const pad=n=>String(n).padStart(2,'0');
const limaOffset=5*60*60*1000;
function nextSaturday(now){const local=new Date(now-limaOffset);const target=Date.UTC(local.getUTCFullYear(),local.getUTCMonth(),local.getUTCDate()+(6-local.getUTCDay()+7)%7,23)+limaOffset;return target>now?target:target+7*86400000}
const dateFormat=new Intl.DateTimeFormat('es-PE',{timeZone:'America/Lima',day:'numeric',month:'long'});
const monthFormat=new Intl.DateTimeFormat('es-PE',{timeZone:'America/Lima',month:'short'});
const dayFormat=new Intl.DateTimeFormat('es-PE',{timeZone:'America/Lima',day:'2-digit'});
const base=nextSaturday(Date.now());
const events=[
{name:'After Hours',genre:'house',dj:'VANTA',date:base,image:'1470229722913-7c0e2dbbafd3'},
{name:'Dark Frequency',genre:'techno',dj:'NOX',date:base+7*86400000,image:'1506157786151-b8491531f063'},
{name:'Neon Ritual',genre:'urban',dj:'LUNA V',date:base+14*86400000,image:'1501386761578-eac5c94b800a'}];
$('next-date').textContent=dateFormat.format(base)+' · 23:00 (Lima)';
function tick(){const remaining=Math.max(0,Math.floor((base-Date.now())/1000));$('days').textContent=pad(Math.floor(remaining/86400));$('hours').textContent=pad(Math.floor(remaining%86400/3600));$('minutes').textContent=pad(Math.floor(remaining%3600/60));$('seconds').textContent=pad(remaining%60)}
tick();setInterval(tick,1000);
function render(filter='all'){ $('event-list').innerHTML=events.filter(e=>filter==='all'||e.genre===filter).map(e=>'<article class="event"><div class="event-photo" style="background-image:linear-gradient(0deg,#100c1977,transparent),url(https://images.unsplash.com/photo-'+e.image+'?auto=format&fit=crop&w=900&q=80)"><span class="date"><b>'+dayFormat.format(e.date)+'</b>'+monthFormat.format(e.date).toUpperCase()+'</span></div><div class="event-copy"><span class="tag">'+e.genre.toUpperCase()+' / 23:00</span><h3>'+e.name.toUpperCase()+'</h3><p>DJ '+e.dj+' · Sesión ficticia</p><button class="btn event-book" data-index="'+events.indexOf(e)+'">Reservar mesa ↗</button></div></article>').join('')}
render();
document.querySelectorAll('.filter').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.filter').forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',String(x===b))});render(b.dataset.filter)}));
events.forEach((e,i)=>$('event-choice').add(new Option(e.name+' — '+dateFormat.format(e.date),i)));
$('event-list').addEventListener('click',e=>{const b=e.target.closest('.event-book');if(!b)return;$('event-choice').value=b.dataset.index;location.hash='vip';$('event-choice').focus()});
$('zone').addEventListener('change',()=>{$('price').textContent='S/ '+$('zone').value});
$('booking').addEventListener('submit',e=>{e.preventDefault();$('status').textContent='Simulación completada: '+events[Number($('event-choice').value)].name+' · S/ '+$('zone').value+'. No se envían datos ni se realiza ningún cobro.'});
$('menu').addEventListener('click',()=>{const open=$('nav').classList.toggle('open');$('menu').setAttribute('aria-expanded',String(open))});
$('nav').querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{$('nav').classList.remove('open');$('menu').setAttribute('aria-expanded','false')}));
document.querySelectorAll('.gallery button').forEach(b=>b.addEventListener('click',()=>{const img=b.querySelector('img');$('large').src=img.src;$('large').alt=img.alt;$('lightbox').showModal()}));
$('close').addEventListener('click',()=>$('lightbox').close());
$('lightbox').addEventListener('click',e=>{if(e.target===$('lightbox'))$('lightbox').close()});