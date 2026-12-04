/* RUMAH LINGKARAN: belajar lingkaran dari benda di rumah */
const KEY='rumahLingkaranV1';
const L=[ // [judul, tahap, isi, tips, soal, pilihan, benar, alasan]
['Apa itu lingkaran?','Kenali','Lingkaran adalah garis lengkung tertutup yang semua titiknya berjarak sama dari satu titik tengah. Di rumah: piring, jam dinding, tutup panci, dan roda sepeda.','Letakkan piring di kertas lalu gambar pinggirnya. Itu lingkaran!','Semua titik pada lingkaran memiliki ... yang sama dari titik pusat.',['warna','jarak','berat','sudut'],1,'Itulah definisi lingkaran: jaraknya sama dari titik pusat.'],
['Unsur-unsur lingkaran','Kenali','Titik pusat ada di tengah. Jari-jari (r) dari pusat ke tepi. Diameter (d) melewati pusat dari tepi ke tepi, d = 2r. Busur adalah bagian lengkung, tali busur menghubungkan dua titik di tepi, juring seperti seiris pizza.','Diameter piringmu adalah garis terpanjang yang bisa kamu tarik di piring.','Jari-jari 6 cm, maka diameternya ...',['3 cm','6 cm','12 cm','36 cm'],2,'d = 2 × 6 = 12 cm.'],
['Mengenal bilangan π','Pahami','Ukur keliling dan diameter benda bundar apa pun. Keliling dibagi diameter selalu sekitar 3,14. Bilangan itu disebut π (pi). Kita memakai 3,14, atau 22/7 jika angkanya habis dibagi 7.','Lilitkan benang di tutup toples, ukur benangnya, lalu bagi dengan diameter tutup.','π kira-kira bernilai ...',['2,14','3,14','4,13','3,41'],1,'π ≈ 3,14 atau 22/7.'],
['Keliling lingkaran','Pahami','Keliling adalah panjang garis di pinggir lingkaran. Rumusnya K = π × d atau K = 2 × π × r. Satuannya satuan panjang seperti cm atau m.','Keliling piring sama dengan panjang pita yang pas melingkari piring.','Diameter 10 cm, π = 3,14. Kelilingnya ...',['31,4 cm','20 cm','15,7 cm','314 cm'],0,'K = 3,14 × 10 = 31,4 cm.'],
['Soal cerita di rumah','Terapkan','Langkah: (1) tulis yang diketahui, (2) pilih rumus, (3) masukkan angka, (4) tulis jawaban dengan satuan. Contoh: taplak meja bundar berdiameter 14 cm... K = 22/7 × 14 = 44 cm.','Tentukan dulu: yang ditanya keliling atau bukan.','Roda sepeda berdiameter 70 cm berputar 10 kali (π = 22/7). Jarak tempuhnya ...',['22 m','2,2 m','220 m','44 m'],0,'K = 220 cm. Sepuluh putaran = 2.200 cm = 22 m.'],
['Mencari r atau d dari keliling','Terapkan','Rumus bisa dibalik. d = K ÷ π dan r = K ÷ (2π). Cocok untuk soal seperti: keliling ban 132 cm, berapa jari-jarinya?','Pakai π = 22/7 jika kelilingnya kelipatan 22.','K = 132 cm, π = 22/7. Jari-jarinya ...',['14 cm','21 cm','28 cm','42 cm'],1,'d = 132 ÷ 22/7 = 42 cm, jadi r = 21 cm.'],
['Luas lingkaran','Lanjut','Luas adalah besar daerah di dalam lingkaran: L = π × r². Satuannya kuadrat, misalnya cm². Ingat: keliling = panjang pinggir, luas = isi permukaan.','Luas pizza besar naik cepat karena jari-jarinya dikuadratkan.','Jari-jari 7 cm, π = 22/7. Luasnya ...',['44 cm²','154 cm²','49 cm²','22 cm²'],1,'L = 22/7 × 7 × 7 = 154 cm².'],
['Busur dan juring','Lanjut','Sudut pusat θ membagi lingkaran. Panjang busur = θ/360° × K. Luas juring = θ/360° × L. Seiris pizza berukuran 90° adalah seperempat lingkaran.','Seluruh lingkaran = 360°. Setengah lingkaran = 180°.','Keliling 44 cm. Panjang busur dengan sudut 90° ...',['11 cm','22 cm','4 cm','88 cm'],0,'90/360 × 44 = 11 cm.'],
['Persamaan lingkaran (SMA)','Lanjut','Lingkaran berpusat di (0,0) dengan jari-jari r memiliki persamaan x² + y² = r². Jika pusatnya (a,b): (x−a)² + (y−b)² = r². Titik (3,4) berada pada lingkaran x² + y² = 25.','Cek titik: masukkan x dan y ke persamaan, hasilnya harus sama dengan r².','Jari-jari lingkaran x² + y² = 49 adalah ...',['7','49','14','24,5'],0,'r² = 49, jadi r = 7.']
];
const PRE=[['Titik tengah lingkaran disebut ...',['Diameter','Titik pusat','Busur','Juring'],1],['Jari-jari 6 cm, diameternya ...',['3 cm','6 cm','12 cm','18 cm'],2],['Rumus keliling dari diameter adalah ...',['K = π × d','K = 2 × d','K = π + d','K = d ÷ π'],0],['Diameter 28 cm, jari-jarinya ...',['7 cm','14 cm','28 cm','56 cm'],1],['Satuan keliling yang tepat ...',['cm²','cm³','cm','derajat'],2],['Roda berputar satu kali. Jarak tempuhnya sama dengan ...',['jari-jari','diameter','keliling','luas'],2]];
let S;
/*S diisi setelah fresh() didefinisikan*/const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
let view='home',open=0,quiz=null,chat=[],busy=false;
const $=id=>document.getElementById(id),app=$('app');
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=n=>Number(n).toLocaleString('id-ID',{maximumFractionDigits:2});
function toast(t){const e=$('toast');e.textContent=t;e.classList.add('show');clearTimeout(toast.h);toast.h=setTimeout(()=>e.classList.remove('show'),2200)}
function xp(n,why){S.xp+=n;save();toast(`+${n} XP · ${why}`);chk()}
function burst(x,y){const c=['#ffc94a','#2f8f83','#e2574c','#c98b52'];for(let i=0;i<14;i++){const d=document.createElement('i');d.className='dot';d.style.cssText=`left:${x}px;top:${y}px;background:${c[i%4]};--x:${Math.cos(i)*(50+i*6)}px;--y:${Math.sin(i)*(50+i*6)}px`;document.body.appendChild(d);setTimeout(()=>d.remove(),900)}}
function pre(){return `<div class="card"><h2>Pretest 📝</h2><p>${S.pre===null?'Cek pemahaman awalmu. Tidak ada nilai buruk, ini hanya peta belajar.':'Skor terakhirmu: '+S.pre+' dari '+PRE.length+'.'}</p><button class="btn" data-a="pre">${S.pre===null?'Mulai pretest':'Ulangi pretest'}</button></div>`}
function sim(){return `<div class="card"><h2>Simulasi lingkaran</h2><p>Geser untuk mengubah jari-jari.</p><input type="range" id="rr" min="1" max="50" value="10" style="width:100%"><svg viewBox="-60 -60 120 120" width="220" height="220" aria-label="lingkaran"><circle id="sc" r="10" fill="#ffc94a55" stroke="#2f8f83" stroke-width="2"/><line id="sl" x1="0" y1="0" x2="10" y2="0" stroke="#e2574c" stroke-width="1.5"/><circle r="1.5"/></svg><p id="so"></p></div>`}
function upSim(){const r=+$('rr').value;$('sc').setAttribute('r',r);$('sl').setAttribute('x2',r);$('so').innerHTML=`r = <b>${r}</b> cm · d = <b>${2*r}</b> cm<br>Keliling = <b>${fmt(2*Math.PI*r)}</b> cm · Luas = <b>${fmt(Math.PI*r*r)}</b> cm²<br>Jika r dua kali lebih besar, keliling dua kali, luas empat kali.`}
function calc(){return `<div class="card"><h2>Kalkulator langkah demi langkah</h2><p><select id="ct"><option value="r">Diketahui jari-jari</option><option value="d">Diketahui diameter</option><option value="k">Diketahui keliling</option></select> <input id="cv" type="number" min="0" step="any" placeholder="angka (cm)"> <select id="cp"><option value="3.14">π = 3,14</option><option value="22/7">π = 22/7</option></select> <button class="btn" data-a="calc">Hitung</button></p><div id="co" class="tip">Hasil muncul di sini.</div></div>`}
function doCalc(){const t=$('ct').value,v=+$('cv').value,ps=$('cp').value,p=ps==='22/7'?22/7:3.14,pl=ps==='22/7'?'22/7':'3,14';if(!(v>0)){$('co').textContent='Masukkan angka lebih dari 0.';return}let r,d,k,s=[];if(t==='r'){r=v;d=2*r;s.push(`d = 2 × ${fmt(r)} = ${fmt(d)}`)}else if(t==='d'){d=v;r=d/2;s.push(`r = ${fmt(d)} ÷ 2 = ${fmt(r)}`)}else{k=v;d=k/p;r=d/2;s.push(`d = K ÷ π = ${fmt(k)} ÷ ${pl} = ${fmt(d)}`,`r = d ÷ 2 = ${fmt(r)}`)}k=p*d;s.push(`K = π × d = ${pl} × ${fmt(d)} = ${fmt(k)} cm`,`L = π × r² = ${pl} × ${fmt(r)}² = ${fmt(p*r*r)} cm²`);$('co').innerHTML=s.map(x=>'• '+x).join('<br>');if(!calc.u){calc.u=1;xp(5,'mencoba kalkulator')}}

const fresh=()=>({name:'Teman',xp:0,done:[],pre:null,tr:[],fin:null,bd:[]});
const pct=()=>Math.round((S.done.length+(S.pre!==null?1:0)+(S.fin!==null?1:0))/(L.length+2)*100);
const COL=['#3a86ff','#ff5d8f','#fb5607','#06d6a0','#8b5cf6','#ffb703','#e63946'];
const ST={Kenali:['🍽️','Dapur','#3a86ff'],Pahami:['🛋️','Ruang Tamu','#06d6a0'],Terapkan:['🚲','Garasi','#fb5607'],Lanjut:['📖','Ruang Belajar','#8b5cf6']};
const TABS=[['home','🏠 Beranda'],['path','📚 Belajar'],['pre','📝 Pretest'],['train','🏋️ Latihan'],['sim','🔬 Simulasi'],['calc','🧮 Hitung'],['ai','🦊 Snifox']];
const BADGES=[['🌱','Langkah Pertama',()=>S.done.length>0],['📝','Pemetaan Awal',()=>S.pre!==null],['📚','Rajin Belajar',()=>S.done.length>=L.length],['🏋️','Atlet Latihan',()=>S.tr.length>=3],['🏆','Juara Rumah',()=>S.fin!==null&&S.fin>=7],['⭐','Kolektor XP',()=>S.xp>=200]];
const DIAG=`<svg viewBox="0 0 240 190" class="diag" role="img" aria-label="Diagram lingkaran berlabel"><circle cx="110" cy="95" r="70" fill="#ffd16655" stroke="#1d2b53" stroke-width="3"/><path d="M110 95L180 95A70 70 0 0 0 159.5 45.5Z" fill="#ff5d8f99"/><line x1="40" y1="95" x2="180" y2="95" stroke="#3a86ff" stroke-width="3"/><line x1="110" y1="95" x2="110" y2="25" stroke="#fb5607" stroke-width="3"/><line x1="56" y1="140" x2="164" y2="140" stroke="#8b5cf6" stroke-width="3"/><circle cx="110" cy="95" r="4"/><g font-size="12" font-weight="700" fill="#1d2b53"><text x="114" y="112">pusat</text><text x="116" y="62">r</text><text x="46" y="88">diameter</text><text x="82" y="156">tali busur</text><text x="184" y="70">busur</text><text x="138" y="88">juring</text></g></svg>`;
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),r2=v=>Math.round(v*100)/100;
function mk(q,ans,why,u,bad){ans=r2(ans);let o=[ans];bad.map(r2).forEach(v=>{if(v>0&&!o.includes(v))o.push(v)});for(let k=1;o.length<4;k++)if(!o.includes(ans+k*2))o.push(ans+k*2);const s=o.slice(0,4).map(v=>fmt(v)+' '+u).sort(()=>Math.random()-.5);return [q,s,s.indexOf(fmt(ans)+' '+u),why]}
function genQ(lv){const k=rnd(1,6),r7=7*k,r=rnd(3,15),n=rnd(2,9),t=rnd(0,2),a=[90,180][n%2];
if(lv===1)return [()=>mk(`Jari-jari ${r} cm. Berapa diameternya?`,2*r,`d = 2 × ${r} = ${2*r} cm.`,'cm',[r,r+2,r*r]),()=>mk(`Diameter ${2*r} cm. Berapa jari-jarinya?`,r,`r = ${2*r} ÷ 2 = ${r} cm.`,'cm',[2*r,r+2,4*r]),()=>mk(`Diameter ${r7} cm, π = 22/7. Berapa kelilingnya?`,22*k,`K = 22/7 × ${r7} = ${22*k} cm.`,'cm',[r7,44*k,7*r7])][t]();
if(lv===2)return [()=>mk(`Jari-jari ${r7} cm, π = 22/7. Berapa kelilingnya?`,44*k,`K = 2 × 22/7 × ${r7} = ${44*k} cm.`,'cm',[22*k,88*k,2*r7]),()=>mk(`Keliling lingkaran ${r2(6.28*r)} cm, π = 3,14. Berapa diameternya?`,2*r,`d = K ÷ π = ${r2(6.28*r)} ÷ 3,14 = ${2*r} cm.`,'cm',[r,4*r,r2(6.28*r)]),()=>mk(`Jari-jari ${r7} cm, π = 22/7. Berapa luasnya?`,154*k*k,`L = 22/7 × ${r7}² = ${154*k*k} cm².`,'cm²',[44*k,308*k*k,77*k*k])][t]();
return [()=>mk(`Roda berdiameter ${2*r7} cm berputar ${n} kali (π = 22/7). Jarak tempuhnya?`,44*k*n,`K = 22/7 × ${2*r7} = ${44*k} cm. Jarak = ${n} × ${44*k} = ${44*k*n} cm.`,'cm',[44*k,22*k*n,2*r7*n]),()=>mk(`Keliling lingkaran ${44*k} cm, π = 22/7. Berapa jari-jarinya?`,r7,`r = K ÷ 2π = ${44*k} ÷ (44/7) = ${r7} cm.`,'cm',[2*r7,22*k,r7/2]),()=>mk(`Lingkaran berkeliling ${44*k} cm. Berapa panjang busur dengan sudut pusat ${a}°?`,44*k*a/360,`Busur = ${a}/360 × ${44*k} = ${44*k*a/360} cm.`,'cm',[44*k,44*k/3,22*k*2])][t]()}
const qs=(f,n)=>Array.from({length:n},f);
function chk(){BADGES.forEach(b=>{if(b[2]()&&!S.bd.includes(b[1])){S.bd.push(b[1]);save();setTimeout(()=>toast(`Lencana baru: ${b[0]} ${b[1]}`),1600)}})}
function shell(c){return `<div class="wrap"><header class="top"><div class="logo">🏠 Rumah <b>Lingkaran</b></div><div class="xp">⭐ ${S.xp} XP · ${esc(S.name)}</div></header><nav>${TABS.map((t,i)=>`<button class="tab ${(t[0]==='ai'?sfOpen:view===t[0]&&!quiz)?'on':''}" style="--c:${COL[i]}" data-v="${t[0]}">${t[1]}</button>`).join('')}</nav>${c}</div>`}
function home(){const next=L.findIndex((_,i)=>!S.done.includes(i)),tip=S.pre===null?'Mulai dengan pretest agar tahu posisimu.':S.pre>=5?'Pretest-mu bagus! Kamu boleh melompat ke Garasi (Terapkan).':S.pre>=3?'Mulai dari Ruang Tamu (Pahami), lalu lanjut.':'Mulai dari Dapur (Kenali), pelan-pelan saja.';
return `<div class="card"><h1>Halo, ${esc(S.name)}! 👋</h1><p>Jelajahi rumah ini ruang demi ruang. Tiap ruang berisi satu tahap belajar lingkaran, cocok untuk SMP dan SMA.</p><div class="bar"><i style="width:${pct()}%"></i></div><p>Progres ${pct()}% · 💡 ${tip}</p><button class="btn" data-a="go" data-i="${next<0?0:next}">${next<0?'Ulangi materi':'Lanjut: '+L[next][0]}</button> <button class="btn b2" data-a="name">Ubah nama</button> <button class="btn b3" data-a="reset">Reset progres</button></div>
<div class="grid">${Object.entries(ST).map(([s,[e,n,c]],k)=>{const idx=L.map((l,i)=>l[1]===s?i:-1).filter(i=>i>=0);return `<button class="card room" style="--c:${c}" data-a="go" data-i="${idx[0]}"><div class="em">${e}</div><h3>${n}</h3><span class="stage">Tahap ${k+1}: ${s}</span><p>${idx.filter(i=>S.done.includes(i)).length}/${idx.length} materi selesai</p></button>`}).join('')}</div>
<div class="card"><h3>Lencana</h3><div class="badges">${BADGES.map(b=>`<div class="bdg ${b[2]()?'on':''}"><span>${b[0]}</span><small>${b[1]}</small></div>`).join('')}</div></div>`}
function path(){const l=L[open],s=ST[l[1]];return `<div class="card"><h2>Jalur belajar</h2>${L.map((x,i)=>`<button class="lesson ${S.done.includes(i)?'done':''}" style="--c:${ST[x[1]][2]}" data-a="go" data-i="${i}"><span class="num">${S.done.includes(i)?'✓':i+1}</span><span><span class="stage" style="--c:${ST[x[1]][2]}">${ST[x[1]][1]} · ${x[1]}</span><br><b>${x[0]}</b></span></button>`).join('')}</div>
<div class="card" style="--c:${s[2]}"><span class="stage">${s[0]} ${s[1]} · ${l[1]}</span><h2>${open+1}. ${l[0]}</h2><p>${esc(l[2])}</p>${open===1||open===7?DIAG:''}<p class="tip">💡 ${esc(l[3])}</p><button class="btn" data-a="lq">Kerjakan mini kuis</button> <button class="btn b3" data-a="ask" data-p="${esc('Jelaskan materi "'+l[0]+'" dengan contoh benda di rumah, langkah demi langkah.')}">🦊 Tanya Snifox</button>${open<L.length-1?` <button class="btn b2" data-a="go" data-i="${open+1}">Materi berikutnya</button>`:''}</div>`}
function quizView(){const q=quiz;if(q.end)return `<div class="card"><h2>Selesai! 🎉</h2><p class="big">${q.score} / ${q.items.length} benar</p>${q.wr.length?'<h3>Yang perlu diulang</h3>'+q.wr.map(w=>`<p class="tip">❌ ${esc(w[0])}<br>✅ ${esc(w[1][w[2]])}</p>`).join(''):'<p>Sempurna! 🌟</p>'}<button class="btn" data-a="qback">Kembali</button></div>`;const it=q.items[q.i];return `<div class="card"><h3>${q.title} · soal ${q.i+1}/${q.items.length}</h3><p><b>${esc(it[0])}</b></p>${it[1].map((o,k)=>`<button class="opt ${q.sel===undefined?'':k===it[2]?'ok':k===q.sel?'no':''}" data-a="ans" data-k="${k}">${esc(o)}</button>`).join('')}${q.sel!==undefined?`<p class="tip">${q.sel===it[2]?'Benar! ':'Belum tepat. '}${esc(it[3]||'Jawaban benar: '+it[1][it[2]])}</p>${q.sel!==it[2]?`<button class="btn b3" data-a="ask" data-p="${esc('Aku salah menjawab soal ini: '+it[0]+' Jawaban yang benar: '+it[1][it[2]]+'. Tolong jelaskan langkah demi langkah.')}">🦊 Minta Snifox jelaskan</button> `:''}<button class="btn" data-a="qnext">Lanjut</button>`:''}</div>`}
function train(){return `<div class="card"><h2>Latihan 🏋️</h2><p>Soal dibuat acak, jadi bisa diulang terus dengan angka yang berbeda.</p><div class="grid">${[['Mudah',1,'#06d6a0'],['Sedang',2,'#ffb703'],['Menantang',3,'#fb5607']].map(t=>`<button class="card room" style="--c:${t[2]}" data-a="tr" data-l="${t[1]}"><div class="em">${'⭐'.repeat(t[1])}</div><h3>${t[0]}</h3><p>5 soal ${S.tr.includes(t[1])?'· ✓ selesai':''}</p></button>`).join('')}<button class="card room" style="--c:#ff5d8f" data-a="mix"><div class="em">🎲</div><h3>Tantangan Campuran</h3><p>8 soal acak</p></button><button class="card room" style="--c:#8b5cf6" data-a="fin"><div class="em">🏆</div><h3>Evaluasi akhir</h3><p>${S.fin===null?'8 soal':'Skor terakhir '+S.fin+'/8'}${S.pre!==null?' · Pretest '+S.pre+'/'+PRE.length:''}</p></button></div></div>`}
S=(()=>{try{return {...fresh(),...JSON.parse(localStorage.getItem(KEY))}}catch(e){return fresh()}})();
/* ===== SNIFOX: asisten AI berbentuk popup di pojok kanan bawah ===== */
const NARA='Hai! Aku Snifox 🦊, rubah kecil teman belajar lingkaran. Tanyakan apa saja, nanti kujelaskan pelan-pelan!';
// Aman dari HTML liar. Mendukung **tebal**, daftar ("- " atau "* "), dan baris baru.
const fmtMsg=t=>esc(t).replace(/^[ \t]*[*-][ \t]+/gm,'• ').replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\n/g,'<br>');
const bub=m=>`<div class="msg ${m.role==='user'?'me':'bot'}">${fmtMsg(m.content)}</div>`;
async function askAI(){
 const m=chat.slice(-10);
 while(m.length&&m[0].role!=='user')m.shift();
 const r=await fetch('/api/chat',{
  method:'POST',
  headers:{'content-type':'application/json'},
  body:JSON.stringify({
   messages:m,
   context:`Siswa bernama ${S.name} (${S.xp} XP). Materi selesai: ${S.done.length}/${L.length}. Materi terakhir dibuka: ${L[open][0]}. Skor pretest: ${S.pre===null?'belum ada':S.pre+'/'+PRE.length}. Halaman yang sedang dibuka: ${quiz?quiz.title:view}.`
  })
 }).catch(()=>null);
 const d=r?await r.json().catch(()=>({})):({});
 if(!r||!r.ok||!d.reply)throw new Error(d.error||'Snifox belum terhubung. Pastikan server berjalan (node server.js) dan SNIFOXAI_API_KEY sudah diatur di file .env.');
 return d.reply;
}

let sfOpen=false,unread=0,sfGen=0;
const sfRoot=document.createElement('div');
sfRoot.id='sf';
sfRoot.innerHTML=`
<button id="sf-fab" class="sf-fab" type="button" aria-label="Buka Snifox, asisten AI" aria-expanded="false" aria-controls="sf-panel"><span class="sf-face" aria-hidden="true">🦊</span><span id="sf-badge" class="sf-badge" hidden></span></button>
<div id="sf-tease" class="sf-tease" hidden><button type="button" class="sf-tease-t" data-s="open">Halo! Aku <b>Snifox</b> 🦊<br>Mau tanya soal lingkaran?</button><button type="button" class="sf-x" data-s="tease-x" aria-label="Tutup sapaan">×</button></div>
<section id="sf-panel" class="sf-panel" role="dialog" aria-label="Snifox, asisten AI" hidden>
 <header class="sf-head">
  <span id="sf-ava" class="sf-ava" aria-hidden="true">🦊</span>
  <div class="sf-title"><b>Snifox</b><small id="sf-stat">Online · siap membantu</small></div>
  <button type="button" class="sf-ic" data-s="clear" title="Mulai obrolan baru" aria-label="Mulai obrolan baru">🧹</button>
  <button type="button" class="sf-ic" data-s="close" title="Tutup" aria-label="Tutup Snifox">✕</button>
 </header>
 <div id="sf-chat" class="sf-chat" role="log"></div>
 <div id="sf-chips" class="sf-chips"></div>
 <div class="sf-row"><input id="sf-input" maxlength="300" autocomplete="off" placeholder="Tanya Snifox soal lingkaran..." aria-label="Pertanyaan untuk Snifox"><button id="sf-send" type="button" class="btn" data-s="send">Kirim</button></div>
 <p class="sf-note">Jawaban AI bisa keliru, jadi cocokkan dengan materi belajar.</p>
</section>`;
document.body.appendChild(sfRoot);
const sfFab=$('sf-fab'),sfPanel=$('sf-panel'),sfChat=$('sf-chat'),sfInput=$('sf-input'),sfSend=$('sf-send'),sfTease=$('sf-tease'),sfAva=$('sf-ava'),sfStat=$('sf-stat'),sfBadge=$('sf-badge'),sfChips=$('sf-chips');
const sfDesktop=()=>matchMedia('(pointer:fine)').matches;

function sfGreeting(){sfChat.innerHTML=`<div class="msg bot">${esc(NARA)}</div>`+chat.map(bub).join('')}
function sfAdd(html){const d=document.createElement('div');d.innerHTML=html;const e=d.firstElementChild;sfChat.appendChild(e);sfChat.scrollTop=sfChat.scrollHeight;return e}
function sfBadgeUpdate(){sfBadge.hidden=!unread;sfBadge.textContent=unread}
function sfTeaseOff(){sfTease.hidden=true;try{sessionStorage.setItem('sfTease','1')}catch(e){}}
// Ekspresi Snifox: 'think' = sedang berpikir, 'cheer' = baru menjawab.
function sfMood(m){sfAva.classList.remove('think','cheer');if(m)sfAva.classList.add(m);sfStat.textContent=m==='think'?'Sedang berpikir…':'Online · siap membantu'}
// Saran pertanyaan menyesuaikan halaman yang sedang dibuka.
function sfSuggest(){
 const by={
  path:[`Jelaskan "${L[open][0]}" dengan contoh di rumah`,'Beri aku satu soal latihan tentang materi ini','Apa kesalahan yang sering terjadi di materi ini?'],
  sim:['Kenapa luas jadi 4 kali lipat kalau r dua kali?','Apa hubungan r, d, dan keliling?','Beri aku soal latihan'],
  calc:['Kapan pakai π = 22/7 atau 3,14?','Bagaimana mencari r kalau yang diketahui keliling?','Beri aku soal latihan'],
  train:['Beri aku tips mengerjakan soal cerita lingkaran','Apa beda keliling dan luas?','Beri aku soal latihan']
 };
 const list=quiz?by.train:(by[view]||['Apa beda keliling dan luas?','Kapan pakai 22/7?','Beri aku soal latihan']);
 sfChips.innerHTML=busy?'':list.map(p=>`<button type="button" class="chip" data-s="chip" data-p="${esc(p)}">${esc(p)}</button>`).join('');
}
function sfSet(o){
 if(o===sfOpen)return;
 sfOpen=o;
 sfFab.setAttribute('aria-expanded',String(o));
 sfFab.setAttribute('aria-label',o?'Tutup Snifox':'Buka Snifox, asisten AI');
 sfFab.classList.toggle('on',o);
 const tab=document.querySelector('.tab[data-v="ai"]');if(tab)tab.classList.toggle('on',o);
 clearTimeout(sfPanel._t);
 if(o){
  sfTeaseOff();unread=0;sfBadgeUpdate();
  sfPanel.classList.remove('out');sfPanel.hidden=false;
  sfSuggest();sfChat.scrollTop=sfChat.scrollHeight;
  if(sfDesktop())sfInput.focus();
 }else{
  sfPanel.classList.add('out');
  sfPanel._t=setTimeout(()=>{sfPanel.hidden=true;sfPanel.classList.remove('out')},180);
 }
}
function sfClear(){sfGen++;chat=[];busy=false;sfSend.disabled=false;sfGreeting();sfMood();sfSuggest()}
async function send(text){
 const t=String(text??sfInput.value).trim().slice(0,300);
 if(!t||busy)return;
 sfInput.value='';
 sfChat.querySelectorAll('.err').forEach(x=>x.remove());
 chat.push({role:'user',content:t});
 const mine=sfAdd(bub(chat[chat.length-1]));
 const typ=sfAdd('<div class="msg bot">Snifox sedang berpikir<span class="dots"></span></div>');
 const gen=sfGen;
 busy=true;sfSend.disabled=true;sfMood('think');sfSuggest();
 try{
  const r=await askAI();
  if(gen!==sfGen)return;
  chat.push({role:'assistant',content:r});
  typ.remove();
  sfAdd(bub(chat[chat.length-1]));
  sfMood('cheer');
  if(!sfOpen){unread++;sfBadgeUpdate()}
 }catch(e){
  if(gen!==sfGen)return;
  chat.pop();mine.remove();typ.remove();
  sfAdd(`<div class="msg err">⚠️ ${esc(e.message||'Gagal terhubung')}</div>`);
  sfInput.value=t;sfMood();
 }
 busy=false;sfSend.disabled=false;sfSuggest();
 if(sfOpen&&sfDesktop())sfInput.focus();
}
// Dipakai tombol "Tanya Snifox" di materi dan di pembahasan kuis.
function askSnifox(text){
 sfSet(true);
 if(busy){toast('Snifox masih menjawab, tunggu sebentar ya 🦊');return}
 send(text);
}
sfFab.addEventListener('click',()=>sfSet(!sfOpen));
sfRoot.addEventListener('click',e=>{
 const b=e.target.closest('[data-s]');if(!b)return;
 const a=b.dataset.s;
 if(a==='open')sfSet(true);
 else if(a==='tease-x')sfTeaseOff();
 else if(a==='close'){sfSet(false);sfFab.focus()}
 else if(a==='clear')sfClear();
 else if(a==='send')send();
 else if(a==='chip')send(b.dataset.p);
});
sfInput.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();send()}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&sfOpen){sfSet(false);sfFab.focus()}});
sfGreeting();sfMood();
// Sapaan kecil muncul sekali per sesi browser.
try{if(!sessionStorage.getItem('sfTease'))setTimeout(()=>{if(sfOpen)return;sfTease.hidden=false;setTimeout(()=>{if(!sfTease.hidden)sfTeaseOff()},14000)},3500)}catch(e){}
function startQuiz(items,title,cb){quiz={items,i:0,score:0,title,cb,wr:[]}}
function render(){let c;if(quiz)c=quizView();else c={home,path,pre,train,sim,calc}[view]();app.innerHTML=shell(c);if(view==='sim'&&!quiz)upSim();sfSuggest()}
app.addEventListener('click',e=>{const v=e.target.closest('[data-v]');if(v){if(v.dataset.v==='ai'){sfSet(!sfOpen);return}view=v.dataset.v;quiz=null;render();return}const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a;
if(a==='go'){open=+b.dataset.i;view='path';render();scrollTo({top:document.body.scrollHeight,behavior:'smooth'})}
else if(a==='name'){const n=prompt('Siapa nama panggilanmu?',S.name);if(n&&n.trim()){S.name=n.trim().slice(0,20);save();render()}}
else if(a==='reset'){if(confirm('Hapus seluruh progres di browser ini?')){try{localStorage.removeItem(KEY)}catch(x){}S=fresh();sfClear();quiz=null;view='home';render();toast('Progres direset')}}
else if(a==='lq'){const l=L[open],i=open;startQuiz([[l[4],l[5],l[6],l[7]]],'Mini kuis',s=>{if(s&&!S.done.includes(i)){S.done.push(i);xp(20,'materi selesai')}chk()});render()}
else if(a==='pre'){startQuiz(PRE.map(p=>[p[0],p[1],p[2],'']),'Pretest',s=>{S.pre=s;xp(30,'pretest selesai')});render()}
else if(a==='tr'){const lv=+b.dataset.l;startQuiz(qs(()=>genQ(lv),5),'Latihan level '+lv,s=>{if(s>=4&&!S.tr.includes(lv)){S.tr.push(lv);xp(30,'level selesai')}else xp(s*3,'latihan')});render()}
else if(a==='mix'){startQuiz(qs(()=>genQ(rnd(1,3)),8),'Tantangan Campuran',s=>xp(s*5,'tantangan'));render()}
else if(a==='fin'){startQuiz([1,1,2,2,2,3,3,3].map(genQ),'Evaluasi akhir',s=>{S.fin=s;xp(s*6,'evaluasi akhir')});render()}
else if(a==='ans'&&quiz.sel===undefined){const k=+b.dataset.k,it=quiz.items[quiz.i];quiz.sel=k;if(k===it[2]){quiz.score++;const r=b.getBoundingClientRect();burst(r.left+r.width/2,r.top)}else quiz.wr.push(it);render()}
else if(a==='qnext'){quiz.sel=undefined;quiz.i++;if(quiz.i>=quiz.items.length){quiz.end=true;quiz.cb(quiz.score);chk()}render()}
else if(a==='qback'){quiz=null;render()}
else if(a==='calc')doCalc();
else if(a==='ask')askSnifox(b.dataset.p);
});
app.addEventListener('input',e=>{if(e.target.id==='rr')upSim()});
document.addEventListener('pointerdown',e=>{const el=e.target.closest('.btn,.tab,.lesson,.opt,.room,.chip');if(!el)return;el.classList.remove('pop');void el.offsetWidth;el.classList.add('pop');if(el.classList.contains('btn')){const r=el.getBoundingClientRect(),s=document.createElement('i');s.className='rip';s.style.cssText=`width:30px;height:30px;left:${e.clientX-r.left-15}px;top:${e.clientY-r.top-15}px`;el.appendChild(s);setTimeout(()=>s.remove(),600)}});
render();
