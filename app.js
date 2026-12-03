const API=window.SHOWROOM_API||'';
import * as THREE from 'three';
const G='https://abdallanai369-lgtm.github.io/', D=G+'titan-digital-demos/';
const products=[
['Arkin','أركين',G+'arkin/','كلمة واحدة تتحول لموقع أو تطبيق أو لعبة 3D.','#ff2d55'],
['NILEX','نايلكس',G+'nilex-testnet/','شبكة العملة الرقمية والتعدين التجريبية.','#ffd76a'],
['TITAN Books','تيتان بوكس',G+'titan-books/','نظام محاسبة كامل للشركات الصغيرة.','#35d07f'],
['TITAN ERP + CRM','ERP و CRM','https://titan-suite-demo-production.up.railway.app/','مخازن وفواتير ومبيعات وعملاء، بخمس صلاحيات.','#4da3ff'],
['TITAN Flow','تيتان فلو',G+'titan-flow/','أتمتة على الموبايل بأسلوب n8n.','#b06bff'],
['TITAN Hub','تيتان هب',D+'hub/','21 أداة أتمتة في مكان واحد.','#ff8a4d'],
['TITAN STARK AI','ستارك AI',G+'abdullah-cv/','البورتفوليو والمساعد الذكي لـ TITAN Digital.','#00e5ff']];
const demos=[
['ريحانة','مطعم',D+'restaurant-riham/'],['أمواج','مطعم',D+'amwaj-restaurant/'],
['Grin Dental','عيادة (نموذج مقترح)',D+'grin-dental/'],['Ace Dental','عيادة (نموذج مقترح)',D+'ace-dental/'],['32 Dental','عيادة (نموذج مقترح)',D+'32-dental/'],
['الورشة H2','ورشة (نموذج مقترح)',D+'al-warsha-h2-auto/'],['Motex Auto','ورشة (نموذج مقترح)',D+'motex-auto-hub/'],['ورشة موتور','ورشة',D+'motor-workshop/'],
['Booking Builder','حجز مواعيد',D+'booking-builder/'],['AI Automation','أتمتة',D+'ai-automation/'],['AI Sales','مبيعات AI',D+'ai-sales-automation/'],
['Esmailz Game','لعبة ستريمر',D+'esmailz-game/'],['Esmailz Horror','لعبة رعب',D+'esmailz-horror/'],['Kids Code','تعليم أطفال',D+'kids-code/'],
['Zeno X','استوديو',D+'zeno-x-studio/'],['Zeno AI','استوديو',D+'zeno-ai-studio/'],['Anime AI','أنمي',D+'anime-ai/'],['كل الديموهات','الفهرس',D]];
const R=new THREE.WebGLRenderer({antialias:true});R.setPixelRatio(Math.min(devicePixelRatio,2));R.setSize(innerWidth,innerHeight);
document.body.prepend(R.domElement);
const S=new THREE.Scene();S.background=new THREE.Color(0x05060d);S.fog=new THREE.FogExp2(0x05060d,.022);
const C=new THREE.PerspectiveCamera(60,innerWidth/innerHeight,.1,200);
S.add(new THREE.AmbientLight(0x8890ff,.8));
const pl=new THREE.PointLight(0xffd76a,60,60);pl.position.set(0,8,0);S.add(pl);
// floor
const floor=new THREE.Mesh(new THREE.CircleGeometry(40,64),new THREE.MeshStandardMaterial({color:0x0a0c1c,metalness:.9,roughness:.25}));
floor.rotation.x=-Math.PI/2;S.add(floor);
const grid=new THREE.PolarGridHelper(30,24,10,64,0x2b3270,0x161a3a);grid.position.y=.02;S.add(grid);
for(const r of [9,16]){const m=new THREE.Mesh(new THREE.TorusGeometry(r,.04,8,128),new THREE.MeshBasicMaterial({color:r==9?0xffd76a:0xff4d6d}));m.rotation.x=Math.PI/2;m.position.y=.05;S.add(m)}
// stars
const sg=new THREE.BufferGeometry(),sp=[];for(let i=0;i<1500;i++){const a=Math.random()*6.28,r=20+Math.random()*60;sp.push(Math.cos(a)*r,Math.random()*50,Math.sin(a)*r)}
sg.setAttribute('position',new THREE.Float32BufferAttribute(sp,3));
const stars=new THREE.Points(sg,new THREE.PointsMaterial({color:0xffffff,size:.25,transparent:true,opacity:.8}));S.add(stars);
// core
const core=new THREE.Mesh(new THREE.IcosahedronGeometry(1.6,1),new THREE.MeshStandardMaterial({color:0xffd76a,emissive:0xff4d6d,emissiveIntensity:.8,wireframe:true}));
core.position.y=3;S.add(core);
function tex(a,b,c,w,h,tag){const cv=document.createElement('canvas');cv.width=w;cv.height=h;const x=cv.getContext('2d');
 const g=x.createLinearGradient(0,0,w,h);g.addColorStop(0,'#111633');g.addColorStop(1,'#05060d');x.fillStyle=g;x.fillRect(0,0,w,h);
 x.strokeStyle=c;x.lineWidth=10;x.strokeRect(5,5,w-10,h-10);
 x.fillStyle=c;x.globalAlpha=.18;x.beginPath();x.arc(w*.8,h*.25,h*.35,0,7);x.fill();x.globalAlpha=1;
 x.textAlign='center';x.fillStyle='#fff';x.font='bold '+h*.16+'px system-ui,Tahoma';x.fillText(a,w/2,h*.5);
 x.fillStyle='#bbc';x.font=h*.09+'px system-ui,Tahoma';x.fillText(b,w/2,h*.68);
 if(tag){x.fillStyle=c;x.font='bold '+h*.1+'px system-ui';x.fillText(tag,w/2,h*.88)}
 const t=new THREE.CanvasTexture(cv);t.anisotropy=4;return t}
const items=[];
function ring(list,r,y,w,h,kind){list.forEach((it,i)=>{const n=list.length,a=i/n*Math.PI*2;
 const col=kind=='p'?it[4]:'#ff4d6d';
 const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:tex(it[0],kind=='p'?it[1]:it[1],col,512,Math.round(512*h/w),kind=='p'?'v100':'DEMO'),side:THREE.DoubleSide}));
 const grp=new THREE.Group();grp.add(m);
 const fr=new THREE.Mesh(new THREE.BoxGeometry(w+.15,h+.15,.08),new THREE.MeshBasicMaterial({color:new THREE.Color(col)}));fr.position.z=-.06;grp.add(fr);
 grp.position.set(Math.sin(a)*r,y,Math.cos(a)*r);grp.lookAt(0,y,0);
 const base=new THREE.Mesh(new THREE.CylinderGeometry(.5,.7,y-h/2,16),new THREE.MeshStandardMaterial({color:0x151a3a,metalness:.8,roughness:.3}));
 base.position.set(grp.position.x,(y-h/2)/2,grp.position.z);S.add(base);
 S.add(grp);m.userData={it,kind,grp};items.push({m,grp,kind,it,y,a,r,col});})}
ring(products,9,3.2,4.4,2.9,'p');ring(demos,16,2.4,3.2,2.1,'d');
// camera control
let yaw=0,pitch=.05,dist=0,target=null,tour=false,drag=false,lx=0,ly=0,moved=0;
const pos=new THREE.Vector3(0,2.2,0),look=new THREE.Vector3();
const cam={p:new THREE.Vector3(0,2.2,0.01),l:new THREE.Vector3()};
const el=R.domElement;
el.addEventListener('pointerdown',e=>{drag=true;lx=e.clientX;ly=e.clientY;moved=0});
addEventListener('pointerup',e=>{drag=false;if(moved<6)pick(e)});
addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-lx,dy=e.clientY-ly;lx=e.clientX;ly=e.clientY;moved+=Math.abs(dx)+Math.abs(dy);
 if(!target){yaw-=dx*.005;pitch=Math.max(-.4,Math.min(.5,pitch+dy*.003))}});
const rc=new THREE.Raycaster(),mv=new THREE.Vector2();
function pick(e){if(target)return;mv.set(e.clientX/innerWidth*2-1,-(e.clientY/innerHeight)*2+1);rc.setFromCamera(mv,C);
 const h=rc.intersectObjects(items.filter(i=>i.grp.visible).map(i=>i.m));if(h.length)focus(items.find(i=>i.m===h[0].object))}
const P=document.getElementById('panel');
function focus(i){tour=false;tourBtn.classList.remove('on');target=i;const it=i.it;
 ptag.textContent=i.kind=='p'?'v100 · منتج':'ديمو';pt.textContent=it[0]+' · '+it[1];pd.textContent=i.kind=='p'?it[3]:'نموذج شغل من معرض TITAN Digital.';pgo.href=i.kind=='p'?it[2]:it[2];P.classList.add('on')}
pback.onclick=()=>{target=null;P.classList.remove('on')};
const tourBtn=document.getElementById('tour');tourBtn.onclick=()=>{tour=!tour;tourBtn.classList.toggle('on',tour);pback.onclick()};
function filt(k){for(const b of ['all','prod','demo'])document.getElementById(b).classList.toggle('on',b==k);
 items.forEach(i=>i.grp.visible=k=='all'||(k=='prod'&&i.kind=='p')||(k=='demo'&&i.kind=='d'))}
all.onclick=()=>filt('all');prod.onclick=()=>filt('prod');demo.onclick=()=>filt('demo');
addEventListener('resize',()=>{C.aspect=innerWidth/innerHeight;C.updateProjectionMatrix();R.setSize(innerWidth,innerHeight)});
const clk=new THREE.Clock(),tp=new THREE.Vector3(),tl=new THREE.Vector3();
let intro=0;
R.setAnimationLoop(()=>{const t=clk.getElapsedTime(),dt=clk.getDelta();
 core.rotation.y=t*.4;core.rotation.x=t*.2;core.position.y=3+Math.sin(t)*.3;stars.rotation.y=t*.01;
 items.forEach(i=>{i.grp.position.y=i.y+Math.sin(t*1.2+i.a*3)*.08});
 if(tour&&!target)yaw+=.0035;
 if(target){const g=target.grp.position;const dir=new THREE.Vector3(g.x,0,g.z).normalize();
  tp.set(g.x-dir.x*(target.kind=='p'?-0:0),g.y,g.z).sub(dir.clone().multiplyScalar(target.kind=='p'?-0:0));
  tp.copy(g).addScaledVector(dir,-5.2);tp.y=g.y;tl.copy(g);
  cam.p.lerp(tp,.06);cam.l.lerp(tl,.06);C.position.copy(cam.p);C.lookAt(cam.l);
  yaw=Math.atan2(-dir.x*-1,-dir.z*-1)}
 else{const tpos=new THREE.Vector3(0,2.2,0);cam.p.lerp(tpos,.06);C.position.copy(cam.p);
  tl.set(Math.sin(yaw)*10,2.2+Math.sin(pitch)*10,Math.cos(yaw)*10);cam.l.lerp(tl,.15);C.lookAt(cam.l)}
 R.render(S,C);intro++;if(intro==5)document.getElementById('load').style.opacity=0,setTimeout(()=>load.remove(),900)});
tourBtn.click();

const md=document.getElementById('modal'),lm=document.getElementById('lm');
reqbtn.onclick=()=>md.style.display='flex';lc.onclick=()=>md.style.display='none';
lf.onsubmit=async e=>{e.preventDefault();if(!API){lm.textContent='الخدمة لسه مش شغالة.';return}
 lm.textContent='بيتبعت...';try{const r=await fetch(API+'/lead',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(Object.fromEntries(new FormData(lf)))});
 lm.textContent=r.ok?'وصل طلبك، هنكلمك قريب.':'راجع الاسم والرقم وجرب تاني.';if(r.ok)lf.reset()}catch{lm.textContent='حصلت مشكلة، جرب تاني.'}};
if(API&&!sessionStorage.v){sessionStorage.v=1;fetch(API+'/view',{method:'POST'}).catch(()=>{})}
