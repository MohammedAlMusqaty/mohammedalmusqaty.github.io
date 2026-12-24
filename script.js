const skills=[["Cybersecurity & SOC","Security fundamentals, CIA triad, cryptography, defensive security and SOC concepts."],["Network Security","TCP/IP, OSI model, subnetting, VLANs, trunking, OSPF, DHCP and ACLs."],["Firewall Technologies","Fortinet FortiGate, firewall policies, NAT and security profiles."],["Linux Administration","Ubuntu, Kali Linux, Linux commands and basic system administration."],["Windows Server Administration","Active Directory, Group Policy, DNS, DHCP and domain management."],["Virtualization","VMware Workstation and VMware ESXi."],["Cloud Computing & Security","Microsoft Azure, Microsoft Entra ID, RBAC, MFA and virtual networking."],["Programming & Scripting","Python and Bash."],["Applied AI & Computer Vision","YOLO, object detection, image segmentation and OCR."]];
const grid=document.querySelector('#skills');for(const [name,desc] of skills){const card=document.createElement('article');card.className='skill';const h=document.createElement('h3');h.textContent=name;const p=document.createElement('p');p.textContent=desc;card.append(h,p);grid.append(card)}
const toggle=document.querySelector('.mobile-toggle'),nav=document.querySelector('#navigation');function closeMenu(){nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Open menu');toggle.textContent='☰'}toggle.addEventListener('click',()=>{if(nav.classList.contains('open'))closeMenu();else{nav.classList.add('open');toggle.setAttribute('aria-expanded','true');toggle.setAttribute('aria-label','Close menu');toggle.textContent='×'}});nav.addEventListener('click',e=>{if(e.target.matches('a'))closeMenu()});document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});

/* Interaction layer; the site remains readable without motion. */
const root=document.documentElement;
const media=matchMedia('(prefers-reduced-motion: reduce)');
let frame=0, timer=0;
const canvas=document.querySelector('.network-field'), ctx=canvas.getContext('2d');
let points=[], width=0,height=0,dpr=1; let heroPointer=null;
const hero=document.querySelector(".hero"); hero.addEventListener("pointermove",e=>{const r=hero.getBoundingClientRect();heroPointer={x:e.clientX-r.left,y:e.clientY-r.top};hero.style.setProperty("--hero-x",heroPointer.x+"px");hero.style.setProperty("--hero-y",heroPointer.y+"px")});hero.addEventListener("pointerleave",()=>{heroPointer=null;hero.style.removeProperty("--hero-x");hero.style.removeProperty("--hero-y")});
function isPaused(){return media.matches;}
function positionCanvas(){
 const rect=canvas.getBoundingClientRect(); width=rect.width;height=rect.height;
 dpr=Math.min(devicePixelRatio||1,1.5);canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);
 ctx.setTransform(dpr,0,0,dpr,0,0);
 const count=Math.min(45,Math.max(14,Math.round(width*height/22000)));
 points=Array.from({length:count},(_,i)=>({x:((i*137.508)%100)/100*width,y:((i*83.37+13)%100)/100*height,vx:Math.sin(i*7)*.22,vy:Math.cos(i*4)*.16}));
 draw(false);
}
function draw(move){
 if(!ctx)return;
 ctx.clearRect(0,0,width,height);
 for(const p of points){
  if(move){p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>width){p.x=Math.max(0,Math.min(width,p.x));p.vx*=-1}if(p.y<0||p.y>height){p.y=Math.max(0,Math.min(height,p.y));p.vy*=-1}}
  for(const q of points){if(q===p)continue;const d=Math.hypot(p.x-q.x,p.y-q.y);if(d<130){ctx.strokeStyle='rgba(110,175,255,'+(.12*(1-d/130))+')';ctx.lineWidth=.7;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.stroke()}}
  if(heroPointer&&!media.matches){const d=Math.hypot(p.x-heroPointer.x,p.y-heroPointer.y);if(d<190){ctx.strokeStyle='rgba(150,212,255,'+(.55*(1-d/190))+')';ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(heroPointer.x,heroPointer.y);ctx.stroke();}}
  ctx.fillStyle='rgba(155,207,255,.58)';ctx.beginPath();ctx.arc(p.x,p.y,1.45,0,Math.PI*2);ctx.fill();
 }
}
let last=0;function animate(now){if(isPaused()||document.hidden){frame=0;return}if(now-last>33){draw(true);last=now}frame=requestAnimationFrame(animate)}
const roles=['Network & Security Infrastructure','Cloud Computing & Security','Defensive Cybersecurity'];
const roleText=document.querySelector('.role-text');
let role=0, char=roles[0].length, deleting=true;
function typing(){if(isPaused()||document.hidden)return;
 const s=roles[role];char+=deleting?-1:1;roleText.textContent=s.slice(0,char);
 let delay=deleting?28:45;
 if(deleting&&char===0){role=(role+1)%roles.length;deleting=false;delay=250}
 else if(!deleting&&char===s.length){deleting=true;delay=2600}
 timer=setTimeout(typing,delay);
}
function syncMotion(){
 const paused=isPaused();root.classList.toggle('motion-paused',paused);
 cancelAnimationFrame(frame);clearTimeout(timer);frame=0;draw(false);
 role=0;char=roles[0].length;deleting=true;roleText.textContent=roles[0];
 if(!paused&&!document.hidden){frame=requestAnimationFrame(animate);timer=setTimeout(typing,3000);}
}
media.addEventListener('change',syncMotion);
if(ctx){positionCanvas();new ResizeObserver(positionCanvas).observe(canvas);syncMotion();}
document.addEventListener('visibilitychange',syncMotion);

const categories=['security','security','security','systems','systems','systems','systems','development','development'];
const skillCards=[...grid.children];
const groups=[
 ['security','Security & networking','security'],
 ['systems','Systems & cloud','systems'],
 ['development','Development','code']
];
const topology=document.querySelector('#topology');
const groupElements=new Map();
for(const [id,name,icon] of groups){
 const branch=document.createElement('section');branch.className='network-branch';branch.dataset.branch=id;
 const hub=document.createElement('button');hub.type='button';hub.className='network-hub';hub.dataset.branch=id;hub.setAttribute('aria-pressed','false');
 const mark=document.createElement('span');mark.className='hub-glyph '+icon;mark.setAttribute('aria-hidden','true');
 const title=document.createElement('span');title.textContent=name;hub.append(mark,title);
 const list=document.createElement('div');list.className='branch-rail';branch.append(hub,list);grid.append(branch);groupElements.set(id,list);
}
skillCards.forEach((card,i)=>{
 card.dataset.category=categories[i];card.classList.add('network-node');
 const title=card.querySelector('h3'), desc=card.querySelector('p');
 const details=document.createElement('details');details.open=true;
 const summary=document.createElement('summary');summary.append(title);details.append(summary,desc);card.append(details);
 card.style.setProperty('--node-delay',(i*.38)+'s');
 groupElements.get(categories[i]).append(card);
});
const branchButtons=[...topology.querySelectorAll('button[data-branch]')];
branchButtons.forEach(button=>button.addEventListener('click',()=>{
 const active=button.getAttribute('aria-pressed')==='true';
 const id=active?'all':button.dataset.branch;
 topology.dataset.focus=id;
 branchButtons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.branch===id)));
}));
const pointerMedia=matchMedia('(pointer:fine) and (hover:hover)');
if(pointerMedia.matches){
 const portrait=document.querySelector('.portrait-card');
 portrait.addEventListener('pointermove',e=>{if(isPaused())return;const r=portrait.getBoundingClientRect();portrait.style.setProperty('--rx',((.5-(e.clientY-r.top)/r.height)*7)+'deg');portrait.style.setProperty('--ry',(((e.clientX-r.left)/r.width-.5)*7)+'deg')});
 portrait.addEventListener('pointerleave',()=>{portrait.style.setProperty('--rx','0deg');portrait.style.setProperty('--ry','0deg')});
 document.querySelectorAll('.skill,.edu,.project-art').forEach(el=>{el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();el.style.setProperty('--glow-x',(e.clientX-r.left)+'px');el.style.setProperty('--glow-y',(e.clientY-r.top)+'px')})});
}
const progress=document.querySelector('.scroll-progress');
const navLinks=[...nav.querySelectorAll('a')];
const sections=navLinks.map(a=>document.querySelector(a.getAttribute('href')));
function updateScroll(){
 const y=scrollY, max=document.documentElement.scrollHeight-innerHeight;
 progress.style.transform='scaleX('+(max>0?Math.min(1,y/max):0)+')';
 let active=-1;sections.forEach((s,i)=>{if(s.getBoundingClientRect().top<=150)active=i});
 navLinks.forEach((a,i)=>i===active?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'));
}
let scrollPending=false;addEventListener('scroll',()=>{if(!scrollPending){scrollPending=true;requestAnimationFrame(()=>{updateScroll();scrollPending=false})}},{passive:true});addEventListener('resize',updateScroll);updateScroll();
if('IntersectionObserver' in window&&!media.matches){
 const revealTargets=[...document.querySelectorAll('.section-heading,.edu,.project,.publication,.achievements article,.contact-panel')];
 const observer=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}})},{threshold:.10,rootMargin:'0px 0px 10px 0px'});
 revealTargets.forEach(el=>{el.classList.add('reveal');observer.observe(el)});root.classList.add('motion-ready');
}

// Select a project stage to reveal and highlight its corresponding explanation.
document.querySelectorAll('.project').forEach(project=>{
 const nodes=[...project.querySelectorAll('button.node')];
 const details=project.querySelector('.workflow-details');
 const steps=[...details.querySelectorAll('.workflow-step')];
 nodes.forEach((node,i)=>node.addEventListener('click',()=>{
  details.open=true;
  nodes.forEach((n,index)=>n.setAttribute('aria-pressed',String(index===i)));
  steps.forEach((step,index)=>step.classList.toggle('active',index===i));
 }));
 details.addEventListener('toggle',()=>{if(!details.open){nodes.forEach(n=>n.setAttribute('aria-pressed','false'));steps.forEach(s=>s.classList.remove('active'))}});
});
const copyButton=document.querySelector('.copy-email');
const copyStatus=document.querySelector('.copy-status');
let copyTimeout;
copyButton.addEventListener('click',async()=>{
 clearTimeout(copyTimeout);
 try{
  await navigator.clipboard.writeText('mmasqaty@gmail.com');
  copyButton.textContent='Copied';
  copyStatus.textContent='Email copied';
 }catch(e){
  copyStatus.textContent='Email: mmasqaty@gmail.com';
 }
 copyTimeout=setTimeout(()=>{copyButton.textContent='Copy email';copyStatus.textContent=''},3000);
});

/* Cyber atlas — original 3D projection with interactive HTML labels and accessible controls. */
(()=>{
const scene=document.querySelector('#atlas-canvas'), ctx=scene.getContext('2d'), labels=document.querySelector('#atlas-labels'), tabs=document.querySelector('#atlas-tabs');
if(!ctx)return;
const domains=[
 {short:'Core',name:'Cybersecurity & infrastructure',kind:'Core profile',desc:'Explore the connections between networking, defensive cybersecurity, cloud infrastructure and applied AI.',tags:['Network infrastructure','Security','Cloud'],branch:'all'},
 {short:'Networking',name:'Network Security',kind:'Security & networking',desc:'TCP/IP, OSI model, subnetting, VLANs, trunking, OSPF, DHCP and ACLs.',tags:['TCP/IP','VLANs','OSPF','ACLs'],branch:'security'},
 {short:'Firewall',name:'Firewall Technologies',kind:'Security & networking',desc:'Fortinet FortiGate, firewall policies, NAT and security profiles.',tags:['FortiGate','NAT','Policies'],branch:'security'},
 {short:'SOC',name:'Cybersecurity & SOC',kind:'Security & networking',desc:'Security fundamentals, CIA triad, cryptography, defensive security and SOC concepts.',tags:['CIA triad','Cryptography','SOC'],branch:'security'},
 {short:'Systems',name:'Systems & Virtualization',kind:'Systems & cloud',desc:'Ubuntu, Kali Linux, Windows Server, Active Directory, Group Policy, VMware Workstation and VMware ESXi.',tags:['Linux','Active Directory','VMware'],branch:'systems'},
 {short:'Cloud',name:'Cloud Computing & Security',kind:'Systems & cloud',desc:'Microsoft Azure, Microsoft Entra ID, RBAC, MFA and virtual networking.',tags:['Azure','Entra ID','RBAC','MFA'],branch:'systems'},
 {short:'Applied AI',name:'Programming & Applied AI',kind:'Development',desc:'Python and Bash; YOLO, object detection, image segmentation and OCR.',tags:['Python','Bash','YOLO','OCR'],branch:'development'}
];
let selected=0,angle=-.42,pitch=.43,zoom=1,W=0,H=0,ratio=1,drag=null, visible=false, raf=0,lastTime=0,elapsed=0,lastInteraction=0;
const labelButtons=[],tabButtons=[];
domains.forEach((d,i)=>{
 const l=document.createElement('button');l.type='button';l.className='atlas-label';l.textContent=d.short;l.setAttribute('aria-label','Focus '+d.name);l.setAttribute('aria-pressed',String(i===0));l.addEventListener('click',()=>select(i));labels.append(l);labelButtons.push(l);
 const t=document.createElement('button');t.type='button';t.textContent=i===0?'Overview':d.short;t.setAttribute('aria-pressed',String(i===0));t.addEventListener('click',()=>select(i));tabs.append(t);tabButtons.push(t);
});
function select(i){
 selected=i;lastInteraction=performance.now();const d=domains[i];
 labelButtons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));tabButtons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
 document.querySelector('#atlas-kind').textContent=d.kind;document.querySelector('#atlas-title').textContent=d.name;document.querySelector('#atlas-desc').textContent=d.desc;
 const chips=document.querySelector('#atlas-chips');chips.replaceChildren(...d.tags.map(t=>{const s=document.createElement('span');s.textContent=t;return s}));
 draw();
}
document.querySelector('#atlas-detail-link').addEventListener('click',()=>{
 const id=domains[selected].branch;
 const button=document.querySelector('.expertise-topology button[data-branch="'+id+'"]');
 if(button&&button.getAttribute('aria-pressed')!=='true')button.click();
});
function resize(){const r=scene.getBoundingClientRect();W=r.width;H=r.height;ratio=Math.min(devicePixelRatio||1,1.5);scene.width=Math.round(W*ratio);scene.height=Math.round(H*ratio);ctx.setTransform(ratio,0,0,ratio,0,0);draw();}
function p(x,z,y=0){
 const c=Math.cos(angle),s=Math.sin(angle),rx=x*c-z*s,rz=x*s+z*c;
 const scale=Math.min(W/6.6,H/4.7)*zoom, perspective=1/(1+rz*.055);
 return {x:W*.5+rx*scale*perspective,y:H*.57+(rz*pitch-y*Math.sqrt(1-pitch*pitch*.75))*scale*perspective,z:rz};
}
function poly(points,fill,stroke,width=1){ctx.beginPath();points.forEach((v,i)=>i?ctx.lineTo(v.x,v.y):ctx.moveTo(v.x,v.y));ctx.closePath();if(fill){ctx.fillStyle=fill;ctx.fill()}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.stroke()}}
function line(a,b,color,width=1){ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke()}
function ring(radius,y,color,dash=[]){ctx.beginPath();for(let i=0;i<=80;i++){const v=p(Math.cos(i/80*Math.PI*2)*radius,Math.sin(i/80*Math.PI*2)*radius,y);i?ctx.lineTo(v.x,v.y):ctx.moveTo(v.x,v.y)}ctx.strokeStyle=color;ctx.lineWidth=1;ctx.setLineDash(dash);ctx.stroke();ctx.setLineDash([])}
function cube(x,z,i){
 const active=i===selected, a=i===0?.36:.26, h=i===0?.72:.48;
 const f=[[-a,-a],[a,-a],[a,a],[-a,a]], lower=f.map(([u,v])=>p(x+u,z+v,.05)),upper=f.map(([u,v])=>p(x+u,z+v,h));
 const faceOrder=[0,1,2,3].sort((a,b)=>(lower[a].z+lower[(a+1)%4].z)-(lower[b].z+lower[(b+1)%4].z));
 const color=active?'#b8e5ff':'#73b5ff';
 ctx.save();ctx.shadowColor=active?'#75c5ff':'#468fff';ctx.shadowBlur=active?19:6;
 for(const j of faceOrder){const k=(j+1)%4;poly([lower[j],lower[k],upper[k],upper[j]],active?'#255783cc':'#173855bc',active?'#95d2ff':'#4d91caaa',1)}
 poly(upper,active?'#9fd9ff':'#365c8d',color,1.3);ctx.restore();
 const id=['CORE','NET','FW','SOC','SYS','AZ','AI'][i], center=p(x,z,h*.68);
 ctx.save();ctx.font='bold '+(i===0?12:10)+'px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=active?'#ffffff':'#c0dcff';ctx.shadowColor='#4cb6ff';ctx.shadowBlur=5;ctx.fillText(id,center.x,center.y+2);ctx.restore();
 const top=p(x,z,h+.05),ground=p(x,z,.0);
 ctx.beginPath();ctx.ellipse(ground.x,ground.y,active?22:15,active?7:5,0,0,Math.PI*2);ctx.strokeStyle=active?'#9cd8ffbb':'#78adff42';ctx.stroke();
 // Floating phosphor diamond above the node.
 const bob=media.matches?0:Math.sin(elapsed*.002+i)*.045, pt=p(x,z,h+.22+bob), a2=active?6:4;
 poly([{x:pt.x,y:pt.y-a2},{x:pt.x+a2,y:pt.y},{x:pt.x,y:pt.y+a2},{x:pt.x-a2,y:pt.y}],color,null);
 const lbl=labelButtons[i];lbl.style.left=Math.max(38,Math.min(W-38,top.x))+'px';lbl.style.top=Math.max(25,pt.y-8)+'px';lbl.style.zIndex=String(100+Math.round(ground.z*8)+(active?50:0));
}
function draw(){
 if(!W||!H)return;
 ctx.clearRect(0,0,W,H);
 // Orthographic-perspective grid, three orbital rings, radial signal links.
 for(let i=-3;i<=3;i+=.5){line(p(i,-3.1),p(i,3.1),'#5d95d017',.75);line(p(-3.1,i),p(3.1,i),'#5d95d017',.75)}
 ring(2.68,0,'#639fe445');ring(2.45,0,'#7caee436',[4,6]);ring(1.55,0,'#699ed32f');ring(.63,0,'#b8e2ff68');
 const nodes=domains.map((_,i)=>i===0?{x:0,z:0,i}:{x:2.05*Math.cos((i-1)*Math.PI/3),z:2.05*Math.sin((i-1)*Math.PI/3),i});
 for(const n of nodes.slice(1)){
  const active=selected===n.i||selected===0;
  const a=p(0,0,.025),b=p(n.x,n.z,.025);line(a,b,active?'#7fc7ff8a':'#6390bd4c',active?1.5:1);
  const t=media.matches?.52:(elapsed*.00055+n.i*.145)%1;
  if(!media.matches){line(p(n.x*Math.max(0,t-.17),n.z*Math.max(0,t-.17),.04),p(n.x*t,n.z*t,.04),active?'#a4e3ffb0':'#4482ba99',active?2.3:1.4);}
  const packet=p(n.x*t,n.z*t,.04);ctx.fillStyle=active?'#c3eeff':'#447eae';ctx.shadowColor='#79b5ff';ctx.shadowBlur=active?9:0;ctx.beginPath();ctx.arc(packet.x,packet.y,active?2.7:1.5,0,Math.PI*2);ctx.fill();ctx.shadowBlur=0;
 }
 nodes.sort((a,b)=>p(b.x,b.z).z-p(a.x,a.z).z).forEach(n=>cube(n.x,n.z,n.i));
}
function loop(now){if(!visible||document.hidden){raf=0;return}const dt=Math.min(50,now-lastTime||16);lastTime=now;
 if(!media.matches){elapsed+=dt;if(!drag&&now-lastInteraction>4800)angle+=dt*.00009;}
 draw();raf=media.matches?0:requestAnimationFrame(loop);
}
function start(){if(!raf&&visible&&!document.hidden&&!media.matches){lastTime=performance.now();raf=requestAnimationFrame(loop)}else draw()}
function adjust(delta){zoom=Math.max(.75,Math.min(1.45,zoom+delta));lastInteraction=performance.now();draw()}
document.querySelector('#atlas-in').addEventListener('click',()=>adjust(.12));document.querySelector('#atlas-out').addEventListener('click',()=>adjust(-.12));document.querySelector('#atlas-reset').addEventListener('click',()=>{angle=-.42;pitch=.43;zoom=1;document.querySelector("#atlas-view").setAttribute("aria-pressed","false");document.querySelector("#atlas-view").textContent="Top view";select(0);draw()});
scene.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,id:e.pointerId};lastInteraction=performance.now();scene.setPointerCapture(e.pointerId)});
scene.addEventListener('pointermove',e=>{if(!drag)return;angle+=(e.clientX-drag.x)*.009;if(e.pointerType==="mouse")pitch=Math.max(.23,Math.min(.92,pitch-(e.clientY-drag.y)*.003));drag.x=e.clientX;drag.y=e.clientY;lastInteraction=performance.now();draw()});
function endDrag(){drag=null;lastInteraction=performance.now()}
scene.addEventListener('pointerup',endDrag);scene.addEventListener('pointercancel',endDrag);
scene.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','+','-','='].includes(e.key)){e.preventDefault();lastInteraction=performance.now();if(e.key==='ArrowLeft')angle-=.2;else if(e.key==='ArrowRight')angle+=.2;else if(e.key==='ArrowUp')pitch=Math.min(.92,pitch+.08);else if(e.key==='ArrowDown')pitch=Math.max(.23,pitch-.08);else adjust(e.key==='-'?-.1:.1);draw()}});
document.querySelector('#atlas-view').addEventListener('click',e=>{const top=e.currentTarget.getAttribute('aria-pressed')!=='true';pitch=top?.92:.43;e.currentTarget.setAttribute('aria-pressed',String(top));e.currentTarget.textContent=top?'Orbit view':'Top view';lastInteraction=performance.now();draw()});
document.querySelectorAll('[data-launch]').forEach(btn=>btn.addEventListener('click',()=>{const i=domains.findIndex(d=>d.short===btn.dataset.launch);if(i>=0){select(i);document.querySelector('#infrastructure-atlas').scrollIntoView({behavior:media.matches?'instant':'smooth',block:'start'});tabButtons[i].focus({preventScroll:true})}}));
new ResizeObserver(resize).observe(scene);resize();select(0);
new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible)start();else if(raf){cancelAnimationFrame(raf);raf=0}},{threshold:0.01}).observe(scene);
media.addEventListener('change',()=>{if(raf){cancelAnimationFrame(raf);raf=0}start()});document.addEventListener('visibilitychange',()=>{if(!document.hidden)start();else if(raf){cancelAnimationFrame(raf);raf=0}});
})();

// Transparent simulations: arithmetic and sample scenarios, not live ML.
(()=>{
 const portion=document.querySelector('#food-portion'), plate=document.querySelector('.demo-plate'), bill=document.querySelector('#sample-bill'), note=document.querySelector('#food-note');
 function update(){let n=Number(portion.value);document.querySelector('#portion-label').textContent=n+' g';bill.textContent='₹'+(n*.6).toFixed(0);plate.style.setProperty('--portion-scale',Math.sqrt(n/120).toFixed(2));plate.parentElement.classList.remove('scanned');note.textContent='Example only: ₹0.60/g. No live AI or real pricing.'}
 portion.addEventListener('input',update);document.querySelector('#food-run').addEventListener('click',()=>{plate.parentElement.classList.add('scanned');note.textContent='Sample recognition: rice · '+portion.value+' g · '+bill.textContent+'. Illustration only.'});update();
 const helmet=document.querySelector('#helmet-visual'), result=document.querySelector('#helmet-result'), helmetNote=document.querySelector('#helmet-note');
 function scenario(){return document.querySelector('input[name="helmet-scenario"]:checked').value;}
 document.querySelectorAll('input[name="helmet-scenario"]').forEach(r=>r.addEventListener('change',()=>{helmet.classList.toggle('no-helmet',scenario()==='none');helmet.parentElement.classList.remove('scanned');result.textContent='Ready';helmetNote.textContent='Illustration only; no camera or live detection.'}));
 document.querySelector('#helmet-run').addEventListener('click',()=>{const missing=scenario()==='none';helmet.parentElement.classList.add('scanned');result.textContent=missing?'Violation flagged':'Helmet present';helmetNote.textContent=missing?'Sample scenario: no helmet · illustrative plate DEMO-001.':'Sample scenario: helmet detected. No violation flagged.'});
})();

// Interactive miniature defensive lab. All data and outcomes are fictional and educational.
(()=>{
 const labs={
  firewall:{title:'Firewall policy test',desc:'See how a simple policy handles allowed and denied traffic.',legend:'Choose a sample request',choices:['HTTPS to approved service','Traffic to restricted service'],stages:['Client','Firewall policy','Protected service'],glyphs:['▱','◇','▤'],steps:[['HTTPS request received','Matching allow policy','Request forwarded'],['Restricted request received','Matching deny policy','Request blocked']],results:[['Allowed','The matching rule permits the request.'],['Blocked','The matching rule denies the request.']]},
  soc:{title:'SOC alert triage',desc:'Compare routine activity with a suspicious sample alert.',legend:'Choose a sample event',choices:['Routine successful sign-in','Repeated failed sign-ins'],stages:['Event','Alert review','Analyst decision'],glyphs:['▥','⌕','◎'],steps:[['Sample event received','No unusual pattern in example','Record as routine'],['Sample events received','Repeated failures identified','Escalate for review']],results:[['Routine','Record the sample event; no escalation in this example.'],['Review needed','Escalate the sample alert for investigation.']]},
  cloud:{title:'Cloud identity access',desc:'Explore a simplified identity policy with additional verification.',legend:'Choose a sample sign-in',choices:['Valid MFA verification','Missing MFA verification'],stages:['Identity','MFA check','Cloud resource'],glyphs:['◉','◇','☁'],steps:[['Sample identity received','MFA requirement satisfied','Grant sample access'],['Sample identity received','MFA requirement not satisfied','Deny sample access']],results:[['Access granted','The sample policy allows the verified identity.'],['Access denied','The sample policy requires additional verification.']]}
 };
 const $=id=>document.getElementById(id), buttons=[...document.querySelectorAll('[data-lab]')], run=$('lab-run'), choiceBox=$('lab-choices'), flow=$('lab-flow'), log=$('lab-log');
 let key='firewall', timers=[], generation=0;
 function stop(){generation++;timers.forEach(clearTimeout);timers=[];run.disabled=false;run.textContent='Run simulation'}
 function clear(){stop();flow.querySelectorAll('.lab-step,.lab-wire').forEach(n=>n.classList.remove('live','done','denied','blocked'));log.replaceChildren();$('lab-status').textContent='Ready';$('lab-result').dataset.state='ready';$('lab-message').textContent='Choose a sample request and run the simulation.'}
 function load(k){stop();key=k;const d=labs[k];buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lab===k)));$('lab-title').textContent=d.title;$('lab-desc').textContent=d.desc;$('lab-options-title').textContent=d.legend;
  choiceBox.replaceChildren(...d.choices.map((c,i)=>{const l=document.createElement('label'),r=document.createElement('input');r.type='radio';r.name='lab-choice';r.value=i;r.checked=i===0;r.addEventListener('change',clear);const t=document.createElement('span');t.textContent=c;l.append(r,t);return l}));
  flow.replaceChildren();d.stages.forEach((name,i)=>{if(i){const wire=document.createElement('div');wire.className='lab-wire';wire.setAttribute('aria-hidden','true');flow.append(wire)}const n=document.createElement('div');n.className='lab-step';const icon=document.createElement('span');icon.className='lab-glyph';icon.setAttribute('aria-hidden','true');icon.textContent=d.glyphs[i];const label=document.createElement('strong');label.textContent=name;n.append(icon,label);flow.append(n)});clear()
 }
 function act(){clear();const d=labs[key],i=Number(choiceBox.querySelector(':checked').value),cycle=generation, nodes=[...flow.querySelectorAll('.lab-step')], wires=[...flow.querySelectorAll('.lab-wire')];run.disabled=true;run.textContent='Running…';$('lab-status').textContent='Processing';$('lab-message').textContent='Following the sample event through the workflow.';$('lab-result').dataset.state='running';
  const delay=media.matches?0:650;
  d.steps[i].forEach((msg,stage)=>timers.push(setTimeout(()=>{if(cycle!==generation)return;nodes.forEach(n=>n.classList.remove('live'));if(stage>0){nodes[stage-1].classList.add('done');wires[stage-1].classList.add(stage===2&&i===1&&key!=='soc'?'blocked':'done')}nodes[stage].classList.add('live');const l=document.createElement('li');l.textContent=msg;log.append(l);if(stage===2){nodes[stage].classList.add(i===1?'denied':'done');$('lab-status').textContent=d.results[i][0];$('lab-message').textContent=d.results[i][1];$('lab-result').dataset.state=i===1?'review':'success';run.disabled=false;run.textContent='Run again'}},stage*delay)));
 }
 buttons.forEach(b=>b.addEventListener('click',()=>load(b.dataset.lab)));run.addEventListener('click',act);$('lab-reset').addEventListener('click',()=>load(key));load(key);
})();

// Play each existing project workflow automatically, while allowing manual exploration.
document.querySelectorAll('.project').forEach(project=>{
 const play=project.querySelector('.workflow-play'), nodes=[...project.querySelectorAll('.node')], details=project.querySelector('.workflow-details');let sequence=[];
 function finish(){sequence.forEach(clearTimeout);sequence=[];play.disabled=false;play.innerHTML='<span aria-hidden="true">▷</span> Play workflow'}
 play.addEventListener('click',()=>{finish();details.open=true;play.disabled=true;play.textContent='Playing workflow…';nodes.forEach((n,i)=>sequence.push(setTimeout(()=>{n.click();if(i===nodes.length-1)finish()},i*(media.matches?0:750))))});
 details.addEventListener('toggle',()=>{if(!details.open)finish()});
});
