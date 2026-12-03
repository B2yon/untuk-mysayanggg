/* ====== EDIT BAGIAN INI ====== */
const CFG={
  name:"Manda",
  /* Background music: taruh file di folder musik/ . Kosongin ("") kalau mau pakai musik ambient bawaan. */
  bgm:"musik/bgm.wav",
  /* Playlist lagu kalian (opsional). Tambah baris sesuai kebutuhan. */
  songs:[
    {t:"Thinking Out Loud",s:"ed shereen",src:"musik/lagu1.mp3"},
    {t:"Blessed",s:"Daniel Caesar",src:"musik/lagu2.mp3"}
  ],
  photos:[
    {t:"Pertama kali foto bareng kakak fq yang cantik",src:"foto/1.jpeg",s:"KAKAK FQ AKUUU CANTIK BANGET"},
    {t:"AKUUUU LOMPAT ",src:"foto/2.jpeg",s:"SUMOAH GAK BOONG AKU SENEG BANGET LIAT INI🤣🤣"},
    {t:"SI BRO NGAPAIN😂",src:"foto/3.jpeg",s:"ANAK HILANGGGGG."},
    {t:"bwhahahhahahah",src:"foto/4.jpeg",s:"akuuu kalau liat ini senyum swenyum🤣🤣🤣."},
    {t:"MY CANTIKKK",src:"foto/5.jpeg",s:"NGAPAINN AJAAA TETEP CANTIK"},
    {t:"BOCILLL ROBLOX",src:"foto/6.jpeg",s:"BOCILLL DULU NGODE NGODE😂😂."}
  ],
  letter:[
    "Hai Manda,",
    "Aku nggak jago bikin kata-kata puitis, tapi I’ll try my best. Intinya, aku seneng banget bisa kenal kamuuu sayanggg.",
    "kamuuu itu orang yang special buat akuuu. akuuuuu buattt ini ngetik sendiri btwww hehehe, akuuuu sayanggg sama kamuuu",
    "Thank you udah sabar sama aku, kamuuuu jugaaaa udahhh baik sama akuuu, kamuuuu peduliii samaaa akuuuuu, terimakasih untuk semuanyaaa sayanggg ",
    "AKU SAYANG KAMUUUUUUUUUUUUUUUUU❤️❤️❤️❤️❤️,",
    "— Rangga"
  ],
  notes:[
    ["Cara kamu ketawa","SUKAKKK LIATTT SENYUMAN KAMUUUU"],
    ["Kamu itu sabar","MAKASIHHHHH UDAHHH SELALU SABAR SAMA COWOK CEMBUYRUAN KAYQAK ACUU HEHEHE"],
    ["Pelukan","AKUUUUUUUU MAUUU PELUK KAMUUU "],
    ["Semangat kamu","MAKASIHHHHHHH SUDAHHHHH SEMANGATINNN AKUU TERUSSSS."]
  ],
  quiz:[
    /* format opsi: [teks, reaksi, ditolak?]  ditolak=true -> bisa dipencet tapi ketolak, nggak lanjut. Tanpa true = bisa dipilih. */
    {q:"Do you love me?",a:[["Yesss","WOWWWWWW BENERAN??."],["Ofcourseee","BOOHOONGGG INI MAH."],["Sayanggg bangetttttttt","Aku Lebih sayanggggg kamuuuuu."],["Biasaaaaa ajaaaa🙄","tetotttttttttt.",true]]},
    {q:"Kalauuuu akuuu cemburuan kamuu marah apaa enggak?",a:[["MARAHHHHH","Yahhhhhhhh😭😭😭😭",true],["SEDIHHHH","huhuhuhuhuuhhuh😭.",true],["TAKUTTTT","KAMU KIRA AKU APA HAH",true],["TETEP SAYANG","Aku terharu😢😢😢😢."]]},
    {q:"KAMUUU SERINGGG KANGENN SAMA AKU APA ENGGAK?",a:[["ENGGAK PERNAH","BOHONGGGGGGGG100%",true],["NEVERRR","Never? oooooooo gituuuuuuu😒. Next.",true],["JARANG","BOHONGGGGGGGGGGG",true],["SELALU KANGEN","Aku juga selalu kangennnnnnn huhuhuhuhu😓😓😓😫"]]},
    {q:"Seberapaaa sayangg samaa aku",a:[["100%","OAMAYYGOOOOODDDD ILOVEYOUTOOOOOOO❤️❤️❤️❤️❤️"],["50%","SETENGAH SETENGAH BANGET SIH",true],["20%","HUHUHUHUHUHUH😭😭😭😭😭.",true],["0%","JAHAAAATTTTTTTTT😭😭😭😭",true]]},
    {q:"Siapaaa paling lucu",a:[["Alex","yeuuuuuuuuuuuuu.",true],["Kori","i miss koriii tapi maaf jawban nya salahh😅.",true],["Akmal","broooooooooo tinggalll satu ituu di bawahh😭.",true],["Rangga","OMAYGODDDD😭😭😓"]]},
  ],
  secret:"YEAYYYYYYY SUDAHHH SMPAIII AKHIRRRRR,Mandaaaaa........ akuuuuuuu sayangggg bangettt samaaaaaa kamuuuuu, akuuuu harappp kamuu enggak pernah bosennn sama akuuu, akuuuuu harappp kamuu seneng samaaa akuuuu, kamuuu ituuu orang yang special banget buat akuuuuu mandaaaaa, akuuu harappp kamuu selalu sehattt dannnnn happy terus hehehhee,akuuuuuu haraappppp kamuuuuu engakkkk marahhhh akuuu tinggalin 2 jammmmm hehehe"
};
/* ============================= */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
$("#hello").textContent="Hai, "+CFG.name;
/* ---------- AUDIO ---------- */
let ac,master,an,bgG,bgOn=false,bgTimer,step=0;
const CH=[[261.6,329.6,392,493.9],[220,261.6,329.6,392],[174.6,220,261.6,329.6],[196,246.9,293.7,392]];
function init(){if(ac){ac.resume();return}
 ac=new (window.AudioContext||window.webkitAudioContext)();master=ac.createGain();master.gain.value=.9;
 an=ac.createAnalyser();an.fftSize=64;master.connect(an);an.connect(ac.destination);
 bgG=ac.createGain();bgG.gain.value=0;bgG.connect(master);}
function tone(f,t,d,type,v,dest,a){const o=ac.createOscillator(),g=ac.createGain();o.type=type||"sine";o.frequency.value=f;
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+(a||.01));g.gain.exponentialRampToValueAtTime(.0001,t+d);
 o.connect(g);g.connect(dest||master);o.start(t);o.stop(t+d+.05);}
function bgTick(){const t=ac.currentTime+.05,i=step%8,ch=CH[Math.floor(step/8)%4];
 if(i==0)ch.forEach(f=>tone(f/2,t,4.2,"sine",.07,bgG,1.2));
 tone(ch[[0,2,1,3,2,1,3,2][i]]*2,t,1.6,"triangle",.06,bgG,.02);step++;}
function setBg(on){if(!ac)return;bgOn=on;clearInterval(bgTimer);
 bgG.gain.cancelScheduledValues(ac.currentTime);bgG.gain.linearRampToValueAtTime(on?1:0,ac.currentTime+1);
 if(on)bgTimer=setInterval(bgTick,500);refresh();}
const sfx={
 click(){if(!ac)return;const t=ac.currentTime;tone(1175,t,.25,"sine",.12);tone(1760,t+.05,.3,"sine",.08)},
 good(){if(!ac)return;const t=ac.currentTime;[523,659,784,1047].forEach((f,i)=>tone(f,t+i*.08,.5,"triangle",.15))},
 bad(){if(!ac)return;const t=ac.currentTime;tone(220,t,.4,"sawtooth",.08);tone(165,t+.15,.5,"sawtooth",.08)},
 tick(){if(!ac)return;tone(1800+Math.random()*400,ac.currentTime,.04,"square",.03)},
 whoosh(){if(!ac)return;const t=ac.currentTime,o=ac.createOscillator(),g=ac.createGain();o.type="sine";o.frequency.setValueAtTime(300,t);o.frequency.exponentialRampToValueAtTime(1200,t+.35);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.07,t+.1);g.gain.exponentialRampToValueAtTime(.0001,t+.4);o.connect(g);g.connect(master);o.start(t);o.stop(t+.45)},
 magic(){if(!ac)return;const t=ac.currentTime;[784,988,1175,1568,1976,2349].forEach((f,i)=>tone(f,t+i*.1,1,"sine",.1))}
};
/* ---------- TRACKS ---------- */
const audio=new Audio();let srcNode;
let tracks=[{t:CFG.bgm?"Background Music":"Our Ambient Theme",s:CFG.bgm?"lagu utama":"built-in",src:CFG.bgm||null}].concat(CFG.songs||[]),cur=0;
function playing(){return tracks[cur].src?!audio.paused:bgOn}
function refresh(){const p=playing();$("#mt").textContent="♪ Musik: "+(p?"on":"off");$("#pp").textContent=p?"❚❚ Pause":"▶ Play";$("#vinyl").classList.toggle("play",p);}
function toggle(){init();const tr=tracks[cur];if(tr.src){audio.paused?audio.play():audio.pause();setTimeout(refresh,50)}else setBg(!bgOn)}
function playTrack(i){init();cur=i;const tr=tracks[i];audio.pause();
 if(tr.src){setBg(false);audio.src=tr.src;audio.loop=(i==0);if(!srcNode){srcNode=ac.createMediaElementSource(audio);srcNode.connect(master)}audio.play();}else setBg(true);
 drawTl();setTimeout(refresh,60);}
function drawTl(){$("#tl").innerHTML=tracks.map((t,i)=>`<div class="trk ${i==cur?"on":""}" data-i="${i}"><span>${i==cur?"♪ ":""}${t.t}</span><span style="color:var(--mut)">${t.s}</span></div>`).join("");
 $$(".trk").forEach(e=>e.onclick=()=>{sfx.click();playTrack(+e.dataset.i)})}
$("#addsong").onchange=e=>{[...e.target.files].forEach(f=>tracks.push({t:f.name.replace(/\.[^.]+$/,""),s:"lagu kita",src:URL.createObjectURL(f)}));drawTl();sfx.good()};
audio.onended=()=>{cur+1<tracks.length?playTrack(cur+1):refresh()};audio.onpause=refresh;audio.onplay=refresh;
$("#mt").onclick=()=>{toggle()};$("#pp").onclick=()=>{sfx.click();toggle()};drawTl();
/* ---------- VFX ---------- */
const cv=$("#fx"),cx=cv.getContext("2d");let W,H,P=[];const COL=["#D9B8B0","#A66B70","#F5EEEA","#c98a92"];
function rs(){const d=devicePixelRatio||1;W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0)}rs();addEventListener("resize",rs);
function heart(x,y,s){cx.beginPath();cx.moveTo(x,y+s*.3);cx.bezierCurveTo(x,y-s*.3,x-s,y-s*.3,x-s,y+s*.3);cx.bezierCurveTo(x-s,y+s*.8,x,y+s*.9,x,y+s*1.2);cx.bezierCurveTo(x,y+s*.9,x+s,y+s*.8,x+s,y+s*.3);cx.bezierCurveTo(x+s,y-s*.3,x,y-s*.3,x,y+s*.3);cx.fill()}
function add(x,y,k,o){P.push(Object.assign({x,y,k,vx:0,vy:0,g:0,r:6,rot:Math.random()*6,vr:(Math.random()-.5)*.1,life:1,dl:.01,c:COL[Math.random()*4|0],ph:Math.random()*6},o))}
function burst(x,y,n,k){for(let i=0;i<n;i++){const a=Math.random()*6.28,s=1.5+Math.random()*4;add(x,y,k||(Math.random()<.5?"heart":"spark"),{vx:Math.cos(a)*s,vy:Math.sin(a)*s-2,g:.07,r:4+Math.random()*7,dl:.012+Math.random()*.01})}}
function rain(n){for(let i=0;i<n;i++)add(Math.random()*W,-20-Math.random()*H*.4,Math.random()<.6?"heart":"petal",{vy:2+Math.random()*3,r:6+Math.random()*8,dl:.003})}
function loop(){cx.clearRect(0,0,W,H);
 if(Math.random()<.05&&P.length<70)add(Math.random()*W,-20,"petal",{vy:.7+Math.random(),r:6+Math.random()*6,dl:.0012});
 P=P.filter(p=>p.life>0&&p.y<H+40);
 for(const p of P){p.x+=p.vx+(p.k=="petal"?Math.sin(p.ph+=.03)*.8:0);p.y+=p.vy;p.vy+=p.g;p.rot+=p.vr;p.life-=p.dl;
  cx.globalAlpha=Math.max(0,Math.min(1,p.life*1.5))*(p.k=="petal"?.7:1);cx.fillStyle=p.c;
  if(p.k=="heart")heart(p.x,p.y,p.r);
  else if(p.k=="spark"){cx.save();cx.translate(p.x,p.y);cx.rotate(p.rot);cx.fillRect(-p.r/2,-1,p.r,2);cx.fillRect(-1,-p.r/2,2,p.r);cx.restore()}
  else{cx.save();cx.translate(p.x,p.y);cx.rotate(p.rot);cx.beginPath();cx.ellipse(0,0,p.r,p.r*.55,0,0,6.28);cx.fill();cx.restore()}}
 cx.globalAlpha=1;requestAnimationFrame(loop)}loop();
addEventListener("pointerdown",e=>{if(e.target.closest("input"))return;burst(e.clientX,e.clientY,10);if(ac)sfx.click()});
let lm=0;addEventListener("pointermove",e=>{if(Date.now()-lm>60){lm=Date.now();add(e.clientX,e.clientY,"spark",{r:5,vy:.5,g:.02,dl:.03,vx:(Math.random()-.5)})}});
/* ---------- VIZ ---------- */
const vz=$("#viz"),vc=vz.getContext("2d");
(function v(){if($("#music").classList.contains("on")){vc.clearRect(0,0,600,140);
 if(an){const d=new Uint8Array(an.frequencyBinCount);an.getByteFrequencyData(d);vc.fillStyle="#A66B70";
  for(let i=0;i<d.length;i++){const h=Math.max(4,d[i]/255*130);vc.fillRect(i*(600/d.length)+3,140-h,600/d.length-6,h)}}}
 requestAnimationFrame(v)})();
/* ---------- GALLERY ---------- */
const grid=$("#grid");let li=0;
CFG.photos.forEach((p,i)=>{const d=document.createElement("div");d.className="tile";d.innerHTML=`<span>${p.t}</span>`;if(p.src)d.style.backgroundImage=`url(${p.src})`;d.onclick=()=>{li=i;sfx.magic();openLb()};p.el=d;grid.appendChild(d)});
function openLb(){const p=CFG.photos[li];$("#lbh").textContent=p.t;$("#lbp").textContent=p.s;$("#lbi").style.backgroundImage=p.src?`url(${p.src})`:"";$("#lb").classList.add("on");burst(W/2,H/2,18,"heart")}
$("#lbx").onclick=()=>{sfx.click();$("#lb").classList.remove("on")};
$("#lbf").onchange=e=>{const f=e.target.files[0];if(!f)return;const p=CFG.photos[li];p.src=URL.createObjectURL(f);p.el.style.backgroundImage=`url(${p.src})`;$("#lbi").style.backgroundImage=`url(${p.src})`;sfx.good()};
/* ---------- LETTER ---------- */
let opened=false;
function typeTo(el,txt,done){let i=0;(function n(){if(i<=txt.length){el.textContent=txt.slice(0,i);if(i%3==0)sfx.tick();i++;setTimeout(n,26)}else done&&done()})()}
$("#env").onclick=()=>{init();if(opened)return;opened=true;$("#env").classList.add("open");sfx.magic();burst(W/2,H/2,30);
 setTimeout(()=>{$("#env").style.display="none";const pp=$("#paper");pp.classList.add("on");let k=0;
  (function nx(){if(k>=CFG.letter.length)return;const p=document.createElement("p");pp.appendChild(p);typeTo(p,CFG.letter[k++],()=>setTimeout(nx,350))})()},1100)};
CFG.notes.forEach(n=>{const d=document.createElement("div");d.className="note";d.innerHTML=`<div class="ni"><div class="nf">${n[0]}</div><div class="nb">${n[1]}</div></div>`;
 d.onclick=e=>{d.classList.toggle("f");sfx.click();burst(e.clientX,e.clientY,8,"heart")};$("#notes").appendChild(d)});
/* ---------- QUIZ ---------- */
let qi=0,sc=0;
function showQ(){const q=CFG.quiz[qi],z=$("#quiz");
 z.innerHTML=`<div class="bar"><i style="width:${qi/CFG.quiz.length*100}%"></i></div><h3 style="font-size:22px;line-height:1.4">${q.q}</h3>`;
 q.a.forEach(a=>{const b=document.createElement("button");b.className="btn opt";b.textContent=a[0];
  b.onclick=()=>{if(z.dataset.lock)return;const r=b.getBoundingClientRect();
   let f=z.querySelector(".fb");if(!f){f=document.createElement("p");f.className="sub fb";f.style.marginTop="14px";z.appendChild(f)}
   f.textContent=a[1];
   if(a[2]){/* ditolak: kena shake, tombol "kabur", nggak lanjut */
    sfx.bad();burst(r.left+r.width/2,r.top,10,"spark");b.classList.remove("no");void b.offsetWidth;b.classList.add("no");
    b.textContent="✕ ditolak";setTimeout(()=>{b.textContent=a[0]},900);return}
   z.dataset.lock=1;b.classList.add("ok");sfx.good();burst(r.left+r.width/2,r.top,24);
   setTimeout(()=>{delete z.dataset.lock;++qi<CFG.quiz.length?showQ():end()},1700)};z.appendChild(b)})}
function end(){const z=$("#quiz");z.innerHTML=`<div class="bar"><i style="width:100%"></i></div><p class="sub">Akhirnya semua soal lolos juga. Pinter. Ini hadiahnya:</p><button class="btn main" id="gift">Buka hadiah ♥</button>`;
 $("#gift").onclick=()=>{init();sfx.magic();rain(70);burst(W/2,H/2,40,"heart");z.innerHTML=`<p class="reveal" id="rv"></p>`;typeTo($("#rv"),CFG.secret,()=>{rain(50)})}}
showQ();
/* ---------- ROUTER ---------- */
const PG=["home","gallery","music","letter","secret"];let first=true;
function route(){let h=location.hash.slice(1);if(!PG.includes(h))h="home";
 $$(".page").forEach(p=>p.classList.toggle("on",p.id==h));$$("#tabs a").forEach(a=>a.classList.toggle("on",a.hash=="#"+h));
 scrollTo(0,0);if(!first)sfx.whoosh();first=false;if(h=="home"||h=="secret")burst(W/2,H*.4,12,"heart")}
addEventListener("hashchange",route);route();
$("#start").addEventListener("click",()=>{init();if(!playing())playTrack(cur);sfx.good();burst(W/2,H*.7,40)});
