{
const M=document.getElementById('m'),TOP=document.getElementById('top');
const $=(s,r=M)=>r.querySelector(s),$$=(s,r=M)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const shuf=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const U=n=>D.p[n-1],term=n=>n<9?1:2,TN={1:'الفصل الأول',2:'الفصل الثاني'};

/* saved on this device only */
const KEY='qiraa-sg1-v1',S={q:{},m:{},words:[],speed:1,rep:false,tr:false,b:{}};
const load=d=>{if(d&&typeof d==='object')for(const k in S)if(typeof d[k]===typeof S[k]&&Array.isArray(d[k])===Array.isArray(S[k])&&d[k]!==null)S[k]=d[k]};
let old=null;try{old=JSON.parse(localStorage.getItem(KEY));load(old)}catch(e){}
if(!(S.speed in [0,1,2,3]))S.speed=1;
/* best result of each level, as right answers out of 3; results saved by earlier versions of the page are converted, names are dropped */
if(old&&old.pl){const w=(old.pl[old.who]||{}).b||{};for(const u in w)for(const l of[1,2,3])if(w[u][l])(S.b[u]=S.b[u]||{})[l]=Math.min(3,Math.round(w[u][l]/(l*10)))}
for(const u in S.q)(S.b[u]=S.b[u]||{})[1]=Math.max(S.b[u][1]||0,Math.min(3,S.q[u]>>1));S.q={};S.m={};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
if(old&&(old.pl||old.q))save();

const I={spk:'<path d="M3 9v6h4l5 5V4L7 9zm13.500 3a4.500 4.500 0 0 0-2.500-4v8a4.500 4.500 0 0 0 2.500-4zM14 3.200v2.100a7 7 0 0 1 0 13.400v2.100a9 9 0 0 0 0-17.600z"/>',play:'<path d="M7 4v16l13-8z"/>',pause:'<path d="M6 4h4v16H6zm8 0h4v16h-4z"/>',next:'<path d="M5 4l10 8-10 8zM16 4h3v16h-3z"/>',prev:'<path d="M19 4L9 12l10 8zM5 4h3v16H5z"/>',x:'<path d="M19 6.400L17.600 5 12 10.600 6.400 5 5 6.400l5.600 5.600L5 17.600 6.400 19l5.600-5.600 5.600 5.600 1.400-1.400-5.600-5.600z"/>'};
const ic=n=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;

/* ---- sound: short clips through Web Audio, whole passages through one <audio> ---- */
let AC=null,cur=null,tick=0,raf=0,urls={};const bufs={},files={},A=new Audio();A.preload='auto';
const RS=[.55,.7,.85,1],SN=['بطيء جدًا','بطيء','متوسط','طبيعي'];
const ac=()=>{if(!AC){const C=window.AudioContext||window.webkitAudioContext;try{AC=new C({sampleRate:24000})}catch(e){AC=new C()}}return AC};
const media=()=>{try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}};
const bytes=f=>files[f]||(files[f]=fetch('audio/'+f).then(r=>{if(!r.ok)throw Error(r.status);return r.arrayBuffer()}).catch(e=>{delete files[f];throw e}));
const buf=f=>bufs[f]||(bufs[f]=bytes(f).then(b=>new Promise((ok,no)=>ac().decodeAudioData(b.slice(0),ok,no))).catch(e=>{delete bufs[f];throw e}));
const warm=f=>{bytes(f).catch(()=>{})};
const stop=()=>{if(cur){try{cur.stop()}catch(e){}cur=null}},halt=()=>{if(!A.paused)A.pause()};
const wf=u=>`w${u}${D.v}.mp3`;
async function word(u,k,slow){const t=++tick;stop();halt();const p=U(u).m[(slow?'~':'')+k];if(!p)return;media();
  try{const c=ac();if(c.state!=='running')c.resume();const b=await buf(wf(u));if(t!==tick)return;const s=c.createBufferSource();s.buffer=b;s.connect(c.destination);s.start(0,Math.max(0,p[0]-.03),p[1]+.09);cur=s}
  catch(e){toast('تعذّر تشغيل الصوت، تأكد من الاتصال ثم حاول مرة أخرى.')}}
function beep(ok){try{const c=ac(),t=c.currentTime;(ok?[660,880]:[220,175]).forEach((f,i)=>{const o=c.createOscillator(),g=c.createGain();o.type=ok?'sine':'triangle';o.frequency.value=f;g.gain.setValueAtTime(.0001,t+i*.1);g.gain.linearRampToValueAtTime(.1,t+i*.1+.02);g.gain.linearRampToValueAtTime(.0001,t+i*.1+.14);o.connect(g).connect(c.destination);o.start(t+i*.1);o.stop(t+i*.1+.16)})}catch(e){}}
let tt;function toast(m){let e=document.getElementById('toast');if(!e){e=document.createElement('p');e.id='toast';e.setAttribute('role','status');e.style.cssText='position:fixed;inset:auto 16px 96px;margin:auto;max-width:420px;background:var(--ink);color:#fff;padding:12px 18px;border-radius:12px;text-align:center;font-weight:700;z-index:40';document.body.append(e)}e.textContent=m;e.hidden=false;clearTimeout(tt);tt=setTimeout(()=>e.hidden=true,2800)}
/* ---- three levels of three questions ---- */
const LV={1:['المستوى 1','المستكشف','الجواب موجود في القطعة، ابحث عنه.'],2:['المستوى 2','المحلل','اربط الأفكار لتصل إلى الجواب.'],3:['المستوى 3','الخبير','فكّر واستنتج مما قرأت.']};
const bu=u=>S.b[u]||{},done=u=>[1,2,3].filter(l=>bu(u)[l]>=2).length;
const has=(w,u)=>S.words.some(x=>x.k===w&&x.u===u),keep=(k,w,ar,u)=>{if(!has(k,u)){S.words.unshift({k,w,ar,u});save()}};

/* ---- shell ---- */
let leave=null;
function view(html,tab){if(leave){leave();leave=null}tick++;stop();halt();M.innerHTML=html;scrollTo(0,0);for(const a of TOP.querySelectorAll('a'))a.getAttribute('href')===tab?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')}
/* one picture out of a vertical strip */
const pc=(f,i,n=10,c='')=>`<span class="pc${c?' '+c:''}" aria-hidden="true" style="background-image:url(img/${f}.webp);background-size:100% ${n}00%;background-position:0 ${(i*100/(n-1)).toFixed(3)}%"></span>`;
const TT={4:'Lapland: <em>The Land of the Midnight Sun</em>',9:'Follow Your <em>Dream</em>',11:'Schooldays: <em>School Around the World</em>',13:'<span>The Iguassu</span> <em>Falls</em>',14:'Eid <em>Celebrations</em>',15:'<span>A Real</span> <em>Giant</em>',3:'Museum <em>of</em> Science',16:'Favorite Foods–<br>Around the World'};
const title=(p,tag='h2')=>`<${tag} class="tt t-${p.u}" lang="en">${TT[p.u]||esc(p.title)}</${tag}>`;

/* ---- home ---- */
const card=p=>{const u=p.u,n=done(u);
  return`<a class="card" href="#unit-${u}"><div class="mini p-${u}"><img src="img/b-card${u}.webp" alt="" width="640" height="320" loading="lazy">${title(p,'span')}</div><div><span class="un">الوحدة ${u}</span><p class="ti">${p.ar}</p><small>صفحة ${p.pg} في الكتاب</small>${n?`<small class="d">أنجزت ${n} من 3 مستويات</small>`:''}</div></a>`};
function home(t){
  view(`<section class="hero"><div class="w"><h1>قطع القراءة</h1><p class="lvl">أول متوسط</p><p style="max-width:36em">القطع كما في كتابك. استمع بالسرعة التي تناسبك، واضغط أي كلمة لتسمعها وترى معناها، ثم اختبر فهمك بأسئلة من ثلاثة مستويات.</p></div></section>
  <div class="w">${[1,2].map(n=>`<section class="sem s${n}" id="t${n}"><div class="semh"><h2>${TN[n]}</h2><p>${n===1?'الوحدات 1 إلى 8':'الوحدات 9 إلى 16'}</p></div><div class="cards">${D.p.filter(p=>term(p.u)===n).map(card).join('')}</div></section>`).join('')}</div>`,t?'#term-'+t:'');
  if(t)document.getElementById('t'+t).scrollIntoView()}

const head=(p,on)=>`<div class="s${term(p.u)}"><header class="w uh"><a class="bk" href="#term-${term(p.u)}">${TN[term(p.u)]}</a><h1>الوحدة ${p.u}: ${p.ar}</h1><nav class="tabs" aria-label="أقسام الوحدة">${[['','القطعة'],['-quiz','التمارين'],['-words','أهم الكلمات']].map(x=>`<a href="#unit-${p.u}${x[0]}"${x[0]===on?' aria-current="page"':''}>${x[1]}</a>`).join('')}</nav></header>`;
const foot=(p,next)=>`<div class="w nav">${next}${p.u<16?`<a class="btn b2" href="#unit-${p.u+1}">الوحدة ${p.u+1}</a>`:''}</div></div>`;

/* ---- the passage, laid out like its book page ---- */
const tb=s=>`<button class="tb" data-t="${s}" aria-expanded="${S.tr}" aria-label="ترجمة الجملة ${s+1}">ع</button>`,arb=s=>`<span class="ar" lang="ar" data-r="${s}"${S.tr?'':' hidden'}>`;
function para(p,q,n){const[k,ix]=q;
  const en=ix.map(s=>{const W=p.S[s].w,t=(w,j)=>`<i role="button" tabindex="0" data-j="${j}">${esc(w[0].replace('...','…'))}</i>`,z=W.length-1;return`<span class="s" data-k="${s}">${W.slice(0,-1).map(t).join(' ').replace(/—<\/i> /g,'—</i><wbr>')} <span class="nw">${t(W[z],z)}${tb(s)}</span></span>${arb(s)}${esc(p.S[s].ar)}</span>`}).join(' ');
  const T=k==='h'?'h3':'p',c=k==='i'?'it':k==='p'?'pa':'';
  return`<${T}${c?` class="${c}"`:''} lang="en">${n?`<b class="n" aria-hidden="true">${n}</b>`:''}${en}</${T}>`}
const FX={new3:'ثلاثة طلاب يتحدثون في الصف',dolphin:'دلفين يقفز فوق الماء',cat:'قطة',elephant:'فيل كبير وفيل صغير',turtle:'سلحفاة',zoo:'ببغاء وحصان وأرنب وفأر',craft:'مركبة فضائية في المتحف',heart:'قلب الإنسان',craft2:'مركبة فضائية',sub:'غواصة',davinci:'نموذج آلة طائرة خشبية',lapland:'شخص من لابلاند ومعه حيوان رنة في الثلج',map:'خريطة فنلندا ولابلاند',aurora:'غابة ليلًا وأضواء الشمال',family:'أسرة سعودية، وأسرة في مركز تسوق',cave:'منزل كهفي في الجبل',boat:'منزل عائم في قناة',bluehouse:'المنزل الأزرق',plaza:'ميدان هيدالغو',fran:'فرانسيسكو',john:'جون',prospect:'بحيرة في حديقة',bridge:'جسر بروكلين',mallout:'مجمع تجاري من الداخل ومن الخارج',mall:'مجمع تجاري من الداخل',dream:'فتى سعودي أمام حاسوبه',shirt:'قميص وكرة قدم',clubs:'كتاب مفتوح، وطلاب عند موقع أثري، واحتفال مدرسي',class:'فصل دراسي',canoe:'فتى في زورق على النهر',places:'علم المملكة العربية السعودية',boy:'أحمد، طالب من جدة',falls1:'شلالات وأشجار',falls2:'الشلالات من الجو',mosque:'المسجد الحرام ليلًا',eid:'رجال يحتفلون بالعيد',fort:'قصر قديم مضاء للاحتفال',ball:'لاعب كرة سلة يرمي الكرة',kabsa:'كبسة',kebabs:'كباب',cookies:'بسكويت',sushi:'سوشي',pizza:'بيتزا'};
const FS={new3:[900,973],dolphin:[900,1130],cat:[369,503],elephant:[348,471],turtle:[395,317],zoo:[900,226],craft:[800,934],heart:[210,287],craft2:[233,325],sub:[230,347],davinci:[597,584],lapland:[900,1216],map:[467,450],aurora:[900,1212],family:[760,1170],cave:[900,894],boat:[900,717],fran:[881,816],john:[674,699],bluehouse:[660,600],plaza:[660,600],prospect:[611,640],bridge:[611,640],mallout:[1100,558],mall:[900,690],dream:[900,1060],shirt:[671,901],clubs:[1100,263],boy:[760,800],class:[860,772],canoe:[900,644],places:[403,287],falls1:[900,812],falls2:[900,600],mosque:[1082,757],eid:[846,615],fort:[894,654],ball:[900,1740],kabsa:[900,696],kebabs:[815,567],cookies:[640,420],sushi:[640,420],pizza:[640,420]};
const im=n=>`<img src="img/b-${n}.webp" alt="${FX[n]}" width="${FS[n][0]}" height="${FS[n][1]}">`;
const lab=(n,a,b)=>`<figure class="lab">${im(n)}<figcaption lang="en">${a}${b?`<b>${b}</b>`:''}</figcaption></figure>`;
const src='<p class="src" lang="en">* Adapted from the text of the Vision Programs at vision2030.gov.sa/en</p>';
const tbl=(h,R)=>`<div class="tw"><table lang="en"><tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr>${R.map(q=>`<tr>${q.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')}</table></div>`;
function sheet(p){const u=p.u,R=p.R,ps=r=>r[2].map(q=>para(p,q)).join(''),fg=r=>`<figure class="${r[1][1]||''}">${im(r[1][0])}</figure>`,flow=R=>R.map(r=>r[0]==='fig'?fg(r):ps(r)).join(''),T=title(p);let B='';
  if(u===1)B=`<div class="g1"><div>${T}${R.map(r=>`<div class="dl"><b lang="en">${r[1][0]}:</b><div>${ps(r)}</div></div>`).join('')}</div><figure>${im('new3')}</figure></div>`;
  else if(u===2)B=`<div class="g2"><div>${T}${ps(R[0])}</div><figure>${im('dolphin')}</figure></div><div class="an">${R.slice(1,4).map(r=>`<div>${im(r[1][0])}<div>${ps(r)}</div></div>`).join('')}</div><div class="tbs">${tbl(['Animal','Life Span','Animal','Life Span'],[['turtle','123 years','horse','33 years'],['parrot','80 years','rabbit','9 years'],['elephant','70 years','mouse','4 years']])}${tbl(['Cat','Human Years'],[['1 year','15 years'],['5 years','36 years'],['15 years','74 years']])}</div><div class="zo"><figure>${im('zoo')}<figcaption lang="en"><span>parrot</span><span>horse</span><span>rabbit</span><span>mouse</span></figcaption></figure><div class="ask"><span aria-hidden="true">?</span><div>${ps(R[4])}</div></div></div>`;
  else if(u===3){const c=[[],[]];let k=-1;for(const r of R){if(r[0]==='c')k++;c[k].push(r)}const it={heart:'heart',craft:'craft2',sub:'sub'};B=`<div class="g3"><div class="bro"><div>${T}${c[0].map(r=>r[0]==='it'?`<div class="mi">${im(it[r[1][0]])}<div>${ps(r)}</div></div>`:ps(r)).join('')}</div><div>${c[1].map(r=>r[0]==='fig'?fg(r):r[0]==='now'?`<div class="now">${ps(r)}</div>`:ps(r)).join('')}</div></div><div class="pos" aria-hidden="true"><span class="tt t-3" lang="en">Museum <em>of</em> Science</span>${im('craft')}</div></div>`}
  else if(u===4)B=`<div class="g4"><div>${T}<div class="mp">${im('map')}</div></div><figure>${im('lapland')}</figure></div>${flow(R)}`;
  else if(u===5)B=`<div class="vis">${T}${flow(R)}${src}</div>`;
  else if(u===6){const g=k=>ps(R.find(r=>r[0]===k));B=`<div class="g6"><div class="a">${T}${g('lead')}</div><div class="b">${lab('cave','Cave house','Granada, Spain')}</div><div class="c">${lab('boat','Houseboat','Amsterdam, Netherlands')}${g('boat')}</div><div class="d">${g('cave')}</div></div>`}
  else if(u===7)B=`<div class="mx"><div class="t7">${T}</div><div class="ph">${im('fran')}</div><div class="tx">${ps(R[0])}</div><div class="p2">${lab('bluehouse','The Blue House',"Frida Kahlo's house")}${lab('plaza','Plaza Hidalgo','in Coyoacan')}</div></div><div class="ny"><div class="ph">${im('john')}</div><div class="tx">${ps(R[1])}</div><div class="p2">${lab('prospect','Prospect Park','in Brooklyn')}${lab('bridge','Brooklyn Bridge')}</div></div>`;
  else if(u===8)B=`<div class="h8"><figure>${im('mallout')}</figure>${T}</div>${flow(R)}`;
  else if(u===10){const sd=R[0];B=`<div class="scr"><div class="bar">${T}</div>${im('clubs')}<div class="g10"><div class="sd">${ps(sd)}</div><div class="rw">${R.slice(1).map(ps).join('')}</div></div></div><div class="std" aria-hidden="true"></div>`}
  else if(u===11)B=`<div class="h11">${T}<figure>${im('boy')}</figure></div>${R.map((r,i)=>`<section class="sch k${i}"><figure>${im(i?'canoe':'class')}</figure><div>${ps(r)}</div></section>`).join('')}`;
  else if(u===12)B=`<div class="vis">${T}<figure>${im('places')}</figure><div class="two">${R.map(r=>`<div>${ps(r)}</div>`).join('')}</div>${src}</div>`;
  else if(u===13)B=`<div class="ov h13">${T}<div class="x">${para(p,R[0][2][0])}</div><figure>${im('falls1')}</figure></div>${R[0][2].slice(1).map(q=>para(p,q)).join('')}<div class="g13"><figure>${im('falls2')}</figure><div>${ps(R[1])}</div></div>`;
  else if(u===14)B=`<div class="h14">${T}<figure>${im('mosque')}</figure></div>${flow(R)}`;
  else if(u===15)B=`<div class="ov h15">${T}<div class="x">${ps(R[0])}</div><figure>${im('ball')}</figure></div>`;
  else if(u===16){const f=k=>{const r=R.find(r=>r[1][0]===k);return`<div class="fd">${im(k)}<div class="lb">${ps(r)}</div></div>`};B=`<div class="h16"><div>${T}</div>${f('kabsa')}</div><div class="g16"><div>${ps(R[0])}</div>${f('kebabs')}</div><div class="f3">${['cookies','sushi','pizza'].map(f).join('')}</div>`}
  else B=T+flow(R);
  return`<article class="sheet${S.tr?' all':''} p-${u}${[3,5,12,15].includes(u)?'':' sans'}">${B}<div class="folio" lang="en"><b>${p.pg}</b><span>Unit ${u}</span><span>${esc(p.unit)}</span></div></article>`}

function passage(u){
  const p=U(u);warm(wf(u));let v=S.speed,si=0,one=false,loaded='',want=null,tok=0;
  view(`${head(p,'')}<p class="w hint">اضغط <b class="tb" aria-hidden="true">ع</b> بعد أي جملة لترى ترجمتها، واضغط أي كلمة لتسمعها.</p><div class="w pg">${sheet(p)}</div>${foot(p,`<a class="btn" href="#unit-${u}-quiz">تمارين القطعة</a>`)}
  <div class="ply"><div class="w"><div class="ctl"><button id="pv" aria-label="الجملة السابقة">${ic('prev')}</button><button class="main" id="pp" aria-label="تشغيل">${ic('play')}</button><button id="nx" aria-label="الجملة التالية">${ic('next')}</button></div><div class="seg" role="group" aria-label="سرعة القراءة">${SN.map((n,k)=>`<button data-v="${k}" aria-pressed="${k===v}">${n}</button>`).join('')}</div><label class="chk"><input type="checkbox" id="tr"${S.tr?' checked':''}>ترجمة كل الجمل</label><label class="chk"><input type="checkbox" id="rep"${S.rep?' checked':''}>توقف بعد كل جملة لأردد</label></div></div>`,'#term-'+term(u));
  const N=p.S.length,sen=[],ars=[];$$('.s').forEach(e=>sen[e.dataset.k]=e);$$('[data-r]').forEach(e=>ars[e.dataset.r]=e);
  const sp=sen.map(e=>$$('i',e)),pp=$('#pp'),pg=$('.pg'),ply=$('.ply');
  const off=k=>p.o[v][k],endOf=k=>off(k)+p.S[k].t.at(-1)/RS[v],fn=()=>`p${u}${p.a}-${v}.mp3`;
  const src=async()=>{const f=fn();if(loaded===f)return;if(!urls[f])urls[f]=URL.createObjectURL(new Blob([await bytes(f)],{type:'audio/mpeg'}));loaded=f;A.src=urls[f];await new Promise((ok,no)=>{A.onloadedmetadata=ok;A.onerror=no})};
  const ui=()=>{pp.innerHTML=ic(A.paused?'play':'pause');pp.setAttribute('aria-label',A.paused?'تشغيل':'إيقاف')};
  const show=(k,on)=>{ars[k].hidden=!on;sen[k].querySelector('.tb').setAttribute('aria-expanded',on)};
  let lit=null,mk=-1;const light=e=>{if(e===lit)return;lit&&lit.classList.remove('c');lit=e;e&&e.classList.add('c')};
  const mark=k=>{for(const a of[sen,ars])a[mk]?.classList.remove('on'),a[k]?.classList.add('on');mk=k};
  const seen=k=>{const r=sen[k].getBoundingClientRect(),b=innerHeight-ply.offsetHeight;if(r.top<66||r.bottom>b-8)scrollBy({top:r.top-66-(b-66)*.22,behavior:calm?'auto':'smooth'})};
  const loop=()=>{cancelAnimationFrame(raf);if(A.paused)return;const t=A.currentTime;
    if((one||S.rep)&&t>endOf(si)+.12){A.pause();light(null);if(one)one=false;else si=si<N-1?si+1:0;return}
    let k=si;while(k<N-1&&t>=off(k+1)-.05)k++;if(k!==si){si=k;mark(k);seen(k)}
    const x=(t-off(k))*RS[v],ts=p.S[k].t;let q=0;while(q<sp[k].length-1&&x>=ts[q+1]-.03)q++;light(x>ts.at(-1)+.1?null:sp[k][q]);raf=requestAnimationFrame(loop)};
  A.onplay=()=>{ui();loop()};A.onpause=()=>{ui();cancelAnimationFrame(raf)};A.onended=()=>{ui();light(null);mark(-1);si=0;want=null};
  const go=async(k,frac)=>{const t=++tok;tick++;stop();si=k;mark(k);seen(k);media();
    try{await src();if(t!==tok||!pg.isConnected)return;A.currentTime=frac!=null?off(k)+frac/RS[v]:Math.max(0,off(k)-.04);await A.play()}catch(e){if(t===tok&&e.name!=='AbortError'){loaded='';toast(e.name==='NotAllowedError'?'الصوت جاهز، اضغط زر التشغيل مرة أخرى.':'تعذّر تشغيل الصوت، تأكد من الاتصال ثم حاول مرة أخرى.')}}};
  warm(fn());
  pp.onclick=()=>{one=false;pop();if(!A.paused){want=[si,Math.max(0,(A.currentTime-off(si))*RS[v])];A.pause()}else if(want&&want[0]===si){const w=want;want=null;go(...w)}else go(si)};
  $('#nx').onclick=()=>{want=null;one=false;pop();go(Math.min(N-1,si+1))};$('#pv').onclick=()=>{want=null;one=false;pop();go(Math.max(0,si-1))};
  $('#rep').onchange=e=>{S.rep=e.target.checked;save()};
  $('#tr').onchange=e=>{const top=sen.find(x=>x.getBoundingClientRect().bottom>70),y=top?.getBoundingClientRect().top;S.tr=e.target.checked;save();pop();$('.sheet').classList.toggle('all',S.tr);ars.forEach((a,k)=>show(k,S.tr));if(top)scrollBy(0,top.getBoundingClientRect().top-y)};
  $$('.seg button').forEach(b=>b.onclick=()=>{const was=!A.paused,at=Math.max(0,(A.currentTime-off(si))*RS[v]);A.pause();v=S.speed=+b.dataset.v;save();$$('.seg button').forEach(c=>c.setAttribute('aria-pressed',c===b));warm(fn());if(was)go(si,at)});
  /* word card */
  const pop=()=>{document.getElementById('pop')?.remove();$$('.s i.o').forEach(e=>e.classList.remove('o'))};
  const open=e=>{const k=+e.closest('.s').dataset.k,W=p.S[k].w,w=W[e.dataset.j],key=w[1],ar=p.g[key];pop();
    const grp=sp[k].filter((_,z)=>W[z][2]===w[2]);grp.forEach(x=>x.classList.add('o'));
    const label=W.filter(z=>z[2]===w[2]).map(z=>z[0]).join(' ').replace(/^["(]+|[.,!?:;)"—]+$/g,'');
    const d=document.createElement('div');d.id='pop';d.setAttribute('role','dialog');d.setAttribute('aria-label','معنى الكلمة');
    d.innerHTML=`<div class="en" lang="en">${esc(label)}</div><div class="m">${/[\u0600-\u06ff]/.test(ar)?esc(ar):`<span class="en">${esc(ar)}</span>`}</div><div class="bs"><button data-a="1">اسمع</button><button data-a="2">ببطء</button><button data-a="4">اقرأ الجملة</button><button data-a="5">ترجم الجملة</button><button data-a="3" class="wide">${has(key,u)?'محفوظة ✓':'احفظها'}</button></div>`;
    pg.append(d);const P=pg.getBoundingClientRect(),r=e.getBoundingClientRect(),h=d.offsetHeight,below=innerHeight-r.bottom-ply.offsetHeight>h+16;
    d.style.top=(below?r.bottom-P.top+10:r.top-P.top-h-10)+'px';d.style.left=Math.min(Math.max(8,r.left-P.left+r.width/2-d.offsetWidth/2),P.width-d.offsetWidth-8)+'px';
    d.onclick=x=>{const a=x.target.dataset.a;if(a==='1')word(u,key);if(a==='2')word(u,key,1);if(a==='3'){keep(key,label,ar,u);x.target.textContent='محفوظة ✓'}if(a==='4'){pop();want=null;one=true;go(k)}if(a==='5'){pop();show(k,true);const r=ars[k].getBoundingClientRect(),b=innerHeight-ply.offsetHeight-10;if(r.bottom>b)scrollBy({top:r.bottom-b,behavior:calm?'auto':'smooth'})}};
    want=null;word(u,key)};
  const sh=$('.sheet');sh.onclick=e=>{const t=e.target.closest('.tb');if(t){pop();show(+t.dataset.t,ars[t.dataset.t].hidden);return}const s=e.target.closest('.s i');if(s)open(s)};
  sh.onkeydown=e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches('.s i')){e.preventDefault();open(e.target)}};
  const away=e=>{if(!e.target.closest('#pop,.s i'))pop()},key=e=>{if(e.key==='Escape')pop()};document.addEventListener('pointerdown',away);document.addEventListener('keydown',key);
  leave=()=>{tok++;halt();A.onplay=A.onpause=A.onended=null;A.removeAttribute('src');for(const f in urls)URL.revokeObjectURL(urls[f]);urls={};delete bufs[wf(u)];cancelAnimationFrame(raf);document.removeEventListener('pointerdown',away);document.removeEventListener('keydown',key)}}

/* ---- exercises: three levels, one question at a time, then matching ---- */
const YES=['أحسنت','إجابة ذكية','رائع','صحيح تمامًا','ممتاز'],NO=['قريب، حاول في السؤال التالي','لا بأس، اقرأ الدليل','ليست هذه، انظر إلى الدليل'];
const any=a=>a[Math.random()*a.length|0];
function quiz(u){
  const p=U(u);warm(wf(u));
  view(`${head(p,'-quiz')}<div class="w ex"><section><h2 style="margin-top:18px">تحدي القطعة</h2><p class="soft">ثلاثة مستويات، وكل مستوى أصعب من الذي قبله. ابدأ بأي مستوى تريده.</p><div id="qz"></div></section>
  <section style="margin-top:38px"><h2>طابق الكلمة بمعناها</h2><p class="soft">اضغط الكلمة، ثم اضغط معناها. في كل مرة 10 كلمات.</p><div class="seg" role="group" aria-label="لغة المعنى" style="margin-top:10px;width:max-content;max-width:100%"><button data-l="1" aria-pressed="true">المعنى بالعربي</button><button data-l="3" aria-pressed="false">المعنى بالإنجليزي</button></div><div id="mt"></div></section></div>${foot(p,`<a class="btn" href="#unit-${u}-words">أهم الكلمات</a>`)}`,'#term-'+term(u));
  const levels=()=>{$('#qz').innerHTML=`<div class="lvs">${[1,2,3].map(l=>{const g=bu(u)[l]||0;return`<button class="lv l${l}" data-v="${l}"><span>${LV[l][0]}</span><b>${LV[l][1]}</b><small>${LV[l][2]}</small>${g?`<em>أفضل نتيجة: ${g} من 3</em>`:''}</button>`}).join('')}</div>`;$$('.lv').forEach(b=>b.onclick=()=>play(+b.dataset.v))};
  const play=l=>{const Q=p.q.slice((l-1)*3,l*3);let k=0,ok=0;const dots=[0,0,0];
    const ask=()=>{const q=Q[k];$('#qz').innerHTML=`<div class="q l${l}"><div class="qt"><b>${LV[l][0]}: ${LV[l][1]}</b><span class="dots" aria-label="السؤال ${k+1} من 3">${dots.map((d,i)=>`<i class="${d===1?'y':d===2?'n':i===k?'c':''}"></i>`).join('')}</span></div><p class="qq" lang="en" tabindex="-1">${esc(q[0])}</p><p class="qa"><button data-t="1">ترجمة السؤال</button></p><div class="ops" lang="en">${shuf([2,3,4]).map(z=>`<button data-z="${z}">${esc(q[z])}</button>`).join('')}</div><div id="fb" role="status"></div></div>`;
      const b=$('.q');if(k||b.getBoundingClientRect().top<66||b.getBoundingClientRect().top>innerHeight*.6)b.scrollIntoView({block:'start',behavior:calm?'auto':'smooth'});
      b.onclick=e=>{const c=e.target.closest('button');if(!c||c.disabled)return;if(c.dataset.t){c.parentNode.textContent=q[1];return}if(!c.dataset.z)return;
        const y=c.dataset.z==='2';dots[k]=y?1:2;$$('.ops button',b).forEach(x=>{x.disabled=true;if(x.dataset.z==='2'){x.classList.add('y');x.textContent='✓ '+x.textContent}});if(y)ok++;else{c.classList.add('n');c.textContent='✗ '+c.textContent}beep(y);
        const s=p.S[q[5]];$('#fb').innerHTML=`<div class="ev"><b>${y?any(YES)+'!':any(NO)}</b><span>الدليل من القطعة:</span><span class="en" lang="en">${esc(s.w.map(w=>w[0]).join(' ').replace(/— /g,'—'))}</span><button data-s="1" class="lk">ترجمة الدليل</button></div><button class="btn" id="nq">${k<2?'السؤال التالي':'النتيجة'}</button>`;
        $('[data-s]').onclick=x=>{x.target.outerHTML=`<span>${esc(s.ar)}</span>`};
        $('#nq').onclick=()=>{if(++k<3)ask();else end()};const r=$('#nq').getBoundingClientRect();if(r.bottom>innerHeight-8)scrollBy({top:r.bottom-innerHeight+16,behavior:calm?'auto':'smooth'})}};
    const end=()=>{const b=S.b[u]=S.b[u]||{};b[l]=Math.max(b[l]||0,ok);save();const nx=l<3;
      $('#qz').innerHTML=`<div class="res l${l}"><b>${ok===3?'علامة كاملة!':ok===2?'عمل رائع!':ok?'بداية جيدة':'أعد قراءة القطعة وحاول من جديد'}</b><p>أجبت عن ${ok} من 3.</p><div class="bt">${nx?`<button class="btn" id="nl">${LV[l+1][0]}</button>`:''}<button class="btn b2" id="ag">أعد المستوى</button><button class="btn b2" id="al">كل المستويات</button></div></div>`;
      $('#nl')&&($('#nl').onclick=()=>play(l+1));$('#ag').onclick=()=>play(l);$('#al').onclick=levels;$('#qz').scrollIntoView({block:'nearest'})};
    ask()};
  levels();
  /* matching: two boards of five */
  let L=1,set=[],bd=0;
  const board=()=>{const it=set.slice(bd*5,bd*5+5);let sel=null,left=5;
    $('#mt').innerHTML=`<p style="font-weight:700;margin-top:14px">المجموعة ${bd+1} من 2</p><div class="mt"><div>${it.map((x,i)=>`<button class="l" lang="en" data-i="${i}" aria-pressed="false">${esc(x[0])}</button>`).join('')}</div><div>${shuf(it.map((x,i)=>i)).map(i=>`<button class="r${L===3?' en':''}" data-i="${i}" aria-pressed="false">${esc(it[i][L])}</button>`).join('')}</div></div><div id="mr" role="status"></div>`;
    $('.mt').onclick=e=>{const b=e.target.closest('button');if(!b||b.classList.contains('y'))return;$$('.mt .n').forEach(x=>x.classList.remove('n'));
      if(b.classList.contains('l'))word(u,it[b.dataset.i][0].toLowerCase());
      if(!sel||sel.classList.contains('l')===b.classList.contains('l')){sel?.setAttribute('aria-pressed',false);sel=b;b.setAttribute('aria-pressed',true);return}
      sel.setAttribute('aria-pressed',false);const good=sel.dataset.i===b.dataset.i;if(b.classList.contains('r'))beep(good);
      if(good){[sel,b].forEach(x=>{x.classList.add('y');x.disabled=true});if(!--left){if(!bd){$('#mr').innerHTML='<div class="res"><b>ممتاز</b><button class="btn" id="mn">المجموعة الثانية</button></div>';$('#mn').onclick=()=>{bd=1;board()}}
        else{$('#mr').innerHTML=`<div class="res"><b>طابقت كل الكلمات</b><button class="btn b2" id="mn">أعد المطابقة</button></div>`;$('#mn').onclick=fresh}}}
      else[sel,b].forEach(x=>x.classList.add('n'));sel=null}};
  const fresh=()=>{if(L===1){const seen=new Set;set=shuf(p.l).filter(x=>!seen.has(x[1])&&seen.add(x[1])).slice(0,10)}else set=shuf(p.k);bd=0;board()};fresh();
  $$('[data-l]').forEach(b=>b.onclick=()=>{L=+b.dataset.l;$$('[data-l]').forEach(c=>c.setAttribute('aria-pressed',c===b));fresh()});
  leave=()=>{delete bufs[wf(u)]}}

/* ---- the word list of the passage ---- */
function keywords(u){
  const p=U(u);warm(wf(u));
  view(`${head(p,'-words')}<div class="w"><h2 style="margin-top:12px">قائمة كلمات القطعة</h2><p class="soft">${p.l.length} كلمة وعبارة. اضغط الكلمة لتسمعها.</p><label class="chk"><input type="checkbox" id="hm">أخفِ المعنى لأختبر نفسي</label>
  <ul class="ll">${p.l.map((x,i)=>`<li><button class="lw" data-a="${i}">${x.length>2?pc('l'+u,x[2],p.l.filter(y=>y.length>2).length):`<span class="pc no">${ic('spk')}</span>`}<span><span class="en" lang="en">${esc(x[0])}</span><span class="m">${esc(x[1])}</span></span></button><button class="sv" data-b="${i}" aria-label="احفظ ${esc(x[0])} في كلماتي" aria-pressed="${has(x[0].toLowerCase(),u)}">${has(x[0].toLowerCase(),u)?'✓':'+'}</button></li>`).join('')}</ul></div>${foot(p,`<a class="btn" href="#unit-${u}-quiz">التمارين</a>`)}`,'#term-'+term(u));
  const ll=$('.ll');$('#hm').onchange=e=>{ll.classList.toggle('hide',e.target.checked);$$('.see',ll).forEach(x=>x.classList.remove('see'))};
  ll.onclick=e=>{const b=e.target.closest('button');if(!b)return;const x=p.l[b.dataset.a??b.dataset.b],k=x[0].toLowerCase();
    if(b.dataset.a){b.classList.add('see');word(u,k)}else{const i=S.words.findIndex(w=>w.k===k&&w.u===u);if(i<0)keep(k,x[0],x[1],u);else{S.words.splice(i,1);save()}b.textContent=i<0?'✓':'+';b.setAttribute('aria-pressed',i<0)}};
  leave=()=>{delete bufs[wf(u)]}}

function saved(){const W=S.words.filter(x=>U(x.u));
  view(`<section class="w" style="padding-block:28px"><h1>كلماتي</h1><p class="soft" style="margin-top:6px">${W.length?'الكلمات التي حفظتها على هذا الجهاز.':'لا توجد كلمات بعد. افتح قطعة، واضغط كلمة، ثم اختر «احفظها».'}</p>${W.length?'':'<a class="btn" style="margin-top:14px" href="#term-1">افتح قطعة</a>'}<ul class="wl">${W.map((x,i)=>`<li><button data-s="${i}" aria-label="اسمع ${esc(x.w)}">${ic('spk')}</button><div><span class="en" lang="en">${esc(x.w)}</span>${esc(x.ar)}</div><button data-d="${i}" aria-label="احذف ${esc(x.w)}">${ic('x')}</button></li>`).join('')}</ul></section>`,'#saved');
  $('.wl').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.s)word(W[b.dataset.s].u,W[b.dataset.s].k);else{S.words.splice(S.words.indexOf(W[b.dataset.d]),1);save();saved()}}}

function route(){const a=location.hash.slice(1).split('-'),n=+a[1];
  if(a[0]==='unit'&&U(n))return a[2]==='quiz'?quiz(n):a[2]==='words'?keywords(n):passage(n);
  if(a[0]==='saved')return saved();home(a[0]==='term'&&(n===1||n===2)?n:0)}
addEventListener('hashchange',route);
/* tapping the term link again while already there */
TOP.onclick=e=>{const a=e.target.closest('a');if(a&&a.getAttribute('href')===location.hash){e.preventDefault();route()}};
route();
}
