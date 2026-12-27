const R=document.documentElement,B=document.getElementById('mode');
function mode(m){R.dataset.theme=m;if(B)B.textContent=m==='dark'?'Light':'Dark';try{localStorage.setItem('pf-mode',m)}catch(e){}}
let s;try{s=localStorage.getItem('pf-mode')}catch(e){}
mode(s||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'));
if(B)B.onclick=()=>mode(R.dataset.theme==='dark'?'light':'dark');
R.classList.add('js');
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const t=e.target;t.classList.add('visible');
t.querySelectorAll('.skfill').forEach(f=>f.style.width=t.dataset.level+'%');t.querySelectorAll('.lfill').forEach(f=>f.style.width=f.dataset.w+'%');io.unobserve(t)}),{threshold:.1});
document.querySelectorAll('.reveal').forEach(e=>io.observe(e));
const sub=document.getElementById('subtitle');
if(sub){const p=['Tech Enthusiast','Open Source Lover','Linux Power User','CP Grinder'];let i=0;setInterval(()=>{sub.style.opacity=0;setTimeout(()=>{sub.textContent=p[i=(i+1)%p.length];sub.style.opacity=1},500)},2800)}
const box=document.getElementById('projects-list');
function el(t,c,x){const e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e}
function link(x,u){const a=el('a','',x);a.href=u;a.target='_blank';a.rel='noopener';return a}
if(box)fetch('https://api.github.com/users/tahmadim080/repos?sort=updated&per_page=100').then(r=>{if(!r.ok)throw 0;return r.json()}).then(d=>{
d=d.filter(r=>!r.fork).slice(0,+box.dataset.limit||100);box.textContent=d.length?'':'No public projects yet.';
d.forEach(r=>{const c=el('article','proj'),l=el('div','links');l.append(link('View code',r.html_url));if(/^https?:/.test(r.homepage||''))l.append(link('Live demo',r.homepage));
c.append(el('h3','',r.name),el('p','skdesc',r.description||'No description yet.'),el('p','meta',(r.language||'Mixed')+', '+r.stargazers_count+' stars'),l);box.append(c)})})
.catch(()=>{box.textContent='Projects could not be loaded. ';box.append(link('See them on GitHub','https://github.com/tahmadim080'))});
