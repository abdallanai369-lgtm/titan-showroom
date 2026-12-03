import * as THREE from 'three';
const API=window.SHOWROOM_API||'';
const G='https://abdallanai369-lgtm.github.io/', D=G+'titan-digital-demos/';
const products=[
['Arkin','أركين','كلمة واحدة تتحول لموقع أو تطبيق أو لعبة ثلاثية الأبعاد.',G+'arkin/'],
['NILEX','نايلكس','شبكة العملة الرقمية والتعدين التجريبية.',G+'nilex-testnet/'],
['TITAN Books','تيتان بوكس','نظام محاسبة كامل للشركات الصغيرة.',G+'titan-books/'],
['ERP + CRM','نظام ERP و CRM','مخازن وفواتير ومبيعات وعملاء، بخمس صلاحيات.','https://titan-suite-demo-production.up.railway.app/'],
['TITAN Flow','تيتان فلو','أتمتة على الموبايل بأسلوب n8n.',G+'titan-flow/'],
['TITAN Hub','تيتان هب','٢١ أداة أتمتة في مكان واحد.',D+'hub/'],
['STARK AI','ستارك AI','البورتفوليو والمساعد الذكي لـ TITAN Digital.',G+'abdullah-cv/']];
const demos=[
['ريحانة','مطعم',D+'restaurant-riham/'],['أمواج','مطعم',D+'amwaj-restaurant/'],
['Grin Dental','عيادة · نموذج مقترح',D+'grin-dental/'],['Ace Dental','عيادة · نموذج مقترح',D+'ace-dental/'],['32 Dental','عيادة · نموذج مقترح',D+'32-dental/'],
['الورشة H2','ورشة · نموذج مقترح',D+'al-warsha-h2-auto/'],['Motex Auto','ورشة · نموذج مقترح',D+'motex-auto-hub/'],['ورشة موتور','ورشة',D+'motor-workshop/'],
['Booking Builder','حجز مواعيد',D+'booking-builder/'],['AI Automation','أتمتة',D+'ai-automation/'],['AI Sales','مبيعات ذكية',D+'ai-sales-automation/'],
['Esmailz','لعبة ستريمر',D+'esmailz-game/'],['Esmailz Horror','لعبة رعب',D+'esmailz-horror/'],['Kids Code','تعليم أطفال',D+'kids-code/'],
['Zeno X','استوديو',D+'zeno-x-studio/'],['Zeno AI','استوديو',D+'zeno-ai-studio/'],['Anime AI','أنمي',D+'anime-ai/'],['كل الديموهات','الفهرس الكامل',D]];
const $=id=>document.getElementById(id);
const shotFor=n=>(window.SHOTS&&window.SHOTS[n])||('shots/'+String(n).padStart(2,'0')+'.webp');
const mobile=matchMedia('(pointer:coarse)').matches;
const R=new THREE.WebGLRenderer({canvas:$('c'),antialias:true,powerPreference:'high-performance'});
R.setPixelRatio(Math.min(devicePixelRatio,mobile?1.75:2));R.setSize(innerWidth,innerHeight);
R.outputColorSpace=THREE.SRGBColorSpace;
const BG=0xe9e7e2;
const S=new THREE.Scene();S.background=new THREE.Color(BG);S.fog=new THREE.FogExp2(BG,.028);
let VFOV=innerWidth<innerHeight?66:50;const C=new THREE.PerspectiveCamera(VFOV,innerWidth/innerHeight,.1,100);
const EYE=1.5;
// floor
function floorTex(){const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d');
 const g=x.createRadialGradient(256,256,0,256,256,256);g.addColorStop(0,'#f7f6f3');g.addColorStop(.6,'#ebe9e4');g.addColorStop(1,'#e9e7e2');x.fillStyle=g;x.fillRect(0,0,512,512);
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t}
const floor=new THREE.Mesh(new THREE.CircleGeometry(24,96),new THREE.MeshBasicMaterial({map:floorTex(),transparent:true,opacity:.95,depthWrite:false}));
floor.rotation.x=-Math.PI/2;floor.renderOrder=0;S.add(floor);
for(const [r,o] of [[6.5,.16],[11,.1]]){const m=new THREE.Mesh(new THREE.RingGeometry(r-.01,r+.01,180),new THREE.MeshBasicMaterial({color:0x17181a,transparent:true,opacity:o,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.y=.003;m.renderOrder=0;S.add(m)}
function shadowTex(){const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');const g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(40,36,28,.55)');g.addColorStop(1,'rgba(40,36,28,0)');x.fillStyle=g;x.fillRect(0,0,128,128);return new THREE.CanvasTexture(c)}
const shTex=shadowTex();
// cards
const CW=1024,BAR=46,IH=640,LH=130,CH=BAR+IH+LH;
function rr(x,a,b,w,h,r){x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()}
const F='Cairo, system-ui, sans-serif';
function paint(c,tx,img,name,sub,url){const x=c.getContext('2d');x.clearRect(0,0,CW,CH);
 const m=6,w=CW-2*m,h=BAR+IH;
 x.save();rr(x,m,m,w,h-m,26);x.clip();
 x.fillStyle='#f4f3f0';x.fillRect(m,m,w,BAR);
 for(let i=0;i<3;i++){x.fillStyle=['#d8d6d1','#d8d6d1','#d8d6d1'][i];x.beginPath();x.arc(m+30+i*22,m+BAR/2,6,0,7);x.fill()}
 x.fillStyle='#e6e4df';rr(x,m+130,m+9,w-260,BAR-18,12);x.fill();
 x.direction='ltr';x.textAlign='center';x.fillStyle='#8a8882';x.font='400 20px '+F;x.fillText(url,CW/2,m+BAR/2+7);
 x.fillStyle='#ffffff';x.fillRect(m,m+BAR,w,IH-m);
 if(img){x.drawImage(img,m,m+BAR,w,IH-m)}else{x.fillStyle='#ecebe7';x.fillRect(m,m+BAR,w,IH-m)}
 x.restore();
 x.lineWidth=3;x.strokeStyle='rgba(30,28,24,.28)';rr(x,m,m,w,h-m,26);x.stroke();
 x.direction='rtl';x.textAlign='center';x.fillStyle='#17181a';x.font='700 38px '+F;x.fillText(name,CW/2,h+52);
 x.fillStyle='#7b7973';x.font='400 26px '+F;x.fillText(sub,CW/2,h+92);
 tx.needsUpdate=true}
const items=[];
const geo=new THREE.PlaneGeometry(1,CH/CW);
const sgeo=new THREE.PlaneGeometry(1,1);
let shotN=0;
function ring(list,kind,r,y,w){list.forEach((it,i)=>{const n=list.length,a=(i/n)*Math.PI*2;
 const num=++shotN;
 const c=document.createElement('canvas');c.width=CW;c.height=CH;const tx=new THREE.CanvasTexture(c);tx.colorSpace=THREE.SRGBColorSpace;tx.anisotropy=8;
 const url=(kind=='p'?it[3]:it[2]).replace(/^https?:\/\//,'').replace(/\/$/,'');
 const name=kind=='p'?it[0]+' · '+it[1]:it[0],sub=kind=='p'?'v100':it[1];
 paint(c,tx,null,name,sub,url);
 const im=new Image();im.onload=()=>paint(c,tx,im,name,sub,url);im.src=shotFor(num);
 const mat=new THREE.MeshBasicMaterial({map:tx,transparent:true,opacity:0,depthWrite:false,fog:true});
 const m=new THREE.Mesh(geo,mat);m.scale.set(w,w,1);m.renderOrder=2;
 const rm=new THREE.MeshBasicMaterial({map:tx,transparent:true,opacity:0,depthWrite:false,fog:true,side:THREE.DoubleSide});
 const mir=new THREE.Mesh(geo,rm);mir.scale.set(w,-w,1);mir.renderOrder=1;
 const sm=new THREE.MeshBasicMaterial({map:shTex,transparent:true,opacity:0,depthWrite:false,fog:true});
 const sh=new THREE.Mesh(sgeo,sm);sh.scale.set(w*1.1,w*.35,1);sh.renderOrder=1;
 const px=Math.sin(a)*r,pz=Math.cos(a)*r;
 m.position.set(px,y,pz);m.lookAt(0,y,0);mir.position.set(px,-y,pz);mir.rotation.copy(m.rotation);
 sh.position.set(px,.006,pz);sh.rotation.order='YXZ';sh.rotation.x=-Math.PI/2;sh.rotation.y=a+Math.PI;
 S.add(m,mir,sh);
 items.push({m,mir,mat,rm,sm,sh,kind,it,a,r,w,h:w*CH/CW,y0:y,y:y,vis:1,op:0,i});})}
ring(products,'p',6.5,1.7,3.6);ring(demos,'d',11,4.1,2.7);
// state
let filter='all',mode='free',yaw=-.35,pitch=.05,yawV=0,pitchV=0,dragging=false,lastInput=-9,focusItem=null,t=0;
const free=()=>{const p=new THREE.Vector3(0,EYE+Math.sin(t*.4)*.025,0);const cp=Math.cos(pitch);const l=new THREE.Vector3(Math.sin(yaw)*cp*10,EYE+Math.sin(pitch)*10,Math.cos(yaw)*cp*10);return{p,l}};
function focusPose(it){const hf=2*Math.atan(Math.tan(VFOV*Math.PI/360)*C.aspect);
 const dv=it.h*1.55/(2*Math.tan(VFOV*Math.PI/360)),dh=it.w*1.2/(2*Math.tan(hf/2));const d=Math.max(dv,dh,1.8);
 const dir=new THREE.Vector3(Math.sin(it.a),0,Math.cos(it.a));const pos=new THREE.Vector3(0,it.y0,0).addScaledVector(dir,it.r-d);
 const vis=2*d*Math.tan(VFOV*Math.PI/360);const look=new THREE.Vector3(dir.x*it.r,it.y0-vis*.16,dir.z*it.r);return{p:pos,l:look}}
let cur={p:new THREE.Vector3(0,EYE,0),l:new THREE.Vector3(0,EYE,10)};
let fl=null;
const ease=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
function fly(to,dur,done){fl={a:{p:cur.p.clone(),l:cur.l.clone()},b:to,t0:t,dur,done}}
// intro
fly(free(),3.2);
const sheet=$('sheet');
function focus(it){focusItem=it;mode='focus';document.body.classList.add('focus');
 $('ptag').textContent=it.kind=='p'?'منتج · v100':'نموذج شغل';$('pt').textContent=it.kind=='p'?it.it[0]+' · '+it.it[1]:it.it[0];
 $('pd').textContent=it.kind=='p'?it.it[2]:it.it[1];$('pgo').href=it.kind=='p'?it.it[3]:it.it[2];sheet.classList.add('on');
 fly(focusPose(it),1.5)}
function back(){if(!focusItem)return;const it=focusItem;focusItem=null;mode='free';yaw=it.a;pitch=.04;yawV=0;pitchV=0;sheet.classList.remove('on');document.body.classList.remove('focus');fly(free(),1.5)}
function step(d){const list=items.filter(i=>i.kind==focusItem.kind&&i.vis);const k=list.indexOf(focusItem);focusItem=list[(k+d+list.length)%list.length];focus(focusItem)}
$('pback').onclick=back;$('prev').onclick=()=>step(-1);$('next').onclick=()=>step(1);
document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>{filter=b.dataset.f;document.querySelectorAll('nav button').forEach(x=>x.classList.toggle('on',x===b))});
// input
const cv=$('c');let px0=0,py0=0,lx=0,ly=0,moved=0,tdown=0,lt=0;
cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);dragging=true;px0=lx=e.clientX;py0=ly=e.clientY;moved=0;tdown=performance.now();lt=tdown;yawV=0;pitchV=0;lastInput=t;$('hint').style.opacity=0});
cv.addEventListener('pointermove',e=>{if(!dragging)return;const dx=e.clientX-lx,dy=e.clientY-ly;lx=e.clientX;ly=e.clientY;moved+=Math.abs(dx)+Math.abs(dy);lastInput=t;
 if(mode!='free'||fl)return;const now=performance.now(),dt=Math.max(1,now-lt)/1000;lt=now;const s=C.fov*Math.PI/180/innerHeight*1.0;
 yaw-=dx*s;pitch=Math.max(-.12,Math.min(.3,pitch+dy*s*.6));yawV=-dx*s/dt;pitchV=0});
const up=e=>{if(!dragging)return;dragging=false;if(moved<8)pick(e);};
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',()=>dragging=false);
const rc=new THREE.Raycaster(),mv=new THREE.Vector2();
function pick(e){if(mode!='free'||fl)return;mv.set(e.clientX/innerWidth*2-1,-(e.clientY/innerHeight)*2+1);rc.setFromCamera(mv,C);
 const h=rc.intersectObjects(items.filter(i=>i.vis&&i.op>.6).map(i=>i.m));if(h.length)focus(items.find(i=>i.m===h[0].object))}
addEventListener('keydown',e=>{if(e.key=='Escape')back();if(focusItem){if(e.key=='ArrowRight')step(-1);if(e.key=='ArrowLeft')step(1)}else{if(e.key=='ArrowLeft')yawV+=.6;if(e.key=='ArrowRight')yawV-=.6}});
addEventListener('resize',()=>{VFOV=innerWidth<innerHeight?66:50;C.fov=VFOV;C.aspect=innerWidth/innerHeight;C.updateProjectionMatrix();R.setSize(innerWidth,innerHeight);if(focusItem&&!fl)cur=focusPose(focusItem)});
// form
$('ask').onclick=()=>$('modal').style.display='flex';$('lc').onclick=()=>$('modal').style.display='none';
$('lf').onsubmit=async e=>{e.preventDefault();const lm=$('lm'),f=$('lf');if(!API){lm.textContent='الخدمة لسه مش شغالة.';return}
 lm.textContent='جاري الإرسال...';try{const r=await fetch(API+'/lead',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(Object.fromEntries(new FormData(f)))});
 lm.textContent=r.ok?'وصل طلبك، هنكلمك قريب.':'راجع الاسم والرقم وجرب تاني.';if(r.ok)f.reset()}catch{lm.textContent='حصلت مشكلة، جرب تاني.'}};
if(API&&!sessionStorage.v){sessionStorage.v=1;fetch(API+'/view',{method:'POST'}).catch(()=>{})}
// loop
let last=performance.now(),frames=0;const MAXDT=location.search.includes('slow')?.4:.05;
const damp=(a,b,l,dt)=>a+(b-a)*(1-Math.exp(-l*dt));
try{await Promise.race([document.fonts.load('700 40px Cairo'),new Promise(r=>setTimeout(r,2500))])}catch{}
R.setAnimationLoop(()=>{const now=performance.now(),dt=Math.min((now-last)/1000,MAXDT);last=now;t+=dt;
 // filter targets
 for(const i of items){const show=filter=='all'||(filter=='prod'&&i.kind=='p')||(filter=='demo'&&i.kind=='d');i.vis=show?1:0;
  let to=show?1:0;if(focusItem&&focusItem!==i)to=Math.min(to,.5);
  i.op=damp(i.op,to,4,dt);const ty=(filter=='demo'&&i.kind=='d')?1.9:i.y0;i.y=damp(i.y,ty,3,dt);
  i.m.position.y=i.y;i.mir.position.y=-i.y;i.mat.opacity=i.op;i.rm.opacity=i.op*.06;i.sm.opacity=i.op*.9;i.sh.position.y=.006;i.m.visible=i.mir.visible=i.op>.01}
 if(mode=='free'&&!fl){
  if(!dragging){yaw+=yawV*dt;yawV=damp(yawV,0,2.6,dt);pitch=damp(pitch,.04,2,dt);
   const idle=Math.max(0,Math.min(1,(t-lastInput-1.5)/2));yaw+=.045*idle*dt}
  cur=free()}
 if(fl){const k=Math.min(1,(t-fl.t0)/fl.dur);const e=ease(k);const b=fl.b.p?fl.b:fl.b;
  const tb=mode=='free'?free():b;cur={p:fl.a.p.clone().lerp(tb.p,e),l:fl.a.l.clone().lerp(tb.l,e)};if(k>=1){const d=fl.done;fl=null;if(d)d()}}
 C.position.copy(cur.p);C.lookAt(cur.l);
 
 R.render(S,C);frames++;if(frames==3){$('load').style.opacity=0;$('load').style.pointerEvents='none';setTimeout(()=>$('load').remove(),1300);setTimeout(()=>$('hint').style.opacity=0,6000)}});
