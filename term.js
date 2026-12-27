const out=document.getElementById('out'),cmd=document.getElementById('cmd'),hist=[];let at=0;
const repos=fetch('https://api.github.com/users/tahmadim080/repos?sort=updated&per_page=100').then(r=>{if(!r.ok)throw 0;return r.json()}).then(d=>d.filter(r=>!r.fork)).catch(()=>null);
const links=[['GitHub','/github'],['LinkedIn','/linkedin'],['Discord','/discord'],['Facebook','/facebook'],['Codeforces','/codeforces'],['Email','mailto:me@tahmadim.tech']];
function print(text,url){const d=document.createElement('div');d.className=text.startsWith('~>')?'cmdline':/^(fish|cd):/.test(text)?'err':'';if(url){const a=document.createElement('a');a.href=url;a.textContent=text;d.append(a)}else d.textContent=text;out.append(d);out.parentElement.scrollTop=1e9}
async function run(raw){
const line=raw.trim()||'--help',low=line.toLowerCase();hist.push(line);at=hist.length;print('~> '+line);
if(['--help','help'].includes(low))print('fetch             who I am\ntop               time and weather in Demra, Dhaka\nlight             switch to the light theme\ndark              switch to the dark theme\nls                list my projects\ncd <project>      open a project\ntouch             show where to reach me\nclear             clear the screen\n--help            show this list');
else if(low==='dark'||low==='light'){mode(low);print('Switched to '+low+' theme.')}
else if(low==='fetch')fetchCard();
else if(low==='top')await top_();
else if(low==='touch')links.forEach(l=>print(l[0],l[1]));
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
const known=['--help','help','fetch','dark','light','top','ls','touch','clear'];
cmd.classList.toggle('bad',!!l.trim()&&!known.includes(l.trim())&&!/^cd( |$)/.test(l));
const all=[...hist].reverse().concat(['--help','fetch','dark','light','top','ls','touch','clear'],names);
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
print('Welcome. Press Enter to run --help.');
draw();if(matchMedia('(pointer:fine)').matches)cmd.focus();
function add(tag,cls,text,to){const e=document.createElement(tag);e.className=cls||'';if(text)e.textContent=text;to.append(e);return e}
function bottom(){out.parentElement.scrollTop=1e9}
function fetchCard(){const card=add('div','fetch','',out),img=add('img','','',card),list=add('dl','','',card);img.src='https://github.com/tahmadim080.png';img.alt='TahmAdim';
[['name','TahmAdim'],['university','Daffodil International University'],['education','BSc in CSE, currently studying'],['location','Bangladesh'],['fav game','Genshin Impact'],['fav distro','CutefishOS']].forEach(([k,v])=>{add('dt','',k+':',list);add('dd','',v,list)});bottom()}
const sky=c=>c===0?'clear sky':c<4?'partly cloudy':c<50?'fog':c<60?'drizzle':c<70?'rain':c<80?'snow':c<85?'rain showers':c<95?'snow showers':'thunderstorm';
async function top_(){const clock=add('div','cmdline','',out),now=()=>clock.textContent='time in Demra, Dhaka: '+new Date().toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit',second:'2-digit',hour12:true,timeZone:'Asia/Dhaka'});
now();const tick=setInterval(()=>clock.isConnected?now():clearInterval(tick),1000);
const line=add('div','','weather: loading…',out);bottom();
try{const res=await fetch('https://api.open-meteo.com/v1/forecast?latitude=23.71&longitude=90.49&current=temperature_2m,relative_humidity_2m,weather_code');
if(!res.ok)throw 0;const c=(await res.json()).current;
line.textContent='weather: '+Math.round(c.temperature_2m)+'°C, '+sky(c.weather_code)+', humidity '+c.relative_humidity_2m+'%'}
catch(e){line.textContent='weather: unavailable right now. Run top again later.'}bottom()}
// startup splash on every load, any key or tap skips it
function splash(){
if(document.getElementById('splash'))return;
if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
const s=document.createElement('div');s.id='splash';
s.innerHTML='<div class="boot"><img src="https://github.com/tahmadim080.png" alt=""><strong>tahmadim.tech</strong><span>starting fish shell…</span><i><b></b></i></div>';
document.body.append(s);
let done=false;
function end(){if(done)return;done=true;removeEventListener('keydown',key,true);s.classList.add('gone');setTimeout(()=>{s.remove();place()},600)}
function key(e){e.preventDefault();e.stopPropagation();end()}
addEventListener('keydown',key,true);s.onclick=end;setTimeout(end,2000)}
splash();addEventListener('pageshow',e=>{if(e.persisted)splash()});
// click or tap anywhere in the terminal to type, without breaking links or text selection
term.addEventListener('click',e=>{if(e.target.closest('a,input')||String(getSelection()))return;cmd.focus({preventScroll:true});place()});
