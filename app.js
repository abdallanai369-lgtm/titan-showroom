const API=window.SHOWROOM_API||'';
const PAL={"1": "#c24133", "2": "#6c7ae0", "3": "#c5963b", "4": "#39896f", "5": "#c4940b", "6": "#af9039", "7": "#47aea2", "8": "#be8f41", "9": "#f1c140", "10": "#37929a", "11": "#477bc9", "12": "#725bb3", "13": "#c17238", "14": "#378d58", "15": "#d5ad3d", "16": "#c37032", "17": "#367ba0", "18": "#d2ab3d", "19": "#8344dd", "20": "#8143dc", "21": "#6c7ae0", "22": "#d6ad3d", "23": "#d2aa3d", "24": "#d7ae3d", "25": "#6c7ae0"};
const G='https://abdallanai369-lgtm.github.io/', D=G+'titan-digital-demos/';
const P=[['Arkin · أركين','أداة بناء بالذكاء الاصطناعي',G+'arkin/'],['NILEX · نايلكس','عملة رقمية تجريبية',G+'nilex-testnet/'],['TITAN Books','نظام محاسبة',G+'titan-books/'],['نظام ERP','مخازن وفواتير وعملاء بخمس صلاحيات',  'https://titan-suite-demo-production.up.railway.app/'],['TITAN Flow','أتمتة على الموبايل',G+'titan-flow/'],['TITAN Hub','أتمتة واتساب',D+'hub/'],['TITAN STARK AI','بورتفوليو ومساعد ذكي',G+'abdullah-cv/']];
const Dm=[['مطعم ريحانة','مطعم',D+'restaurant-riham/'],['مطعم أمواج','مطعم',D+'amwaj-restaurant/'],['GRIN Dental','عيادة أسنان',D+'grin-dental/'],['Ace Dental','عيادة أسنان',D+'ace-dental/'],['32 Dental','عيادة أسنان',D+'32-dental/'],['الورشة H2 Auto','ورشة سيارات',D+'al-warsha-h2-auto/'],['Motex Auto Hub','ورشة سيارات',D+'motex-auto-hub/'],['نظام ورشة مواتير','إدارة ورشة',D+'motor-workshop/'],['منشئ صفحات الحجز','حجز مواعيد',D+'booking-builder/'],['سكربتات أتمتة','أتمتة بالذكاء الاصطناعي',D+'ai-automation/'],['أتمتة المبيعات','مبيعات ومتابعة',D+'ai-sales-automation/'],['تحدي إسماعيل','لعبة ستريمر',D+'esmailz-game/'],['إسماعيل والبيت المهجور','لعبة رعب',D+'esmailz-horror/'],['TITAN OPS','لعبة تعليم للأطفال',D+'kids-code/'],['Zeno X Studio','مولّد مواقع',D+'zeno-x-studio/'],['Zeno AI Studio','محرر أكواد',D+'zeno-ai-studio/'],['مولّد أفكار Shorts','أنمي ويوتيوب',D+'anime-ai/'],['كل النماذج','الفهرس الكامل',D]];
const ALL=[...P.map((p,i)=>({n:i+1,k:'p',name:p[0],cat:p[1],url:p[2],sub:p[1]+' · v100'})),...Dm.map((p,i)=>({n:8+i,k:'d',name:p[0],cat:p[1],url:p[2],sub:p[1]}))];
const $=id=>document.getElementById(id);
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const mix=(a,b,t)=>a.map((v,i)=>Math.round(v*t+b[i]*(1-t)));
const css=c=>'rgb('+c.join(',')+')';
const lum=c=>(.2126*c[0]+.7152*c[1]+.0722*c[2])/255;
ALL.forEach(it=>{const a=hex(PAL[it.n]||'#6c7ae0'),base=[13,14,24];it.bg=`linear-gradient(165deg,${css(mix(a,base,.34))},${css(mix(a,base,.2))})`;it.bd=css(mix(a,[255,255,255],.55))+'';it.subc=css(mix(a,[255,255,255],.62));
 const L=c=>{const f=v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)};return .2126*f(c[0])+.7152*f(c[1])+.0722*f(c[2])};
 let w=.9,b=mix(a,[255,255,255],w);while((L(b)+.05)/(L([20,20,28])+.05)<9&&w>0){w=Math.max(0,w-.05);b=mix(a,[255,255,255],w)}
 it.btn=css(b);it.btnt='#14141c';it.acc=css(a)});
let list=ALL,idx=0,pos=0,filt='all',anim=null;
const deck=$('deck'),els=new Map();
const desk=()=>innerWidth>=900;
function el(it){let e=els.get(it);if(e)return e;
 e=document.createElement('div');e.className='card';e.style.background=it.bg;e.style.border='1px solid '+it.bd.replace('rgb','rgba').replace(')',',.28)');e.style.boxShadow='0 22px 50px rgba(0,0,0,.5), 0 0 0 1px rgba(255,255,255,.02) inset';
 e.innerHTML=`<div class="shot"><img alt="${it.name}" draggable="false"></div><h2>${it.name}</h2><div class="sub" style="color:${it.subc}">${it.sub}</div><a class="go" href="${it.url}" target="_blank" rel="noopener" style="background:${it.btn};color:${it.btnt}">افتح الموقع</a>`;
 e.dataset.src='';deck.appendChild(e);els.set(it,e);return e}
function layout(){const W=Math.min(innerWidth*.9,420),D2=desk();
 list.forEach((it,i)=>{const p=i-pos,e=el(it);
  if(p<-1.3||p>(D2?2.6:3.2)){e.style.display='none';return}
  e.style.display='';
  if(!e.dataset.src){const img=e.querySelector('img');img.src=(window.SHOTS&&window.SHOTS[it.n])||'';e.dataset.src=1}
  let x=0,y=0,s=1,o=1,r=0;
  if(D2){x=-p*(W+30);const a=Math.min(Math.abs(p),2);s=1-.1*a;o=Math.max(0,1-.42*a);if(Math.abs(p)>2)o=Math.max(0,1-(Math.abs(p)-2)*1.5)*.16}
  else if(p<0){x=-p*innerWidth*1.1;r=-p*9;o=Math.max(0,1+p*1.15)}
  else{const a=Math.min(p,2.4);y=-a*20;s=1-.055*a;o=p>2.4?Math.max(0,1-(p-2.4)*1.2):1-Math.min(a,2)*.12}
  e.style.transform=`translate3d(${x}px,${y}px,0) scale(${s}) rotate(${r}deg)`;e.style.opacity=o;e.style.zIndex=String(200-Math.round(p*10));
  e.style.pointerEvents=Math.abs(p)<.5?'auto':'none'});
 dots()}
function dots(){const d=$('dots');d.innerHTML='';const n=list.length,w=7;let a=Math.max(0,Math.min(n-w,idx-3));
 for(let i=a;i<Math.min(n,a+w);i++){const b=document.createElement('i');if(i===idx)b.className='on';else if(i===a&&a>0||i===a+w-1&&a+w<n)b.className='sm';b.onclick=()=>go(i);d.appendChild(b)}
 $('prev').disabled=idx<=0;$('next').disabled=idx>=n-1}
function go(i){i=Math.max(0,Math.min(list.length-1,i));idx=i;const from=pos,to=i,t0=performance.now(),dur=420;
 cancelAnimationFrame(anim);const ez=x=>1-Math.pow(1-x,3);
 const f=now=>{const k=Math.min(1,(now-t0)/dur);pos=from+(to-from)*ez(k);layout();if(k<1)anim=requestAnimationFrame(f)};anim=requestAnimationFrame(f);dots()}
// input
let drag=null;
deck.addEventListener('pointerdown',e=>{if(e.target.closest('a.go')&&false)return;cancelAnimationFrame(anim);drag={x:e.clientX,y:e.clientY,t:performance.now(),lx:e.clientX,lt:performance.now(),v:0,on:false,base:pos,id:e.pointerId}});
deck.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag.x;
 if(!drag.on){if(Math.abs(dx)<7||Math.abs(e.clientY-drag.y)>Math.abs(dx)*1.4&&Math.abs(dx)<20)return;drag.on=true;try{deck.setPointerCapture(drag.id)}catch(_){}}
 const now=performance.now();drag.v=(e.clientX-drag.lx)/Math.max(1,now-drag.lt);drag.lx=e.clientX;drag.lt=now;
 const span=desk()?Math.min(innerWidth*.9,420)+30:innerWidth*.9;let np=drag.base+dx/span;
 if(np<0)np*=.35;if(np>list.length-1)np=list.length-1+(np-(list.length-1))*.35;pos=np;layout()});
const end=e=>{if(!drag)return;const d=drag;drag=null;if(!d.on){return}
 const span=desk()?Math.min(innerWidth*.9,420)+30:innerWidth*.9;const moved=(pos-d.base);let to=idx;
 if(moved>.2||d.v>.5)to=idx+1;else if(moved<-.2||d.v<-.5)to=idx-1;go(to)};
deck.addEventListener('pointerup',end);deck.addEventListener('pointercancel',end);
deck.addEventListener('click',e=>{if(drag&&drag.on)return;const a=e.target.closest('a.go');if(a&&!a.closest('.card').style.pointerEvents.includes('auto')){e.preventDefault()}},true);
deck.addEventListener('click',e=>{if(!desk())return;const c=e.target.closest('.card');if(!c)return;const i=list.findIndex(it=>els.get(it)===c);if(i>=0&&i!==idx){e.preventDefault();go(i)}},true);
$('next').onclick=()=>go(idx+1);$('prev').onclick=()=>go(idx-1);
addEventListener('keydown',e=>{if(e.key==='ArrowRight')go(idx+1);if(e.key==='ArrowLeft')go(idx-1)});
addEventListener('resize',layout);
document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>{filt=b.dataset.f;document.querySelectorAll('nav button').forEach(x=>x.classList.toggle('on',x===b));
 list=ALL.filter(i=>filt=='all'||(filt=='prod'&&i.k=='p')||(filt=='demo'&&i.k=='d'));els.forEach(e=>e.style.display='none');idx=0;pos=0;layout()});
// form
$('ask').onclick=()=>$('modal').style.display='flex';$('lc').onclick=()=>$('modal').style.display='none';
const WA='201055365106';
$('lf').onsubmit=e=>{e.preventDefault();const lm=$('lm'),f=$('lf'),d=Object.fromEntries(new FormData(f));
 const g=k=>String(d[k]||'').trim();
 if(!g('name')||!g('phone')){lm.textContent='اكتب الاسم ورقم الموبايل.';return}
 const txt='طلب موقع أو نظام جديد\nالاسم: '+g('name')+'\nالموبايل: '+g('phone')+'\nنوع النشاط: '+(g('business_type')||'-')+'\nالمطلوب: '+(g('message')||'-');
 const url='https://wa.me/'+WA+'?text='+encodeURIComponent(txt);
 window.__lastWA=url;
 const w=window.open(url,'_blank');
 lm.innerHTML='';
 if(!w){const a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener';a.textContent='افتح واتساب وابعت الرسالة';a.style.cssText='color:#fff;font-weight:700;text-decoration:underline';lm.appendChild(a)}
 else lm.textContent='تم فتح واتساب، اضغط إرسال هناك.'};
if(API&&!sessionStorage.v){sessionStorage.v=1;fetch(API+'/view',{method:'POST'}).catch(()=>{})}
layout();
