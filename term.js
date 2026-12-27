const out=document.getElementById('out'),cmd=document.getElementById('cmd'),hist=[];let at=0;
const repos=fetch('https://api.github.com/users/tahmadim080/repos?sort=updated&per_page=100').then(r=>{if(!r.ok)throw 0;return r.json()}).then(d=>d.filter(r=>!r.fork)).catch(()=>null);
const links=[['GitHub','/github'],['LinkedIn','/linkedin'],['Discord','/discord'],['Facebook','/facebook'],['Codeforces','/codeforces'],['Email','mailto:me@tahmadim.tech']];
function print(text,url){const d=document.createElement('div');if(url){const a=document.createElement('a');a.href=url;a.textContent=text;d.append(a)}else d.textContent=text;out.append(d);out.parentElement.scrollTop=1e9}
async function run(raw){
const line=raw.trim()||'--help',low=line.toLowerCase();hist.push(line);at=hist.length;print('~> '+line);
if(['--help','help'].includes(low))print('whoami          open the Who am I page (also: who am i)\nls              list my projects\ncd <project>    open a project\nless-connect    show where to reach me\nclear           clear the screen\n--help          show this list');
else if(['whoami','who am i'].includes(low))location.href='about.html';
else if(low==='less-connect')links.forEach(l=>print(l[0],l[1]));
else if(low==='clear')out.textContent='';
else if(low==='ls'||low==='cd'||low.startsWith('cd ')){
const d=await repos;
if(!d){print('Could not load projects. Open GitHub instead','https://github.com/tahmadim080');return}
const name=low.slice(3).trim().replace(/\/$/,'');
if(low==='ls'){d.forEach(r=>print(r.name+'/',r.html_url));print(d.length?'Type cd <name> to open one.':'No public projects yet.')}
else if(!name||name==='~'||name==='..')print('Type ls to see project names.');
else{const r=d.find(r=>r.name.toLowerCase()===name);if(r)location.href=r.html_url;else print('cd: no project called '+name+'. Try ls.')}}
else print('fish: Unknown command: '+line+'. Try --help.')}
cmd.onkeydown=e=>{
if(e.key==='Enter'){run(cmd.value);cmd.value=''}
else if((e.key==='Tab'||e.key==='ArrowRight')&&!cmd.value&&!e.shiftKey){e.preventDefault();cmd.value='--help'}
else if(e.key==='ArrowUp'||e.key==='ArrowDown'){e.preventDefault();at=Math.max(0,Math.min(hist.length,at+(e.key==='ArrowUp'?-1:1)));cmd.value=hist[at]||''}};
document.querySelectorAll('.chips button').forEach(b=>b.onclick=()=>run(b.textContent));
print('Welcome. Press Enter to run --help.');
