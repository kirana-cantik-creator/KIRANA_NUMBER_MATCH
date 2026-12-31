const VER='6.0';
db.coins??=100;db.inv??={add:1,mix:1,bomb:1};db.note??='';db.owned??=['pink','dark','classic'];db.song??=0;
db.greet??=['Assalamualaikum, ayo main bersama Kirana!','Semangat ya!','Kamu pintar!','Kamu hebat!'];
if(!db.ver){db.theme='pink'}db.ver=VER;save();
const read=k=>{try{return localStorage.getItem(k)||''}catch(e){return''}},write=(k,v)=>{try{localStorage.setItem(k,v);return true}catch(e){return false}};
const el=(h)=>{const t=document.createElement('template');t.innerHTML=h.trim();return t.content.firstChild};
const esc=t=>String(t).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
/* sapaan */
const bubble=el('<button id="bubble"></button>'),cheer=el('<div id="cheer" aria-live="polite"></div>');
$('home').querySelector('img').after(bubble);$('board').before(cheer);
const pick=()=>db.greet[Math.random()*db.greet.length|0]||'Semangat!';
function say(t=pick()){bubble.textContent=t;if(db.mute)return;const v=read('knm-voice');
  if(v){const a=new Audio(v);a.volume=db.vol??1;a.play().catch(()=>{})}else if(window.speechSynthesis){speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='id-ID';u.pitch=1.4;u.volume=db.vol??1;speechSynthesis.speak(u)}}
bubble.onclick=()=>say();$('home').querySelector('img').onclick=()=>say();
/* lagu */
const SONGS=['Tanpa lagu','Taman Pelangi','Bintang Kecil Kirana','Sore Tenang'];
const NOTES=[[],[523,659,784,659,698,880,784,0],[392,392,587,587,659,659,587,0],[330,0,392,0,440,392,330,0]];
let beat=0,mine=null;
setInterval(()=>{const n=NOTES[db.song]?.[beat++%8];if(!n||db.mute||document.hidden||mine||!audio)return;const o=audio.createOscillator(),g=audio.createGain();o.type='triangle';o.frequency.value=n;g.gain.setValueAtTime(.05*(db.vol??1)+.0001,audio.currentTime);g.gain.exponentialRampToValueAtTime(.001,audio.currentTime+.35);o.connect(g).connect(audio.destination);o.start();o.stop(audio.currentTime+.36)},380);
addEventListener('pointerdown',()=>{try{audio=audio||new AudioContext();audio.resume()}catch(e){}});
/* panel */
const panel=el('<main id="panel" hidden></main>');document.body.append(panel);
const menu=el('<div class="modes"></div>');$('theme').replaceWith(menu);
function open(title,html){$('home').hidden=true;panel.hidden=false;panel.innerHTML=`<header><button id="close">Kembali</button><b>${title}</b></header>${html}<p id="pm" aria-live="polite"></p>`;$('close').onclick=()=>{panel.hidden=true;home()}}
const msg=t=>{$('pm').textContent=t};
const THEMES={pink:['Pink Princess',0],dark:['Malam',0],classic:['Putih Klasik',0],ocean:['Laut',100],forest:['Hutan',100],sakura:['Sakura',150],galaxy:['Galaksi Ungu',200],golden:['Emas',250]};
const ITEMS={add:['Tambah baris',50],mix:['Acak',40],bomb:['Bom angka',60]};
function buy(price){if(db.coins<price){msg('Koin belum cukup. Cocokkan angka untuk mendapat koin.');return false}db.coins-=price;return true}
const PAGES={
'Toko'(){open('Toko',`<p>Koin: ${db.coins}</p>`+Object.entries(ITEMS).map(([k,[n,p]])=>`<button class="row" data-k="${k}">${n} (punya ${db.inv[k]}), ${p} koin</button>`).join(''));
  panel.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{const k=b.dataset.k;if(buy(ITEMS[k][1])){db.inv[k]++;save();PAGES.Toko()}})},
'Tema & Lagu'(){open('Tema & Lagu',`<p>Koin: ${db.coins}</p>`+Object.entries(THEMES).map(([k,[n,p]])=>`<button class="row" data-t="${k}">${n}${db.theme===k?' (dipakai)':db.owned.includes(k)?'':', '+p+' koin'}</button>`).join('')+'<h3>Lagu</h3>'+SONGS.map((n,i)=>`<button class="row" data-s="${i}">${n}${db.song===i?' (dipakai)':''}</button>`).join('')+'<label>Putar lagu dari HP<input type="file" id="file" accept="audio/*"></label>');
  panel.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{const k=b.dataset.t;if(!db.owned.includes(k)){if(!buy(THEMES[k][1]))return;db.owned.push(k)}db.theme=k;document.documentElement.dataset.theme=k;save();PAGES['Tema & Lagu']()});
  panel.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{mine?.pause();mine=null;db.song=+b.dataset.s;save();PAGES['Tema & Lagu']()});
  $('file').onchange=e=>{const f=e.target.files[0];if(!f)return;mine?.pause();mine=new Audio(URL.createObjectURL(f));mine.loop=true;mine.volume=db.vol??1;mine.play().catch(()=>msg('Lagu tidak bisa diputar.'))}},
'Catatan Kirana'(){open('Catatan Kirana',`<textarea id="note" rows="14" placeholder="Tulis catatanmu di sini">${esc(db.note)}</textarea>`);$('note').oninput=e=>{db.note=e.target.value;save();msg('Tersimpan')}},
'Sapaan'(){open('Sapaan Kirana',`<p>Satu sapaan per baris.</p><textarea id="gr" rows="7">${esc(db.greet.join('\n'))}</textarea><button class="row" id="rec">Rekam suara (5 detik)</button><button class="row" id="play">Dengarkan</button><button class="row" id="del">Hapus rekaman</button>`);
  $('gr').oninput=e=>{db.greet=e.target.value.split('\n').filter(x=>x.trim());save()};$('play').onclick=()=>say();$('del').onclick=()=>{write('knm-voice','');msg('Rekaman dihapus')};
  $('rec').onclick=async()=>{try{const s=await navigator.mediaDevices.getUserMedia({audio:true}),r=new MediaRecorder(s),c=[];r.ondataavailable=e=>c.push(e.data);r.onstop=()=>{s.getTracks().forEach(t=>t.stop());const f=new FileReader();f.onload=()=>msg(write('knm-voice',f.result)?'Rekaman tersimpan':'Penyimpanan penuh');f.readAsDataURL(new Blob(c,{type:r.mimeType}))};r.start();msg('Merekam...');setTimeout(()=>r.stop(),5000)}catch(e){msg('Mikrofon tidak tersedia atau tidak diizinkan di sini.')}}},
'Sinkron Gist'(){open('Sinkron GitHub Gist',`<p>Isi token GitHub yang hanya berizin gist. Token disimpan di perangkat ini saja.</p><input id="tok" type="password" placeholder="Token" value="${esc(read('knm-gh'))}"><input id="gid" placeholder="ID Gist (kosongkan untuk buat baru)" value="${esc(read('knm-gist'))}"><button class="row" id="up">Unggah progres</button><button class="row" id="down">Ambil progres</button>`);
  const api=async(method,body)=>{const id=$('gid').value.trim();write('knm-gh',$('tok').value.trim());write('knm-gist',id);const r=await fetch('https://api.github.com/gists'+(id?'/'+encodeURIComponent(id):''),{method,headers:{Authorization:'Bearer '+$('tok').value.trim(),Accept:'application/vnd.github+json'},body});if(!r.ok)throw Error('GitHub menolak ('+r.status+')');return r.json()};
  const fail=e=>msg('Gagal: '+e.message+'. Sinkron tidak berjalan di pratinjau.');
  $('up').onclick=async()=>{try{const j=await api($('gid').value.trim()?'PATCH':'POST',JSON.stringify({description:'Kirana Number Match',public:false,files:{'kirana.json':{content:JSON.stringify(db)}}}));$('gid').value=j.id;write('knm-gist',j.id);msg('Progres terunggah')}catch(e){fail(e)}};
  $('down').onclick=async()=>{try{if(!$('gid').value.trim())throw Error('ID Gist kosong');const d=JSON.parse((await api('GET')).files['kirana.json'].content);if(d?.v!==1||!Array.isArray(d.greet)||!d.inv)throw Error('Data rusak');Object.assign(db,d);save();msg('Progres dipulihkan')}catch(e){fail(e)}}},
'Info'(){open('Info Game',`<p>Kirana Number Match versi ${VER}</p><p>Dibuat oleh KIRANA CANTIK</p><p>Kritik dan saran: <a href="https://wa.me/6285604987866" target="_blank" rel="noopener">WhatsApp 085604987866</a></p><p>Baru di 6.0: login, event online, volume, gaya, maskot, animasi.</p>`)}};
Object.keys(PAGES).forEach(n=>{const b=el(`<button>${n}</button>`);b.onclick=()=>PAGES[n]();menu.append(b)});
/* item, koin, tampilan */
const bombBtn=el('<button id="bomb"></button>');$('restart').before(bombBtn);let bombing=false,seen=db.matches;
const render0=render;render=function(){db.coins+=db.matches-seen;seen=db.matches;render0();
  [...$('board').children].forEach((b,i)=>b.dataset.v=s.c[i]);
  $('add').textContent=`Tambah baris (${s.adds+db.inv.add})`;$('shuffle').textContent=`Acak (${s.mix+db.inv.mix})`;
  bombBtn.textContent=`Bom (${db.inv.bomb})`;bombBtn.hidden=mode==='tutorial';bombBtn.className=bombing?'on':''};
bombBtn.onclick=()=>{bombing=!bombing&&db.inv.bomb>0;render()};
const tap0=tap;tap=function(i){if(bombing&&!(mode==='time'&&s.t<=0)){bombing=false;snapshot();s.c[i]=0;db.inv.bomb--;for(let r=Math.ceil(s.c.length/9)-1;r>=0;r--)if(s.c.slice(r*9,r*9+9).every(v=>!v))s.c.splice(r*9,9);sel=null;hint=[];check();render();return}
  const n=db.matches;tap0(i);if(db.matches>n&&db.matches%5===0){const t=pick();cheer.textContent=t;say(t)}};
for(const [id,k,field] of [['add','add','adds'],['shuffle','mix','mix']]){const f=$(id).onclick;$(id).onclick=()=>{if(mode!=='tutorial'&&s[field]<1&&db.inv[k]>0&&s.c.length){db.inv[k]--;s[field]++}f()}}
const start0=start;document.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{bombing=false;cheer.textContent='';start0(b.dataset.mode)});
const home0=home;home=function(){home0();$('stats').textContent+=` Koin ${db.coins}. Versi ${VER}.`;bubble.textContent=pick()};
$('back').onclick=home;home();
