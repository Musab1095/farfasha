// لعبة حصد الدجاج
const HC=['#f01818','#14aaf0','#2ed012','#f7c600'];
const HP=[[52,462],[52,58],[308,58],[308,462]],CX=180,CY=260,HR=130,N=22;
let hm={x:CX,y:CY,a:0},hj={x:0,y:0},hkey='',hlast=0,hsent=0,hview={},pops=[],bip=0;
const hh=n=>{const dx=HP[n][0]-CX,dy=HP[n][1]-CY,l=Math.hypot(dx,dy);return[CX+dx/l*(HR-14),CY+dy/l*(HR-14)]};
const kind=id=>{const s=id/1000|0,g=id%1000;return(s*7+g)%11===3?'gold':(s+g*3)%9===4?'fast':''};
const val=id=>kind(id)==='gold'?3:1;
// موقع الدجاجة محسوب من الوقت، فيراه الجميع في المكان نفسه
function chick(id,t){const s=id/1000|0,g=id%1000,q=kind(id)==='fast'?3:1,a=s*2.4+g*1.7,r=6+((s*37+g*53)%48),w=q>1?38:18;return[CX+r*Math.cos(a)+w*Math.sin(t*q*(.5+s%5*.13)+s+g),CY+r*Math.sin(a)+w*Math.cos(t*q*(.45+s%7*.09)+s*2+g)]}
const mine=i=>P[i]?.hen?.r===room.round?P[i].hen:null;
// صاحب كل دجاجة: أحدث التقاط (والسالب يعني إسقاطاً)، والمودعة لا تُنتزع
function claims(){const o={};room.ids.forEach(i=>{for(const[k,v]of Object.entries(mine(i)?.got||{})){const ms=Math.abs(v);if(!o[k]||ms>o[k].ms)o[k]={i,ms,free:v<0}}});
room.ids.forEach(i=>(mine(i)?.bank||[]).forEach(k=>{if(!o[k]?.bank)o[k]={i,ms:o[k]?.ms||0,bank:true}}));return o}
const myHen=()=>me.hen?.r===room.round?me.hen:{r:room.round,got:{},bank:[],hold:0};
const points=(i,o)=>(mine(i)?.bank||[]).filter(k=>o[k]?.i===i).reduce((a,k)=>a+val(k),0);
const taken=(o,id)=>o[id]&&!o[id].free;
function slot(o,s){let g=0;while(taken(o,s*1000+g))g++;return s*1000+g}
function hsave(h){hsent=Date.now();saveMe({hen:{...h,x:hm.x|0,y:hm.y|0,a:+hm.a.toFixed(1)}})}
const now3=()=>Date.now()-t0-3000;
const playing=()=>room&&room.phase==='play'&&room.game==='hen'&&room.ids.includes(uid)&&now3()>0&&now3()<room.len*1000;
function grab(){if(!playing())return;const h=myHen(),o=claims(),ms=now3();if(h.hold)return say('أودع ما تحمله أولاً');
let id=null;
for(const i of room.ids){const q=mine(i),v=mine(i)&&i!==uid?hview[i]:null;if(v&&q.hold){const c=o[q.hold-1];if(c&&c.i===i&&!c.bank&&ms-c.ms>1500&&Math.hypot(v.x-hm.x,v.y-hm.y)<30){id=q.hold-1;say('خطفت دجاجة! 😎');break}}}
if(id===null){let best=26;for(let s=0;s<N;s++){const k=slot(o,s),[x,y]=chick(k,ms/1000),d=Math.hypot(x-hm.x,y-hm.y);if(d<best){best=d;id=k}}}
if(id===null)return;h.got={...h.got,[id]:ms};h.hold=id+1;beep(kind(id)==='gold'?1500:750);setTimeout(()=>beep(950),90);hsave(h)}
function drop(){if(!playing())return;const h=myHen();if(!h.hold)return;h.got={...h.got,[h.hold-1]:-now3()};h.hold=0;beep(300);hsave(h)}
function hen(){const k=String(room.round);if(hkey!==k){hkey=k;const n=room.ids.indexOf(uid),q=mine(uid),p=q?[q.x,q.y]:n<0?[CX,CY]:hh(n);hm={x:p[0],y:p[1],a:0};hj={x:0,y:0};hview={};pops=[]}
const j=$('hjoy');if(j&&!j.dataset.b){j.dataset.b=1;const kn=j.firstChild;kn.style.background=HC[room.ids.indexOf(uid)]||'#999';
const set=(x,y)=>{hj={x,y};kn.style.transform=`translate(${x*42}px,${y*42}px)`};
j.onpointermove=e=>{if(!j.hasPointerCapture(e.pointerId))return;const b=j.getBoundingClientRect(),x=(e.clientX-b.left-b.width/2)/45,y=(e.clientY-b.top-b.height/2)/45,m=Math.max(1,Math.hypot(x,y));set(x/m,y/m)};
j.onpointerdown=e=>{j.setPointerCapture(e.pointerId);j.onpointermove(e)};j.onpointerup=j.onpointercancel=()=>set(0,0);$('grab').onpointerdown=grab;$('drop').onpointerdown=drop}}
const circ=(c,x,y,r,f)=>{c.fillStyle=f;c.beginPath();c.arc(x,y,r,0,7);c.fill()};
function drawHen(c,x,y,t,q='',s=1){const f=Math.sin(t*14);c.save();c.translate(x,y);c.scale(s,s);circ(c,2,8,8,'#0003');c.strokeStyle='#f90';c.lineWidth=2;
for(const a of[-3,3]){c.beginPath();c.moveTo(a,5);c.lineTo(a+f*a,12);c.stroke()}
circ(c,0,0,9,q==='gold'?'#ffd21f':q==='fast'?'#cdeaff':'#fff');circ(c,-7,-2,4,'#ddd');c.fillStyle='#ccc';c.beginPath();c.ellipse(-2,1,6,3+f*1.5,f*.4,0,7);c.fill();circ(c,6,-7,5,q==='gold'?'#ffe468':'#fff');circ(c,6,-12,2.5,'#e12');circ(c,8,-8,1,'#111');c.fillStyle='#f90';c.fillRect(10,-8,5,3);c.restore()}
function drawMan(c,x,y,a,col,walk){c.save();c.translate(x,y);circ(c,3,6,15,'#0004');c.rotate(a);const w=walk?Math.sin(Date.now()/90)*6:0;c.lineCap='round';c.strokeStyle='#432';c.lineWidth=6;
for(const s of[-1,1]){c.beginPath();c.moveTo(0,s*6);c.lineTo(-13-w*s,s*7);c.stroke()}c.strokeStyle=col;
for(const s of[-1,1]){c.beginPath();c.moveTo(0,s*11);c.lineTo(11+w*s,s*14);c.stroke()}circ(c,0,0,14,col);circ(c,-3,-3,8,'#ffffff40');for(const s of[-4,4]){circ(c,8,s,3.2,'#fff');circ(c,9,s,1.4,'#111')}c.restore()}
function hpaint(o,el){const c=$('farm').getContext('2d'),I=room.ids,left=room.len-el;c.fillStyle='#8fd422';c.fillRect(0,0,360,520);
for(let n=0;n<70;n++)circ(c,n*97%360,n*151%520,2+n%4,'#a6e236');
for(const[x,y]of[[180,45],[180,478],[10,260],[352,260]]){circ(c,x+5,y+7,27,'#0003');circ(c,x,y,27,'#2f8f1d');circ(c,x-4,y-4,18,'#46ad24');circ(c,x-7,y-7,9,'#62c532')}
I.forEach((i,n)=>{const[x,y]=HP[n],q=points(i,o),held=(mine(i)?.bank||[]).length;c.strokeStyle=HC[n];c.lineWidth=5;c.strokeRect(x-42,y-40,84,80);for(let k=-42;k<=42;k+=21){c.fillStyle=HC[n];c.fillRect(x+k-3,y-45,6,10);c.fillRect(x+k-3,y+35,6,10)}
for(let k=0;k<Math.min(held,12);k++)drawHen(c,x-27+k%4*18,y-20+(k/4|0)*17,el+k,'',.65);c.fillStyle='#000a';c.fillRect(x-20,y+27,40,21);c.fillStyle='#fff';c.textAlign='center';c.font='800 15px Cairo';c.fillText(q,x,y+43);c.font='11px Cairo';c.fillText((i===uid?'⭐ ':'')+(P[i]?.name||''),x,y-49)});
const ring=()=>{c.beginPath();for(let n=0;n<14;n++){const a=n*Math.PI/7;c[n?'lineTo':'moveTo'](CX+(HR+6)*Math.cos(a),CY+(HR+6)*Math.sin(a))}c.closePath()};
ring();const g=c.createRadialGradient(CX-30,CY-40,10,CX,CY,HR);g.addColorStop(0,'#d08b4a');g.addColorStop(1,'#9c5d2c');c.fillStyle=g;c.fill();for(let n=0;n<26;n++)circ(c,CX+(n*41%190)-95,CY+(n*67%190)-95,4+n%8,n%5?'#7a451f33':'#8a9a2566');c.strokeStyle='#6b3a12';c.lineWidth=7;ring();c.stroke();
I.forEach((i,n)=>{const[x,y]=hh(n);c.strokeStyle=HC[n];c.lineWidth=3;c.setLineDash([5,5]);c.beginPath();c.arc(x,y,21,0,7);c.stroke();c.setLineDash([])});
for(let s=0;s<N;s++){const id=slot(o,s),prev=o[id-1];if(id%1000&&prev&&el*1000-prev.ms<2000)continue;const[x,y]=chick(id,el);drawHen(c,x,y,el+s,kind(id))}
I.forEach((i,n)=>{let p;if(i===uid)p={...hm,m:Math.hypot(hj.x,hj.y)>.1};else{const q=mine(i)||{x:hh(n)[0],y:hh(n)[1],a:0},v=hview[i]=hview[i]||{x:q.x,y:q.y};const m=Math.hypot(q.x-v.x,q.y-v.y)>2;v.x+=(q.x-v.x)*.2;v.y+=(q.y-v.y)*.2;p={x:v.x,y:v.y,a:q.a,m}}
drawMan(c,p.x,p.y,p.a,HC[n],p.m);const h=i===uid?myHen():mine(i);if(h?.hold&&o[h.hold-1]?.i!==(i===uid?null:'')&&(!o[h.hold-1]||o[h.hold-1].i===i))drawHen(c,p.x,p.y-19,el,kind(h.hold-1))});
pops=pops.filter(p=>Date.now()-p.at<900);for(const p of pops){const a=(Date.now()-p.at)/900;c.font='800 24px Cairo';c.fillStyle='#fff';c.fillText(p.t,p.x,p.y-a*40);for(let n=0;n<8;n++)circ(c,p.x+Math.cos(n)*a*35,p.y+Math.sin(n)*a*35,3*(1-a),'#ffd21f')}
c.fillStyle=left<10?'#d11':'#222c';c.fillRect(145,88,70,30);c.fillStyle='#fff';c.font='800 18px Cairo';c.textAlign='center';c.fillText('⏱ '+Math.ceil(Math.max(0,left)),180,110);
const wait=t0+3000-Date.now();if(wait>0){c.font='800 80px Cairo';c.fillText(Math.ceil(wait/1000),CX,CY+25)}}
function hstep(){if(!room||room.phase!=='play'||room.game!=='hen'||!$('farm'))return;
const now=Date.now(),dt=Math.min(.1,(now-hlast)/1000);hlast=now;const el=Math.max(0,now3()/1000),n=room.ids.indexOf(uid);
if(playing()){const moving=Math.hypot(hj.x,hj.y)>.1,h=myHen();let changed=false;
if(moving){const sp=h.hold?105:130;hm.x+=hj.x*sp*dt;hm.y+=hj.y*sp*dt;hm.a=Math.atan2(hj.y,hj.x);const dx=hm.x-CX,dy=hm.y-CY,l=Math.hypot(dx,dy);if(l>HR-10){hm.x=CX+dx/l*(HR-10);hm.y=CY+dy/l*(HR-10)}}
if(h.hold){const o=claims(),id=h.hold-1,[x,y]=hh(n);if(o[id]&&o[id].i!==uid){h.hold=0;changed=true;say('خُطفت دجاجتك!')}
else if(Math.hypot(x-hm.x,y-hm.y)<24){h.bank=[...h.bank,id];h.hold=0;changed=true;pops.push({x,y,t:'+'+val(id),at:now});beep(1100);setTimeout(()=>beep(1400),120)}}
if(changed||(moving&&now-hsent>300))hsave(h);
const s=Math.ceil(room.len-el);if(s<=10&&s!==bip){bip=s;beep(880)}else if(Math.random()<.004)beep(420+Math.random()*120)}
hpaint(claims(),el)}
setInterval(hstep,33);
onkeydown=e=>{if(e.key===' ')grab();if(e.key==='x')drop()};
