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
  let sure=false;$('rs').onclick=()=>{if(!sure){sure=true;$('rs').textContent='Ketuk lagi untuk menghapus semua progres';return}localStorage.removeItem(KEY);location.reload()}}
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
