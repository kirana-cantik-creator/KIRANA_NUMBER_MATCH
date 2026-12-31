const $=id=>document.getElementById(id),KEY='kirana-nm';
let had=true;try{had=!!localStorage.getItem(KEY)}catch(e){}
const fresh=()=>({theme2:1,v:1,games:{},best:0,level:1,matches:0,wins:0,daily:{},theme:matchMedia('(prefers-color-scheme: dark)').matches?'dark':'pink',mute:false});
let db=fresh();
try{const d=JSON.parse(localStorage.getItem(KEY));if(d&&d.v===1)db={...db,...d}}catch(e){}
const TUT=[['Ketuk dua angka yang sama.',[5,5]],['Dua angka berjumlah 10 juga pasangan.',[3,7]],['Pasangan boleh miring.',[4,0,0,0,0,0,0,0,0,0,6]],['Coba Petunjuk. Setelah 2 dan 8, tekan Tambah baris, lalu habiskan papan.',[2,8,1]]];
let step=0,paused=false,mode,s,sel=null,hint=[],history=[],audio;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(db))}catch(e){}};
const today=()=>{const d=new Date();return[d.getFullYear(),d.getMonth()+1,d.getDate()].map(x=>String(x).padStart(2,'0')).join('-')};
function beep(f){if(db.mute)return;try{audio=audio||new AudioContext();const o=audio.createOscillator(),g=audio.createGain();o.frequency.value=f;g.gain.value=.08*(db.vol??1);o.connect(g).connect(audio.destination);o.start();o.stop(audio.currentTime+.12)}catch(e){}}
function home(){
  $('game').hidden=true;$('home').hidden=false;document.documentElement.dataset.theme=db.theme;
  $('mute').textContent=db.mute?'Suara: mati':'Suara: nyala';
  $('stats').textContent=`Skor terbaik ${db.best}, pasangan ${db.matches}, menang ${db.wins}, level ${db.level}. Harian hari ini: ${db.daily[today()]||'belum selesai'}.`;
}
function start(m,force){
  mode=m;paused=false;$('pause').hidden=m!=='time';$('pause').textContent='Jeda';$('board').className='';$('hint').hidden=m==='expert';
  if(m==='tutorial'){step=0;$('home').hidden=true;$('game').hidden=false;lesson();return}
  const g=db.games[m];
  const ok=g&&Array.isArray(g.s?.c)&&g.s.c.every(v=>Number.isInteger(v)&&v>=0&&v<10)&&g.s.c.some(Boolean)&&Array.isArray(g.h)&&(m!=='daily'||g.s.date===today());
  if(ok&&!force){s=g.s;history=g.h}else{s=Game.newState(m,db.level,today());history=[]}
  sel=null;hint=[];$('home').hidden=true;$('game').hidden=false;$('msg').textContent='';check();render();
}
function lesson(){s={c:[...TUT[step][1]],score:0,adds:step===3?1:0,mix:0};history=[];sel=null;hint=[];$('msg').textContent=TUT[step][0];render()}
function render(){
  if(mode!=='tutorial'){db.games[mode]={s,h:history};db.best=Math.max(db.best,s.score);save()}
  $('info').textContent=(mode==='level'?`Level ${s.level}, `:mode==='time'?`${s.t} detik, `:mode==='tutorial'?`Langkah ${step+1}/4, `:'')+`skor ${s.score}`;
  $('board').replaceChildren(...s.c.map((v,i)=>{const b=document.createElement('button');b.textContent=v||'';b.disabled=!v;b.className=!v?'off':i===sel?'sel':hint.includes(i)?'hint':'';if(mode==='relax'&&sel!==null&&Game.match(s.c,sel,i))b.className='hint';b.onclick=()=>tap(i);return b}));
  $('add').textContent=`Tambah baris (${s.adds})`;$('shuffle').textContent=`Acak (${s.mix})`;$('undo').disabled=!history.length;
}
const snapshot=()=>{history.push(JSON.parse(JSON.stringify(s)));if(history.length>50)history.shift()};
function check(){
  if(mode==='tutorial'){if(s.c.length){$('msg').textContent=TUT[step][0];return}if(step<3){step++;lesson()}else $('msg').textContent='Tutorial selesai! Kembali ke Beranda untuk bermain.';return}
  if(mode==='time'&&s.t<=0){$('msg').textContent=`Waktu habis. Skor ${s.score}. Tekan Ulang.`;return}
  if(!s.c.length&&(mode==='endless'||mode==='time')){s.c=Game.newState(mode).c;s.adds++;history=[];$('msg').textContent='Papan bersih! Papan baru.';beep(1000);return}
  if(!s.c.length){db.wins++;if(mode==='level')db.level=Math.min(1200,s.level+1);if(mode==='daily')db.daily[s.date]='berhasil';history=[];$('msg').textContent='Papan bersih, Anda menang! Tekan Ulang untuk lanjut.';beep(1000)}
  else if(!Game.findMove(s.c))$('msg').textContent=s.adds?'Tidak ada pasangan. Tambah baris.':s.mix?'Tidak ada pasangan. Coba Acak.':'Permainan selesai. Urungkan atau Ulang.';
  else $('msg').textContent='';
}
function tap(i){
  if(mode==='time'&&s.t<=0)return;
  hint=[];
  if(sel===null||sel===i){sel=sel===i?null:i;beep(500)}
  else if(Game.match(s.c,sel,i)){snapshot();Game.play(s,sel,i);if(mode!=='tutorial')db.matches++;sel=null;beep(800);check()}
  else{sel=i;beep(220)}
  render();
}
document.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>start(b.dataset.mode));
$('back').onclick=home;
$('pause').onclick=()=>{paused=!paused;$('board').className=paused?'paused':'';$('pause').textContent=paused?'Lanjut':'Jeda'};
setInterval(()=>{if(mode!=='time'||paused||document.hidden||$('game').hidden||s.t<=0)return;s.t--;if(!s.t)check();render()},1000);
$('restart').onclick=()=>start(mode,true);
$('hint').onclick=()=>{hint=Game.findMove(s.c)||[];sel=null;check();render()};
$('undo').onclick=()=>{if(history.length&&!(mode==='time'&&s.t<=0)){const t=s.t;s=history.pop();s.t=t;sel=null;hint=[];check();render()}};
for(const [id,fn] of [['add','addRow'],['shuffle','shuffle']])$(id).onclick=()=>{if(!s.c.length||(mode==='time'&&s.t<=0))return;snapshot();if(Game[fn](s)){sel=null;hint=[];check();render()}else history.pop()};
$('theme').onclick=()=>{const t=['pink','dark','classic'];db.theme=t[(t.indexOf(db.theme)+1)%3];save();home()};
$('mute').onclick=()=>{db.mute=!db.mute;save();home()};
if('serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('service-worker.js');
home();
