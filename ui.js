const $=id=>document.getElementById(id),KEY='kirana-nm';
const fresh=()=>({v:1,games:{},best:0,level:1,matches:0,wins:0,daily:{},theme:'pink',mute:false});
let db=fresh();
try{const d=JSON.parse(localStorage.getItem(KEY));if(d&&d.v===1)db={...db,...d}}catch(e){}
let mode,s,sel=null,hint=[],history=[],audio;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(db))}catch(e){}};
const today=()=>{const d=new Date();return[d.getFullYear(),d.getMonth()+1,d.getDate()].map(x=>String(x).padStart(2,'0')).join('-')};
function beep(f){if(db.mute)return;try{audio=audio||new AudioContext();const o=audio.createOscillator(),g=audio.createGain();o.frequency.value=f;g.gain.value=.08;o.connect(g).connect(audio.destination);o.start();o.stop(audio.currentTime+.12)}catch(e){}}
function home(){
  $('game').hidden=true;$('home').hidden=false;document.documentElement.dataset.theme=db.theme;
  $('mute').textContent=db.mute?'Suara: mati':'Suara: nyala';
  $('stats').textContent=`Skor terbaik ${db.best}, pasangan ${db.matches}, menang ${db.wins}, level ${db.level}. Harian hari ini: ${db.daily[today()]||'belum selesai'}.`;
}
function start(m,force){
  mode=m;const g=db.games[m];
  const ok=g&&Array.isArray(g.s?.c)&&g.s.c.every(v=>Number.isInteger(v)&&v>=0&&v<10)&&g.s.c.some(Boolean)&&Array.isArray(g.h)&&(m!=='daily'||g.s.date===today());
  if(ok&&!force){s=g.s;history=g.h}else{s=Game.newState(m,db.level,today());history=[]}
  sel=null;hint=[];$('home').hidden=true;$('game').hidden=false;$('msg').textContent='';render();
}
function render(){
  db.games[mode]={s,h:history};db.best=Math.max(db.best,s.score);save();
  $('info').textContent=(mode==='level'?`Level ${s.level}, `:'')+`skor ${s.score}`;
  $('board').replaceChildren(...s.c.map((v,i)=>{const b=document.createElement('button');b.textContent=v||'';b.disabled=!v;b.className=!v?'off':i===sel?'sel':hint.includes(i)?'hint':'';b.onclick=()=>tap(i);return b}));
  $('add').textContent=`Tambah baris (${s.adds})`;$('shuffle').textContent=`Acak (${s.mix})`;$('undo').disabled=!history.length;
}
const snapshot=()=>{history.push(JSON.parse(JSON.stringify(s)));if(history.length>50)history.shift()};
function check(){
  if(!s.c.length){db.wins++;if(mode==='level')db.level=Math.min(500,s.level+1);if(mode==='daily')db.daily[s.date]='berhasil';history=[];$('msg').textContent='Papan bersih, Anda menang! Tekan Ulang untuk lanjut.';beep(1000)}
  else if(!Game.findMove(s.c))$('msg').textContent=s.adds?'Tidak ada pasangan. Tambah baris.':s.mix?'Tidak ada pasangan. Coba Acak.':'Permainan selesai. Urungkan atau Ulang.';
  else $('msg').textContent='';
}
function tap(i){
  hint=[];
  if(sel===null||sel===i){sel=sel===i?null:i;beep(500)}
  else if(Game.match(s.c,sel,i)){snapshot();Game.play(s,sel,i);db.matches++;sel=null;beep(800);check()}
  else{sel=i;beep(220)}
  render();
}
document.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>start(b.dataset.mode));
$('back').onclick=home;
$('restart').onclick=()=>start(mode,true);
$('hint').onclick=()=>{hint=Game.findMove(s.c)||[];sel=null;check();render()};
$('undo').onclick=()=>{if(history.length){s=history.pop();sel=null;hint=[];check();render()}};
for(const [id,fn] of [['add','addRow'],['shuffle','shuffle']])$(id).onclick=()=>{if(!s.c.length)return;snapshot();if(Game[fn](s)){sel=null;hint=[];check();render()}else history.pop()};
$('theme').onclick=()=>{const t=['pink','dark','classic'];db.theme=t[(t.indexOf(db.theme)+1)%3];save();home()};
$('mute').onclick=()=>{db.mute=!db.mute;save();home()};
if('serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('service-worker.js');
home();
