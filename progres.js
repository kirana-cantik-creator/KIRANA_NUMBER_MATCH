db.ach??={};db.log??={};db.secs??=0;db.paid??='';db.xp??=db.matches*10;
const dkey=d=>[d.getFullYear(),d.getMonth()+1,d.getDate()].map(x=>String(x).padStart(2,'0')).join('-');
const streak=()=>{const d=new Date();if(db.daily[dkey(d)]!=='berhasil')d.setDate(d.getDate()-1);let n=0;while(db.daily[dkey(d)]==='berhasil'){n++;d.setDate(d.getDate()-1)}return n};
const done=()=>Object.values(db.daily).filter(v=>v==='berhasil').length;
const GROUPS=[['🔗','Pasangan',()=>db.matches,[1,10,50,100,250,500,1000,2500,5000,10000]],['⭐','Skor',()=>db.best,[50,100,250,500,1000,2500,5000,10000]],['🏆','Menang',()=>db.wins,[1,3,5,10,25,50,100,200]],['🚀','Level',()=>db.level,[2,10,25,50,100,250,500,1000]],['📅','Harian',done,[1,3,7,14,30,60,100]]];
const ACH=GROUPS.flatMap(([i,n,f,t])=>t.map(x=>({id:n+x,i,name:`${n} ${x}`,f,x})));
let last=db.matches;
function progress(){
  const k=dkey(new Date()),up=db.matches-last;last=db.matches;
  if(up>0){db.log[k]=(db.log[k]||0)+up;db.xp+=up*10}
  if(db.daily[k]==='berhasil'&&db.paid!==k){db.paid=k;db.coins+=50}
  for(const a of ACH)if(!db.ach[a.id]&&a.f()>=a.x){db.ach[a.id]=k;db.coins+=20;$('cheer').textContent=`${a.i} Prestasi ${a.name}! +20 koin`}
  save();
}
const render1=render;render=function(){if(mode==='daily'&&!db.daily[s.date])db.daily[s.date]='dicoba';render1();progress()};
setInterval(()=>{if(!$('game').hidden&&!document.hidden){db.secs++;if(db.secs%10===0)save()}},1000);
PAGES['Kalender']=()=>{const n=new Date(),y=n.getFullYear(),m=n.getMonth(),days=new Date(y,m+1,0).getDate(),now=dkey(n);let c='',w=0;
  for(let d=1;d<=days;d++){const k=dkey(new Date(y,m,d)),v=db.daily[k];if(v==='berhasil')w++;c+=`<span class="${k===now?'now':''}">${d}<br>${v==='berhasil'?'✅':v&&k<now?'❌':v?'⏳':'·'}</span>`}
  open('Kalender Harian',`<h3>${n.toLocaleDateString('id-ID',{month:'long',year:'numeric'})}</h3><div class="cal">${c}</div><p>Beruntun ${streak()} hari. Hadiah menang 50 koin.</p><p>${w===days?'🏆 Piala bulan ini diraih!':`Piala bulanan: ${w} dari ${days} hari`}</p><button class="row" id="go">Main tantangan hari ini</button>`);
  $('go').onclick=()=>{panel.hidden=true;start0('daily')}};
PAGES['Prestasi']=()=>{progress();open('Prestasi',`<p>${Object.keys(db.ach).length} dari ${ACH.length} terbuka</p>`+ACH.map(a=>`<p class="ach${db.ach[a.id]?' got':''}">${db.ach[a.id]?a.i:'🔒'} ${a.name} (${Math.min(a.f(),a.x)}/${a.x}), 20 koin</p>`).join(''))};
PAGES['Statistik']=()=>{const week=[...Array(7)].map((_,i)=>{const d=new Date();d.setDate(d.getDate()-6+i);return[d.getDate(),db.log[dkey(d)]||0]}),max=Math.max(1,...week.map(x=>x[1]));
  open('Statistik',`<p>Level pemain ${1+Math.floor(db.xp/500)} (${db.xp} XP)</p><p>Skor terbaik ${db.best}<br>Pasangan ${db.matches}<br>Menang ${db.wins}<br>Waktu bermain ${Math.floor(db.secs/60)} menit</p><h3>Pasangan 7 hari terakhir</h3><div class="bars">${week.map(([d,v])=>`<div>${v}<i style="height:${v/max*90}px"></i>${d}</div>`).join('')}</div>`)};
const ICON={'Main Klasik':'🎮','Tantangan Harian':'📅','Mode Level (1200)':'🚀','Tanpa Akhir':'♾️','Zen':'🌸','Lawan Waktu':'⏰','Ahli':'🧠','Santai':'☁️','Tutorial':'🎓','Toko':'🛍️','Tema & Lagu':'🎨','Catatan Kirana':'📝','Sapaan':'💬','Sinkron Gist':'🔄','Info':'ℹ️','Kalender':'🗓️','Prestasi':'🏅','Statistik':'📊'};
for(const n of ['Kalender','Prestasi','Statistik']){const b=el(`<button>${n}</button>`);b.onclick=()=>PAGES[n]();menu.prepend(b)}
$('home').querySelectorAll('button:not(#bubble)').forEach((b,i)=>{b.dataset.i=ICON[b.textContent]||'🔊';b.dataset.c=i%6});
progress();
/* 5.0: mode penuh, event, koleksi, pengaturan, supabase */
db.ev??={};db.stick??=[];db.deco??='';db.decos??=[''];db.size??=100;db.vib??=true;
const newState0=Game.newState;
Game.newState=(m,l,d)=>{const x=newState0(m,l,d);if(m==='full'){const rows=Math.max(8,Math.floor((innerHeight-250)/(Math.min(innerWidth,460)/9)));x.c=Game.generate(Math.random()*1e9|0,rows*9);x.adds=8}return x};
const evNow=()=>{const n=new Date(),m=n.getMonth()+1;let h=0;try{h=+new Intl.DateTimeFormat('en-u-ca-islamic-umalqura',{month:'numeric'}).format(n)}catch(e){}
  const e=h===9?['🌙','Ramadan']:h===10?['🕌','Idul Fitri']:{1:['🎆','Tahun Baru'],2:['💝','Valentine'],6:['🏖️','Musim Panas'],7:['🏖️','Musim Panas'],10:['🎃','Halloween'],12:['🎄','Natal']}[m];
  return e&&{icon:e[0],name:e[1],key:e[1]+' '+n.getFullYear()}};
const look=()=>{$('board').style.zoom='';$('board').style.fontWeight='';$('board').dataset.deco=db.deco;$('board').style.setProperty('--fs',db.size/100)};
let prev=db.matches;
const render2=render;render=function(){const up=db.matches-prev;prev=db.matches;render2();look();
  if(up>0){if(db.vib)navigator.vibrate?.(30);const e=evNow();if(e){db.ev[e.key]=(db.ev[e.key]||0)+up;if(db.ev[e.key]>=50&&!db.stick.includes(e.key)){db.stick.push(e.key);db.coins+=100;$('cheer').textContent=`${e.icon} Stiker ${e.name} didapat! +100 koin`}save()}}};
const add=(n,icon,fn,c)=>{const b=el(`<button data-i="${icon}" data-c="${c}">${n}</button>`);b.onclick=fn;menu.append(b)};
add('Mode Penuh','🔲',()=>{bombing=false;cheer.textContent='';start0('full')},0);
add('Cara Menang','❓',()=>open('Cara Main dan Menang',`<h3>Cocokkan</h3><p>Ketuk dua angka yang sama (7 dan 7) atau berjumlah 10 (3 dan 7).</p><h3>Jalurnya</h3><p>Keduanya bersebelahan mendatar, tegak, atau miring. Ujung baris menyambung ke awal baris berikutnya. Kotak kosong boleh dilewati.</p><h3>Menang</h3><p>Kosongkan seluruh papan. Kalau buntu, tekan Tambah baris: angka yang tersisa disalin ke bawah.</p><h3>Tips</h3><p>1. Habiskan pasangan yang ada sebelum Tambah baris.<br>2. Utamakan pasangan yang mengosongkan satu baris.<br>3. Simpan Bom untuk angka terakhir yang tidak punya pasangan.</p>`),1);
add('Event','🎉',()=>{const e=evNow();open('Event Musiman',e?`<h3>${e.icon} ${e.name}</h3><p>Cocokkan 50 pasangan selama event. Hadiah stiker dan 100 koin.</p><p>Progres: ${Math.min(50,db.ev[e.key]||0)}/50</p>`:'<p>Belum ada event bulan ini.</p>')},2);
const DECO={'':['Polos',0],star:['Bingkai bintang',80],flower:['Bingkai bunga',120]};
function koleksi(){const piala=Object.entries(db.daily).filter(x=>x[1]==='berhasil').length;
  open('Koleksi',`<h3>Stiker dan kartu pos</h3>${db.stick.map(k=>`<div class="card">💌 ${esc(k)}<br><small>Salam hangat dari Kirana!</small></div>`).join('')||'<p>Selesaikan event untuk mendapat stiker.</p>'}<h3>Trofi</h3><p>${'🏆'.repeat(Math.min(20,Math.floor(piala/7)))||'Satu trofi tiap 7 tantangan harian.'}</p><h3>Dekorasi papan (koin ${db.coins})</h3>`+Object.entries(DECO).map(([k,[n,p]])=>`<button class="row" data-d="${k}">${n}${db.deco===k?' (dipakai)':db.decos.includes(k)?'':', '+p+' koin'}</button>`).join(''));
  panel.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{const k=b.dataset.d;if(!db.decos.includes(k)){if(!buy(DECO[k][1]))return;db.decos.push(k)}db.deco=k;save();koleksi()})}
add('Koleksi','💌',koleksi,3);
const valid=d=>d&&d.v===1&&Array.isArray(d.greet)&&d.inv&&d.games&&d.daily;
function setting(){open('Pengaturan',`<label>Ukuran angka<input type="range" id="sz" min="70" max="120" value="${db.size}"></label><button class="row" id="vb">Getar: ${db.vib?'nyala':'mati'}</button><h3>Backup</h3><textarea id="bk" rows="4" placeholder="Teks backup JSON"></textarea><button class="row" id="ex">Buat backup</button><button class="row" id="im">Pulihkan dari teks</button><button class="row" id="rs">Reset progres</button><h3>Privasi</h3><p>Data disimpan di perangkat ini. Data hanya dikirim ke GitHub atau Supabase saat Anda menekan tombol sinkron atau kirim.</p>`);
  $('sz').oninput=e=>{db.size=+e.target.value;save()};$('vb').onclick=()=>{db.vib=!db.vib;save();setting()};
  $('ex').onclick=()=>{$('bk').value=JSON.stringify(db);$('bk').select();msg('Salin teks ini dan simpan.')};
  $('im').onclick=()=>{try{const d=JSON.parse($('bk').value);if(!valid(d))throw 0;Object.assign(db,d);save();msg('Progres dipulihkan')}catch(e){msg('Teks backup tidak valid.')}};
  let sure=false;$('rs').onclick=()=>{if(!sure){sure=true;$('rs').textContent='Ketuk lagi untuk menghapus semua progres';return}indexedDB.deleteDatabase('knm');localStorage.removeItem(KEY);location.reload()}}
add('Pengaturan','⚙️',setting,4);
function supa(){const c=(()=>{try{return JSON.parse(read('knm-sb'))||{}}catch(e){return{}}})();
  open('Supabase',`<p>Jalankan supabase.sql di SQL Editor, lalu isi data di bawah. Pakai anon/publishable key, jangan service_role.</p><input id="su" placeholder="https://xxxx.supabase.co" value="${esc(c.u||'')}"><input id="sk" placeholder="Anon key" value="${esc(c.k||'')}"><input id="sn" maxlength="20" placeholder="Nama pemain" value="${esc(c.n||'')}"><input id="sc" placeholder="Kode backup rahasia (min. 12 karakter)" value="${esc(c.c||'')}"><button class="row" id="s1">Kirim skor</button><button class="row" id="s2">Peringkat semua</button><button class="row" id="s3">Peringkat hari ini</button><button class="row" id="s4">Backup ke cloud</button><button class="row" id="s5">Pulihkan dari cloud</button><div id="lb"></div>`);
  const api=async(path,body)=>{const u=$('su').value.trim().replace(/\/+$/,''),k=$('sk').value.trim();
    let role='';try{role=JSON.parse(atob(k.split('.')[1])).role}catch(e){}
    if(k.startsWith('sb_secret_')||role==='service_role')throw Error('Itu kunci rahasia. Pakai anon key.');
    if(!u.startsWith('https://')||!k)throw Error('URL dan key belum diisi');
    write('knm-sb',JSON.stringify({u,k,n:$('sn').value.trim(),c:$('sc').value.trim()}));
    const r=await fetch(u+'/rest/v1/'+path,{method:body?'POST':'GET',headers:{apikey:k,Authorization:'Bearer '+k,'Content-Type':'application/json'},body:body&&JSON.stringify(body)});
    if(!r.ok)throw Error('Server menolak ('+r.status+')');const t=await r.text();return t?JSON.parse(t):null};
  const run=f=>async()=>{try{await f()}catch(e){msg('Gagal: '+e.message)}};
  const board=q=>run(async()=>{const l=await api('knm_scores?select=name,score&order=score.desc&limit=20'+q);$('lb').innerHTML=l.map((x,i)=>`<p>${i+1}. ${esc(x.name)}: ${+x.score}</p>`).join('')||'<p>Belum ada skor.</p>'});
  const code=()=>{const v=$('sc').value.trim();if(v.length<12)throw Error('Kode minimal 12 karakter');return v};
  $('s1').onclick=run(async()=>{await api('knm_scores',{name:$('sn').value.trim()||'Pemain',score:db.best,day:dkey(new Date())});msg('Skor terkirim')});
  $('s2').onclick=board('');$('s3').onclick=board('&day=eq.'+dkey(new Date()));
  $('s4').onclick=run(async()=>{await api('rpc/knm_save',{p_code:code(),p_data:db});msg('Backup tersimpan')});
  $('s5').onclick=run(async()=>{const d=await api('rpc/knm_load',{p_code:code()});if(!valid(d))throw Error('Backup tidak ditemukan');Object.assign(db,d);save();msg('Progres dipulihkan')})}
add('Supabase','☁️',supa,5);
/* 6.0 */
db.vol??=1;db.font??=0;db.shape??=0;db.spd??=1;db.mascot??=0;db.played??={};db.sum??=0;db.ended??=0;db.streak??=0;db.stars??=0;db.gift??='';db.online??={};
const tone=list=>{if(db.mute||!audio)return;list.forEach((f,i)=>setTimeout(()=>beep(f),i*130))};
const FONTS=[['Ceria','"Comic Sans MS",ui-rounded,system-ui'],['Rapi','system-ui,sans-serif'],['Buku','Georgia,serif'],['Digital','monospace']];
const SHAPES=[['Membulat','8px'],['Lingkaran','50%'],['Kotak','2px'],['Daun','50% 6px']];
const MASCOTS=['Gambar asli','Kirana ungu','Kirana biru','Gambar saya'];
const chibi=c=>'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><path d="M30 190C20 80 50 20 100 20s80 60 70 170z" fill="${c}"/><ellipse cx="100" cy="98" rx="48" ry="46" fill="#ffd9bd"/><g fill="#4a2616"><circle cx="80" cy="96" r="9"/><circle cx="120" cy="96" r="9"/></g><g fill="#fff"><circle cx="83" cy="93" r="3"/><circle cx="123" cy="93" r="3"/></g><path d="M84 116q16 18 32 0z" fill="#c2405f"/></svg>`);
const pic=$('home').querySelector('img'),ORI=pic.getAttribute('src');
function style6(){const r=document.documentElement.style;document.body.style.fontFamily=FONTS[db.font][1];r.setProperty('--shape',SHAPES[db.shape][1]);r.setProperty('--spd',db.spd);
  pic.src=db.mascot===1?chibi('#8a4fd6'):db.mascot===2?chibi('#1f8fe0'):db.mascot===3&&read('knm-mascot')||ORI}
function gaya(){const pickRow=(t,key,list)=>`<h3>${t}</h3>`+list.map((n,i)=>`<button class="row" data-g="${key}" data-i2="${i}">${n}${db[key]===i?' (dipakai)':''}</button>`).join('');
  open('Gaya & Suara',`<label>Volume<input type="range" id="vol" min="0" max="1" step="0.1" value="${db.vol}"></label><label>Lama animasi<input type="range" id="spd" min="0" max="2" step="0.5" value="${db.spd}"></label>`+pickRow('Font','font',FONTS.map(x=>x[0]))+pickRow('Bentuk kotak','shape',SHAPES.map(x=>x[0]))+pickRow('Maskot','mascot',MASCOTS)+'<label>Unggah gambar maskot<input type="file" id="mf" accept="image/*"></label>');
  $('vol').oninput=e=>{db.vol=+e.target.value;if(mine)mine.volume=db.vol;save()};$('vol').onchange=()=>beep(700);$('spd').oninput=e=>{db.spd=+e.target.value;save();style6()};
  panel.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{db[b.dataset.g]=+b.dataset.i2;save();style6();gaya()});
  $('mf').onchange=async e=>{try{const im=await createImageBitmap(e.target.files[0]),c=document.createElement('canvas'),k=Math.min(1,320/Math.max(im.width,im.height));c.width=im.width*k;c.height=im.height*k;c.getContext('2d').drawImage(im,0,0,c.width,c.height);if(!write('knm-mascot',c.toDataURL('image/png')))throw 0;db.mascot=3;save();style6();gaya()}catch(x){msg('Gambar tidak bisa dipakai.')}}}
add('Gaya & Suara','✨',gaya,1);
/* statistik, hadiah, bintang */
const ns1=Game.newState;Game.newState=(m,l,d)=>{if(d){const g=db.games[m]?.s;if(g?.score){db.sum+=g.score;db.ended++;if(g.c.length)db.streak=0}db.played[m]=(db.played[m]||0)+1}return ns1(m,l,d)};
const check1=check;let lost=false;check=function(){const w=db.wins,l=db.level;check1();
  if(db.wins>w){const n=s.adds>=4?3:s.adds>=2?2:1;db.streak++;db.stars+=n;$('msg').textContent+=' '+'⭐'.repeat(n);tone(db.level>l?[523,659,784,1047]:[784,988,1175])}
  const end=/selesai\.|Waktu habis/.test($('msg').textContent);if(end&&!lost)tone([392,330,262]);lost=end};
const stat0=PAGES['Statistik'];PAGES['Statistik']=()=>{stat0();const fav=Object.entries(db.played).sort((a,b)=>b[1]-a[1])[0],m=[...Array(30)].map((_,i)=>{const d=new Date();d.setDate(d.getDate()-29+i);return db.log[dkey(d)]||0}),max=Math.max(1,...m);
  $('pm').before(el(`<div><p>Total permainan ${Object.values(db.played).reduce((a,b)=>a+b,0)}<br>Rata-rata skor ${db.ended?Math.round(db.sum/db.ended):0}<br>Menang beruntun ${db.streak}<br>Bintang ${db.stars}<br>Mode favorit ${fav?fav[0]:'-'}</p><h3>30 hari terakhir</h3><div class="bars month">${m.map(v=>`<div><i style="height:${v/max*70}px"></i></div>`).join('')}</div></div>`))};
if(db.gift!==dkey(new Date())){db.gift=dkey(new Date());db.coins+=25;bubble.textContent='Hadiah harian: 25 koin!';save()}
/* animasi dan combo */
const tap1=tap;let combo=0,when=0;tap=function(i){const old=[...s.c],n=db.matches;tap1(i);if(db.matches===n)return;
  combo=Date.now()-when<5000?combo+1:1;when=Date.now();if(combo>1){$('cheer').textContent=`✨ Combo x${combo}!`;tone([880+combo*60])}
  if(s.c.length===old.length)old.forEach((v,k)=>{if(v&&!s.c[k]){const b=$('board').children[k];b.textContent=v;b.classList.add('gone')}})};
/* akun dan event online */
let user=null;
function akun(){let c={};try{c=JSON.parse(read('knm-sb'))||{}}catch(e){}
  open('Akun Online',`<p>${user?'Masuk sebagai '+esc(user.email):'Login opsional. Isi dulu menu Supabase dan jalankan supabase-akun.sql.'}</p><input id="em" type="email" placeholder="Email"><input id="pw" type="password" placeholder="Kata sandi (min. 6)"><button class="row" id="in">Masuk</button><button class="row" id="reg">Daftar</button><button class="row" id="cu">Sinkron naik</button><button class="row" id="cd">Sinkron turun</button><button class="row" id="ev">Cek event online</button><div id="evs"></div>`);
  const api=async(path,body,extra)=>{if(!c.u||!c.k)throw Error('Isi menu Supabase dulu');const r=await fetch(c.u+path,{method:body?'POST':'GET',headers:{apikey:c.k,Authorization:'Bearer '+(user?.token||c.k),'Content-Type':'application/json',...extra},body:body&&JSON.stringify(body)});const t=await r.text(),j=t?JSON.parse(t):null;if(!r.ok)throw Error(j?.msg||j?.message||j?.error_description||r.status);return j};
  const run=f=>async()=>{try{await f()}catch(e){msg('Gagal: '+e.message)}},need=()=>{if(!user)throw Error('Masuk dulu')};
  const cred=()=>({email:$('em').value.trim(),password:$('pw').value});
  $('in').onclick=run(async()=>{const j=await api('/auth/v1/token?grant_type=password',cred());user={token:j.access_token,email:j.user.email};akun()});
  $('reg').onclick=run(async()=>{await api('/auth/v1/signup',cred());msg('Terdaftar. Cek email bila diminta, lalu Masuk.')});
  $('cu').onclick=run(async()=>{need();await api('/rest/v1/knm_profile',{data:db},{Prefer:'resolution=merge-duplicates'});msg('Progres tersimpan di akun')});
  $('cd').onclick=run(async()=>{need();const d=(await api('/rest/v1/knm_profile?select=data'))[0]?.data;if(!valid(d))throw Error('Belum ada data');Object.assign(db,d);save();style6();msg('Progres dipulihkan')});
  $('ev').onclick=run(async()=>{const day=dkey(new Date()),l=await api(`/rest/v1/knm_events?starts=lte.${day}&ends=gte.${day}`);$('evs').innerHTML='';
    l.forEach(v=>{const o=db.online[v.id]??={from:db.matches,paid:false},p=Math.max(0,db.matches-o.from);if(!o.paid&&p>=v.goal){o.paid=true;db.coins+=Math.min(500,Math.max(0,+v.reward||0))}$('evs').append(el(`<div class="card">${esc(v.title)}<br>${Math.min(p,+v.goal)}/${+v.goal}, hadiah ${+v.reward} koin${o.paid?' ✅':''}</div>`))});save();if(!l.length)msg('Belum ada event online.')})}
add('Akun Online','👤',akun,2);
/* cadangan IndexedDB */
const idb=fn=>{try{const q=indexedDB.open('knm');q.onupgradeneeded=()=>q.result.createObjectStore('s');q.onsuccess=()=>{const d=q.result,t=d.transaction('s','readwrite');fn(t.objectStore('s'));t.oncomplete=()=>d.close()}}catch(e){}};
const mirror=()=>idb(o=>o.put(JSON.stringify(db),'db'));
if(!had)idb(o=>{const g=o.get('db');g.onsuccess=()=>{try{const d=JSON.parse(g.result);if(valid(d)){Object.assign(db,d);save();style6();home()}}catch(e){}mirror()}});else mirror();
setInterval(mirror,30000);addEventListener('visibilitychange',mirror);
style6();
