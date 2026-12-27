const out=document.getElementById('out'),cmd=document.getElementById('cmd'),hist=[];let at=0;
const repos=fetch('https://api.github.com/users/tahmadim080/repos?sort=updated&per_page=100').then(r=>{if(!r.ok)throw 0;return r.json()}).then(d=>d.filter(r=>!r.fork)).catch(()=>null);
const links=[['GitHub','/github'],['LinkedIn','/linkedin'],['Discord','/discord'],['Facebook','/facebook'],['Codeforces','/codeforces'],['Email','mailto:me@tahmadim.tech']];
function print(text,url){const d=document.createElement('div');d.className=text.startsWith('~>')?'cmdline':/^(fish|cd):/.test(text)?'err':'';if(url){const a=document.createElement('a');a.href=url;a.textContent=text;d.append(a)}else d.textContent=text;out.append(d);out.parentElement.scrollTop=1e9}
async function run(raw){
const line=raw.trim()||'--help',low=line.toLowerCase();hist.push(line);at=hist.length;print('~> '+line);
if(['--help','help'].includes(low))print('whoami            about me (also: who am i)\nls                list my projects\ncd <project>      open a project\ncat contacts.txt  show where to reach me\nclear             clear the screen\n--help            show this list');
else if(['whoami','who am i'].includes(low))print("Hey! I’m TahmAdim, a passionate BSc CSE student. I love building things, breaking things, and figuring out how everything works under the hood.\n\nMy journey with Linux started back in 2019 and it changed everything. Since then I’ve distro-hopped through 80+ distributions, from Arch to Gentoo to NixOS, always chasing the perfect setup.\n\nI’m deeply interested in AI and have built vast knowledge in it. Currently grinding C++ for competitive programming while juggling university and late-night Genshin Impact sessions.\n\nBased in Bangladesh, dreaming globally, building daily.");
else if(low==='cat contacts.txt')links.forEach(l=>print(l[0],l[1]));
else if(low==='clear')out.textContent='';
else if(low==='ls'||low==='cd'||low.startsWith('cd ')){
const d=await repos;
if(!d){print('Could not load projects. Open GitHub instead','https://github.com/tahmadim080');return}
const name=low.slice(3).trim().replace(/\/$/,'');
if(low==='ls'){d.forEach(r=>print(r.name+'/',r.html_url));print(d.length?'Type cd <name> to open one.':'No public projects yet.')}
else if(!name||name==='~'||name==='..')print('Type ls to see project names.');
else{const r=d.find(r=>r.name.toLowerCase()===name);if(r)location.href=r.html_url;else print('cd: no project called '+name+'. Try ls.')}}
else print('fish: Unknown command: '+line+'. Try --help.')}
const ghost=document.getElementById('ghost'),curs=document.querySelectorAll('.cur'),term=document.getElementById('term');let names=[],tip='';
repos.then(d=>{names=(d||[]).map(r=>'cd '+r.name);draw()});
function draw(){const v=cmd.value,l=v.toLowerCase();
const all=[...hist].reverse().concat(['--help','whoami','who am i','ls','cat contacts.txt','clear'],names);
tip=v?all.find(c=>c.length>v.length&&c.toLowerCase().startsWith(l))||'':'--help';
const b=document.createElement('b');b.textContent=v;ghost.replaceChildren(b,tip.slice(v.length));place()}
function place(){requestAnimationFrame(()=>{const i=cmd.getBoundingClientRect(),t=term.getBoundingClientRect(),o=out.parentElement.getBoundingClientRect(),c=document.createElement('canvas').getContext('2d');
c.font="16px 'JetBrains Mono',monospace";const x=Math.min(c.measureText(cmd.value.slice(0,cmd.selectionStart)).width-cmd.scrollLeft,i.width-9),y=i.top+6;
curs.forEach(k=>{k.style.transform='translate('+(i.left-t.left+x-1)+'px,'+(y-t.top-1)+'px)';k.style.visibility=y>o.top&&y<o.bottom-12?'':'hidden'})})}
cmd.addEventListener('input',draw);['keyup','click','focus','scroll'].forEach(n=>cmd.addEventListener(n,place));
let idle;function snap(){term.classList.add('still');place();clearTimeout(idle);idle=setTimeout(()=>term.classList.remove('still'),150)}
out.parentElement.addEventListener('scroll',snap);addEventListener('scroll',snap,{passive:true});addEventListener('resize',place);document.fonts.ready.then(place);
cmd.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key.startsWith('Arrow'))setTimeout(draw)});
cmd.onkeydown=e=>{
if(e.key==='Enter'){run(cmd.value).then(draw);cmd.value=''}
else if(['Tab','ArrowRight','End'].includes(e.key)&&!e.shiftKey&&tip.length>cmd.value.length&&cmd.selectionStart===cmd.value.length){e.preventDefault();cmd.value=tip;draw()}
else if(e.key==='ArrowUp'||e.key==='ArrowDown'){e.preventDefault();at=Math.max(0,Math.min(hist.length,at+(e.key==='ArrowUp'?-1:1)));cmd.value=hist[at]||''}};
document.querySelectorAll('.chips button').forEach(b=>b.onclick=()=>run(b.textContent).then(draw));
print('Welcome. Press Enter to run --help.');
draw();if(matchMedia('(pointer:fine)').matches)cmd.focus();
