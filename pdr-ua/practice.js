// Практика: живі ситуації. Вид зверху, ви керуєте швидкістю (газ/гальмо) і сигналом повороту.
(()=>{
const W=400,H=600,LW=70,CX=200,CY=300;
const rnd=(()=>{let s=7;return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296}})();
// --- траєкторії ---
function rounded(pts,r){if(!r||pts.length<3)return pts;const out=[pts[0]];
 for(let i=1;i<pts.length-1;i++){const a=pts[i-1],b=pts[i],c=pts[i+1],d1=Math.hypot(b[0]-a[0],b[1]-a[1]),d2=Math.hypot(c[0]-b[0],c[1]-b[1]),k=Math.min(r,d1/2,d2/2);
  const p1=[b[0]+(a[0]-b[0])*k/d1,b[1]+(a[1]-b[1])*k/d1],p2=[b[0]+(c[0]-b[0])*k/d2,b[1]+(c[1]-b[1])*k/d2];
  for(let t=0;t<=1;t+=1/14){const u=1-t;out.push([u*u*p1[0]+2*u*t*b[0]+t*t*p2[0],u*u*p1[1]+2*u*t*b[1]+t*t*p2[1]])}}
 out.push(pts[pts.length-1]);return out}
function Path(pts,r){this.p=rounded(pts,r);this.c=[0];for(let i=1;i<this.p.length;i++)this.c.push(this.c[i-1]+Math.hypot(this.p[i][0]-this.p[i-1][0],this.p[i][1]-this.p[i-1][1]));this.len=this.c[this.c.length-1]}
Path.prototype.at=function(s){s=Math.max(0,Math.min(this.len,s));let i=1;while(i<this.c.length-1&&this.c[i]<s)i++;const a=this.p[i-1],b=this.p[i],d=this.c[i]-this.c[i-1]||1,t=(s-this.c[i-1])/d;
 return{x:a[0]+(b[0]-a[0])*t,y:a[1]+(b[1]-a[1])*t,a:Math.atan2(b[1]-a[1],b[0]-a[0])}};
// --- рівні ---
const cyc=(arr)=>{const tot=arr.reduce((s,x)=>s+x[1],0);return t=>{t=t%tot;for(const [st,d] of arr){if(t<d)return st;t-=d}return arr[0][0]}};
const UP=()=>new Path([[215,590],[215,10]]);
// need(side): який покажчик бачить користувач (у лівосторонньому русі дорога дзеркальна)
const need=d=>window.__simMir?(d==='L'?'R':'L'):d;
const sigCheck=(S,add,d,from,to)=>{if(S.s>=from&&S.s<to&&S.sig!==need(d)&&!S.sigWarn){S.sigWarn=1;add('sig',false,need(d))}};
const pedHit=(S,y,x0=165,x1=235)=>S.peds.some(p=>p.x>x0&&p.x<x1&&Math.abs(p.y-y)<34);
const inBox=S=>S.s>=255&&S.s<=345;
const redLine=(L,S,add)=>{const l=L.lights[0];if(S.prevS<255&&S.s>=255&&l.st(S.t,S)==='red')add('rule',true)};
// Порушення «не пропустив» — лише коли ви виїжджаєте на смугу, а учасник на ній або ще під’їжджає.
// Хто вже проїхав чи пройшов вашу смугу, а також той, повз кого вже проїхали ви, не рахується.
// машина впоперек: d — скільки їй лишилось до вашої смуги (від’ємне — вже минула)
const crossCar=(S,n,ahead=85)=>{const me=S.me,c=Math.cos(n.a);if(!me||Math.abs(c)<.9||Math.abs(me.y-n.y)>26)return false;const d=(me.x-n.x)*Math.sign(c);return d>-24&&d<ahead};
// зустрічна під час повороту ліворуч (їде вниз по смузі x=185)
const oncoming=S=>{const me=S.me;return!!me&&Math.abs(me.x-185)<22&&me.y>255&&me.y<345&&S.npcs.some(n=>Math.abs(n.x-185)<5&&me.y-n.y>-26&&me.y-n.y<95)};
// пішохід або велосипедист: на вашій половині чи йде до неї, і ви саме перетинаєте його смугу
const onWay=(S,y)=>{const me=S.me;return!!me&&Math.abs(me.y-y)<30&&S.peds.some(p=>!p.ball&&Math.abs(p.y-y)<34&&(p.x>192&&p.x<238||p.x>165&&p.x<=192&&Math.cos(p.a)>.3||p.x>=238&&p.x<250&&Math.cos(p.a)<-.3))};
const GREEN=()=>[{x:255,y:345,st:()=>'green'}];
const E='#f5b800',Bl='#2563eb',Gr='#16a34a',Vi='#8b5cf6';
const WE=[[-30,315],[430,315]],EW=[[430,285],[-30,285]];
const isUS=()=>(window.__simP||{}).code==='us';
const LV=[
{id:49,junction:true,lights:[{x:255,y:345,st:()=>'red'}],player:[[215,590],[215,315],[430,315]],round:40,npcs:[[WE,1.2,80,'#facc15'],[WE,3.4,80,'#a855f7']],
 check(S,add){sigCheck(S,add,'R',150,255);if(S.s>=165&&S.s<=258&&S.v<2.5)S.stopOk=true;if(S.prevS<255&&S.s>=255&&!S.stopOk)add('rule',true);const m=S.me;if(m&&m.y<345&&m.x<300&&S.npcs.some(n=>Math.abs(n.y-m.y)<24&&m.x-n.x>-20&&m.x-n.x<80))add('rule',true)}},
{id:50,junction:true,sign:{k:'stop',x:252,y:352},signs:[{k:'stop',x:148,y:248},{k:'stop',x:148,y:352},{k:'stop',x:252,y:248}],npcs:[[EW,1.6,70,'#facc15']],
 check(S,add){if(S.s>=165&&S.s<=258&&S.v<2.5)S.stopOk=true;if(S.prevS<255&&S.s>=255&&!S.stopOk)add('rule',true);if(S.npcs.some(n=>crossCar(S,n)))add('rule',true)}},
{id:1,junction:true,lights:[{x:255,y:345,st:cyc([['red',7],['green',6],['yellow',2]])}],
 npcs:[[WE,2.0,90,E],[EW,2.8,90,Bl],[WE,3.6,90,Gr],[EW,4.4,90,Vi]],check(S,add){redLine(this,S,add)}},
{id:2,zebra:300,peds:[[[[140,300],[262,300]],2.5,25],[[[262,308],[140,308]],11,25]],check(S,add){if(onWay(S,300))add('rule',true)}},
{id:3,junction:true,npcs:[[EW,2.0,76,E],[WE,9,80,Bl]],check(S,add){if(S.npcs.some(n=>Math.cos(n.a)<0&&crossCar(S,n)))add('rule',true)}},
{id:4,junction:true,sign:{k:'stop',x:252,y:352},npcs:[[EW,2.0,70,E],[WE,3.0,70,Gr],[EW,9.0,70,Vi],[WE,11.0,70,Bl]],
 check(S,add){if(S.s>=165&&S.s<=258&&S.v<2.5)S.stopOk=true;if(S.prevS<255&&S.s>=255&&!S.stopOk)add('rule',true);
  if(S.npcs.some(n=>crossCar(S,n)))add('rule',true)}},
{id:5,rail:300,train:{t0:5.5,v:160},barrier:t=>t>=2.5&&t<=11.5,check(S,add){if(S.prevS<245&&S.s>=245&&this.barrier(S.t))add('rule',true)}},
{id:6,zebra:130,player:[[215,590],[215,30]],end:540,limits:[[0,50],[150,30],[380,50]],
 signs:[{k:'speed:50',x:252,y:560},{k:'children',x:252,y:420},{k:'speed:30',x:252,y:400},{k:'speed:50',x:252,y:215}],
 peds:[{pts:[[140,135],[262,135]],trig:340,v:30}],check(S,add){if(onWay(S,135))add('rule',true)}},
{id:7,junction:true,player:[[215,590],[215,285],[-30,285]],round:55,
 npcs:[[[[185,-30],[185,640]],2.0,75,E],[[[185,-30],[185,640]],9.5,75,Gr]],
 check(S,add){sigCheck(S,add,'L',180,260);if(oncoming(S))add('rule',true)}},
{id:8,junction:true,sign:{k:'yield',x:252,y:352},npcs:[[WE,1.4,80,E],[EW,2.6,80,Bl],[WE,4.0,80,Gr],[EW,11,80,Vi]],
 check(S,add){if(S.npcs.some(n=>crossCar(S,n)))add('rule',true)}},
{id:9,junction:true,player:[[215,590],[215,315],[430,315]],round:40,zebraV:272,
 peds:[{pts:[[272,250],[272,380]],trig:150,v:30},{pts:[[272,385],[272,245]],trig:170,v:24}],
 check(S,add){sigCheck(S,add,'R',150,255);const m=S.me;if(m&&m.x>248&&m.x<296&&S.peds.some(p=>{const d=p.y-315,dy=Math.sin(p.a);return Math.abs(p.x-272)<6&&(Math.abs(d)<22||d<-22&&d>-34&&dy>.3||d>22&&d<34&&dy<-.3)}))add('rule',true)}},
{id:10,junction:true,lights:[{x:255,y:345,st:(t,S)=>{if(!S||S.s<150&&S.lt==null)return'green';if(S.lt==null)S.lt=S.t;const d=S.t-S.lt;return d<2.5?'yellow':d<9?'red':'green'}}],
 npcs:[],check(S,add){const l=this.lights[0];if(S.prevS<255&&S.s>=255&&l.st(S.t,S)!=='green')add('rule',true)}},
{id:11,junction:true,lights:GREEN(),npcs:[[WE,4.2,120,'#f8fafc','amb']],
 check(S,add){const n=S.npcs[0],m=S.me;if(n&&m&&m.y<345&&m.y>255&&215-n.x>-24&&215-n.x<200)add('rule',true)}},
{id:12,junction:true,lights:GREEN(),stat:[{x:215,y:238,go:8,v:70,col:E},{x:215,y:204,go:7.6,v:70,col:Bl},{x:215,y:170,go:7.2,v:70,col:Gr},{x:215,y:136,go:6.8,v:70,col:Vi}],
 check(S,add){if(S.prevS<255&&S.s>=255&&S.npcs.some(n=>Math.abs(n.x-215)<14&&n.y>200&&n.y<300))add('rule',true)}},
{id:13,lead:{y:440,v:48,stop:250,wait:4},check(S,add){const c=S.lead;if(c){const gap=S.me?S.me.y-c.y:999;if(gap<46&&S.v>18){S.dist=(S.dist||0)+1;if(S.dist>20)add('dist',false)}}}},
{id:14,cyc:300,signs:[{k:'bikePath',x:252,y:400}],peds:[{pts:[[100,300],[330,300]],trig:130,v:46,bike:1},{pts:[[330,308],[100,308]],trig:150,v:30,bike:1}],
 check(S,add){if(onWay(S,300))add('rule',true)}},
{id:15,busStop:360,bus:{x:240,y:360,trig:90,v:55},check(S,add){const b=S.bus;if(b&&b.moving&&S.me&&S.me.y<b.y+45&&S.me.y>b.y-15&&b.x<236)add('rule',true)}},
{id:16,rail:300,noBarrier:true,train:{t0:6,v:170},barrier:t=>t>=2&&t<=11,check(S,add){if(S.prevS<245&&S.s>=245&&this.barrier(S.t))add('rule',true)}},
{id:17,limits:[[0,50],[120,20],[480,50]],signs:[{k:'children',x:252,y:470},{k:'speed:20',x:252,y:440},{k:'speed:50',x:252,y:115}],
 peds:[{pts:[[150,330],[262,318]],trig:170,v:17},{pts:[[262,215],[140,225]],trig:290,v:19}],
 check(S,add){if(S.me&&S.peds.some(p=>Math.abs(p.x-S.me.x)<20&&S.me.y-p.y>0&&S.me.y-p.y<45&&S.v>8))add('rule',true)}},
{id:18,limits:[[0,50],[150,30],[470,50]],cones:[[238,400],[236,380],[234,360],[233,340],[233,320],[233,300],[233,280],[234,260],[236,240],[238,220]],
 signs:[{k:'works',x:262,y:455},{k:'speed:30',x:262,y:425},{k:'speed:50',x:262,y:120}],peds:[{pts:[[262,300],[205,296]],trig:215,v:14,worker:1},{pts:[[205,296],[268,292]],trig:215,v:0.001}],
 check(S,add){if(S.me&&S.me.y-298<45&&S.me.y-298>-30&&S.peds.some(p=>p.x>195&&p.x<232&&Math.abs(p.y-298)<30))add('rule',true)}},
{id:19,peds:[{pts:[[290,250],[120,262]],trig:200,v:85,ball:1},{pts:[[290,250],[120,262]],trig:232,v:45}],
 check(S,add){if(S.me&&S.peds.some(p=>!p.ball&&p.x>190&&p.x<240&&S.me.y-p.y>-10&&S.me.y-p.y<30&&S.v>8))add('rule',true)}},
{id:20,junction:true,sign:{k:'main',x:252,y:352},stat:[{x:150,y:315,go:99,v:0,col:E,a:0},{x:255,y:285,go:99,v:0,col:Bl,a:Math.PI}],
 check(S,add){if(S.s>150&&S.s<255&&S.v<6){S.idle=(S.idle||0)+1;if(S.idle>45)add('rule',false)}}},
{id:21,junction:true,lights:GREEN(),player:[[215,590],[215,285],[-30,285]],round:55,
 npcs:[[[[185,-30],[185,640]],1.4,80,E],[[[185,-30],[185,640]],3.0,80,Bl],[[[185,-30],[185,640]],11,80,Gr]],
 check(S,add){sigCheck(S,add,'L',180,260);if(oncoming(S))add('rule',true)}},
{id:22,fog:1,stat:[{x:215,y:230,go:9,v:70,col:Vi,hazard:1}],
 check(S,add){if(S.t<9&&S.me&&S.me.y-230<48&&S.v>20)add('rule',true)}},
// --- нові ситуації ---
// регулювальник: руки поперек вашої смуги — стій, повернувся боком — їдь
{id:23,junction:true,officer:t=>t<7?'stop':'go',npcs:[[WE,.8,90,E],[EW,2.2,90,Bl],[WE,3.8,90,Gr]],
 check(S,add){if(S.prevS<255&&S.s>=255&&this.officer(S.t)==='stop')add('rule',true)}},
// звуження: ваша смуга перекрита, зустрічні мають перевагу
{id:24,player:[[215,590],[215,400],[200,370],[185,345],[185,235],[200,205],[215,180],[215,10]],end:575,block:[222,350,228],signs:[{k:'works',x:262,y:440}],
 npcs:[[[[185,-30],[185,640]],.6,85,E],[[[185,-30],[185,640]],2.6,85,Bl],[[[185,-30],[185,640]],11,85,Gr]],
 check(S,add){const m=S.me;if(m&&m.x<204&&m.y>190&&m.y<380&&S.npcs.some(n=>n.y<m.y+25&&m.y-n.y<170))add('rule',true)}},
// кругове перехрестя: дати дорогу тим, хто на колі; перед з’їздом — покажчик
{id:25,junction:true,circle:1,sign:{k:'yield',x:258,y:408},
 player:[[215,590],[215,385],[224,362],[240,345],[252,322],[255,300],[252,278],[240,255],[224,238],[215,215],[215,10]],end:580,
 npcs:[0,1,2].map(i=>[[[200,245],[161,261],[145,300],[161,339],[200,355],[239,339],[255,300],[239,261],[200,245],[161,261],[145,300],[161,339],[200,355],[239,339],[255,300],[430,300]],[.2,1.6,9][i],75,[E,Bl,Gr][i]]),
 check(S,add){const m=S.me;sigCheck(S,add,'R',300,345);if(m&&S.prevS<208&&S.s>=208&&S.npcs.some(n=>n.x<228&&n.x>135&&n.y>262&&n.y<372))add('rule',true)}},
// виїзд від тротуару
{id:26,player:[[238,590],[238,555],[233,535],[221,505],[215,480],[215,10]],end:570,solo:1,
 npcs:[[[[215,700],[215,-40]],.3,120,Bl],[[[215,700],[215,-40]],1.6,120,Gr]],
 check(S,add){const m=S.me;if(S.s>8&&S.s<60&&S.sig!==need('L')&&!S.sigWarn){S.sigWarn=1;add('sig',false,need('L'))}
  if(m&&m.x<231&&S.s<130&&S.npcs.some(n=>n.y-m.y>-30&&n.y-m.y<130))add('rule',true)}},
// зупинка у вказаному місці з покажчиком
{id:27,bay:[250,345],
 check(S,add){if(S.s>=245&&S.s<=345&&S.v<2&&S.sig===need('R')){S.hold=(S.hold||0)+1;if(S.hold>25)S.parked=1}if(S.prevS<350&&S.s>=350&&!S.parked)add('rule',true)}},
// тварина вибігає на дорогу
{id:28,peds:[{pts:[[300,262],[90,285]],trig:200,v:75,animal:1}],
 check(S,add){const m=S.me;if(m&&S.v>8&&S.peds.some(p=>p.x>190&&p.x<245&&m.y-p.y>-10&&m.y-p.y<34))add('rule',true)}},
// повільний велосипедист попереду
{id:29,lead:{y:430,v:26,stop:-999,wait:0,bike:1,off:170},
 check(S,add){const c=S.lead,m=S.me;if(c&&m&&c.x<232&&m.y-c.y>0&&m.y-c.y<52&&S.v>34){S.dist=(S.dist||0)+1;if(S.dist>18)add('dist',false)}}},
// людина з білою тростиною переходить поза переходом
{id:30,peds:[{pts:[[135,300],[272,300]],trig:110,v:24,cane:1}],
 check(S,add){const m=S.me;if(m&&Math.abs(m.y-300)<30&&S.peds.some(p=>p.x>165&&p.x<236))add('rule',true)}},
// поворот праворуч: велосипедист їде прямо праворуч від вас
{id:31,junction:true,bikeLane:1,player:[[215,590],[215,315],[430,315]],round:40,
 peds:[{pts:[[243,525],[243,-30]],t0:1.0,v:55,bike:1}],
 check(S,add){sigCheck(S,add,'R',150,255);const m=S.me;if(m&&m.x>224&&m.x<256&&S.peds.some(p=>p.y-m.y>-22&&p.y-m.y<85))add('rule',true)}},
// світлофор блимає жовтим: діють знаки пріоритету
{id:32,junction:true,sign:{k:'yield',x:262,y:392},lights:[{x:255,y:345,st:()=>'flash'}],npcs:[[WE,1.2,85,E],[EW,2.4,85,Bl],[WE,3.9,85,Gr],[EW,11,85,Vi]],
 check(S,add){if(S.npcs.some(n=>crossCar(S,n)))add('rule',true)}},
// лежачий поліцейський
{id:33,hump:300,signs:[{k:'children',x:252,y:420}],
 check(S,add){const m=S.me;if(m&&Math.abs(m.y-300)<14&&S.v*.75>25)add('rule',true)}},
// черга за переїздом: не виїжджати на рейки
{id:34,rail:300,noBarrier:true,barrier:()=>false,stat:[{x:215,y:236,go:8,v:60,col:E},{x:215,y:202,go:7.5,v:60,col:Bl},{x:215,y:168,go:7,v:60,col:Gr}],
 check(S,add){if(S.prevS<245&&S.s>=245&&S.npcs.some(n=>Math.abs(n.x-215)<14&&n.y>192&&n.y<290))add('rule',true)}},
// --- світло, прилади, погода ---
{id:35,tunnel:[150,430],check(S,add){if(S.prevS<150&&S.s>=150&&!S.beam)add('rule',true)}},
{id:36,cond:'night',zebra:260,peds:[{pts:[[140,260],[262,260]],trig:170,v:26}],
 check(S,add){if(S.s>90&&!S.beam)add('rule',true);if(onWay(S,260))add('rule',true)}},
{id:37,cond:'night',npcs:[[[[185,-30],[185,640]],2.4,80,E],[[[185,-30],[185,640]],5.5,80,Bl]],
 check(S,add){const m=S.me;if(S.s>90&&!S.beam)add('rule',true);if(m&&S.beam===2&&S.npcs.some(n=>m.y-n.y>0&&m.y-n.y<290))add('rule',true)}},
{id:38,fog:1,signs:[{k:'children',x:252,y:420}],
 check(S,add){if(S.s>120&&S.beam!==1)add('rule',true);if(S.s>40&&S.v*.75>42)add('rule',true)}},
{id:39,cond:'rain',check(S,add){if(S.s>110&&!(S.wip&&S.beam))add('rule',true)}},
{id:40,fail:1,bay:[250,400],noP:1,
 check(S,add){if(S.s>=245&&S.s<=405&&S.v<2&&S.sig===need('R')&&S.haz){S.hold=(S.hold||0)+1;if(S.hold>40)S.parked=1}if(S.prevS<420&&S.s>=420&&!S.parked)add('rule',true)}},
{id:41,stat:[{x:215,y:190,go:11,v:70,col:E},{x:215,y:156,go:10.6,v:70,col:Bl},{x:215,y:122,go:10.2,v:70,col:Gr}],
 check(S,add){const m=S.me;if(m&&S.t<10&&m.y-190<150&&!S.haz)add('rule',true)}},
{id:42,npcs:[[[[186,780],[186,-60]],1.8,140,'#f8fafc','amb']],
 check(S,add){const n=S.npcs[0],m=S.me;if(n&&m&&n.y-m.y<120&&n.y-m.y>-10&&(S.v>22||S.sig!==need('R')))add('rule',true)}},
// --- люди, тварини, особливі місця ---
{id:43,stat:[{x:241,y:300,go:99,v:0,col:'#facc15',kind:'bus',haz:1}],peds:[{pts:[[236,250],[130,250]],trig:190,v:30}],
 check(S,add){const m=S.me;if(m&&m.y<345&&m.y>255&&S.v*.75>25)add('rule',true);if(onWay(S,250))add('rule',true)}},
{id:44,stat:[{x:184,y:300,go:99,v:0,col:'#dc2626',kind:'tram'}],peds:[{pts:[[262,285],[186,285]],trig:150,v:24},{pts:[[266,310],[186,310]],trig:165,v:22},{pts:[[270,330],[186,325]],trig:180,v:21}],
 check(S,add){const m=S.me;if(m&&m.y<345&&m.y>265&&S.peds.some(p=>p.x>186&&p.x<240))add('rule',true)}},
{id:45,walk:420,peds:[{pts:[[100,420],[330,420]],t0:1.6,v:34},{pts:[[330,428],[100,428]],t0:3.2,v:30},{pts:[[80,415],[330,415]],t0:4.4,v:36,bike:1}],
 check(S,add){if(onWay(S,420))add('rule',true)}},
{id:46,puddle:300,check(S,add){const m=S.me;if(m&&Math.abs(m.y-300)<26&&S.v*.75>25)add('rule',true)}},
{id:47,cond:'snow',zebra:290,peds:[{pts:[[140,290],[262,290]],trig:150,v:22}],
 check(S,add){const m=S.me;if(m&&m.y<430&&m.y>260&&S.v*.75>40)add('rule',true);if(onWay(S,290))add('rule',true)}},
{id:48,lead:{y:420,v:22,stop:-999,wait:0,horse:1,off:160},
 check(S,add){const c=S.lead,m=S.me;if(c&&m&&c.x<232&&m.y-c.y>0&&m.y-c.y<66&&S.v>30){S.dist=(S.dist||0)+1;if(S.dist>14)add('dist',true)}}}
];
LV.forEach(l=>{l.path=l.player||[[215,590],[215,10]];l.player=new Path(l.path,l.round);if(!l.end)l.end=l.round?l.player.len-30:575;l.limit=50});
// --- вправи: кожна ситуація у 5 умовах × 8 сценаріїв ---
const CONDS=['day','dusk','night','rain','snow'],CIC=['☀️','🌇','🌙','🌧️','❄️'],NS=8,NV=CONDS.length*NS;
const BRAKE={rain:120,snow:90};
const VX={1:[0,-0.3,0.3,-0.6,0.6,-0.9,0.9],2:[0,-0.3,0.3,-0.6,0.6,-0.9,0.9],3:[0,-0.3,0.3,-0.6,0.6,0.9,1.2],4:[0,-0.3,0.3,-0.6,0.6,-0.9,0.9],5:[0,-0.3,0.3,-0.6,0.6,-0.9,0.9],6:[0,-10,10,-20,20,-30,30],7:[0,-0.3,0.3,-0.6,-0.9,0.6,-1.2],8:[0,-0.3,0.3,-0.6,0.6,0.9,-0.9],9:[0,-10,10,-20,20,-30,30],10:[0,-10,10,-20,20,-30,30],11:[0,-0.3,0.3,-0.6,0.6,-0.9,0.9],12:[0,-0.3,0.3,-0.6,0.6,-0.9,0.9],13:[0,-10,10,-20,20,-30,30],14:[0,-10,10,-20,20,-30,30],15:[0,-10,10,-20,20,-30,30],16:[0,-0.3,0.3,-0.6,0.6,-0.9,0.9],17:[0,-10,10,-20,20,-30,30],18:[0,-10,10,-20,20,-30,-40],19:[0,-10,10,-20,20,-30,-40],20:[0,-0.3,0.3,-0.6,0.6,-0.9,0.9],21:[0,-0.3,0.3,-0.6,0.6,-0.9,0.9],22:[0,-0.3,0.3,-0.6,0.6,-0.9,0.9]};
function variant(base,v){const cond=v?CONDS[Math.floor(v/NS)]:base.cond||'day',k=v%NS,L=Object.assign({},base,{cond,vi:v});delete L._p;delete L._pp;
 if(!k)return L;
 // x: зсув часу (с) або, для подій від положення водія, зсув точки спрацювання (px); значення з VX перевірені автопілотом
 const byPos=[6,9,10,13,14,15,17,18,19].includes(base.id),x=window.__VX!=null?window.__VX:(VX[base.id]||[])[k-1]||0,d=byPos?0:x,dt=byPos?x:0,f=[1,1.1,.92,1.16,.86,1.05,1.12,.95][k],odd=k%2===1,cols=['#f5b800','#2563eb','#16a34a','#8b5cf6','#f8fafc','#0ea5e9','#db2777','#78716c'],id=base.id;
 L.d=d;
 if(base.lights&&id!==10&&base.lights[0].x){const l=base.lights[0];L.lights=[Object.assign({},l,{st:(t,S)=>l.st(((t-d)%150+150)%150,S)})]}
 if(id===10){const trig=150+dt,yel=[2.5,3,2.2,2.8,3.2,2.4,3,2.6][k],red=[9,8,10,7.5,11,8.5,9.5,7][k];
  L.lights=[{x:255,y:345,st:(t,S)=>{if(!S||S.s<trig&&S.lt==null)return'green';if(S.lt==null)S.lt=S.t;const x=S.t-S.lt;return x<yel?'yellow':x<red?'red':'green'}}]}
 const sync=!!(base.lights&&id===1);
 if(base.npcs)L.npcs=base.npcs.map(([pts,t0,sp,col,kind],i)=>[pts,t0+d+(sync||id===11?0:((k+i)%3)*.35),sp*(sync?1:f),kind?col:cols[(i*3+k)%8],kind]);
 if(base.stat)L.stat=base.stat.map((o,i)=>Object.assign({},o,{col:cols[(i+k)%8],go:o.go<90?o.go+d:o.go}));
 if(base.train){const b=base.barrier;L.train={t0:base.train.t0+d,v:base.train.v*f};L.barrier=t=>b(t-d)}
 if(base.lead)L.lead={y:base.lead.y-dt/2,v:base.lead.v*f,stop:base.lead.stop+[0,30,-20,50,15,-30,40,65][k],wait:base.lead.wait+(k%4)*.7};
 if(base.bus)L.bus=Object.assign({},base.bus,{trig:base.bus.trig+dt/2,v:base.bus.v*f});
 if(base.peds)L.peds=base.peds.map(pd=>{const o=Array.isArray(pd)?{pts:pd[0],t0:pd[1],v:pd[2]}:Object.assign({},pd),flip=odd&&id!==18;
  if(flip)o.pts=o.pts.slice().reverse();if(o.trig!=null)o.trig=Math.max(40,o.trig+dt*(id===19?.4:.7));else o.t0+=d;if(o.v>1)o.v*=id===19?1:f;return o});
 return L}
// погода й час доби поверх картинки
function weather(c,L,S,me,camY){const t=S.t||0,top=-camY,beam=S.beam||0;
 if(L.tunnel){const off=me.y-(S.me?S.me.y:590),lo=L.tunnel[0]+off,hi=L.tunnel[1]+off;c.fillStyle=beam?'rgba(8,10,20,.55)':'rgba(8,10,20,.9)';c.fillRect(0,lo,W,hi-lo);c.fillStyle='#57534e';c.fillRect(0,hi-6,W,12);c.fillRect(0,lo-6,W,12);c.fillStyle='rgba(253,224,71,.7)';for(let y=lo+20;y<hi;y+=44){c.fillRect(me.x-60,y,5,8);c.fillRect(me.x+40,y,5,8)}}
 if(!L.cond||L.cond==='day')return;
 if(L.cond==='dusk'){c.fillStyle='rgba(120,50,20,.28)';c.fillRect(0,top,W,H)}
 if(L.cond==='night'){const far=beam===2?360:beam===1?240:90,g=c.createRadialGradient(me.x,me.y-(beam===2?130:beam?70:20),beam?45:12,me.x,me.y-(beam===2?130:beam?70:20),far);g.addColorStop(0,beam?'rgba(5,10,30,.08)':'rgba(5,10,30,.55)');g.addColorStop(1,'rgba(5,10,30,.93)');c.fillStyle=g;c.fillRect(0,top,W,H)}
 if(L.cond==='rain'){c.fillStyle='rgba(30,50,90,.24)';c.fillRect(0,top,W,H);c.strokeStyle='rgba(200,220,255,.55)';c.lineWidth=1;c.beginPath();for(let i=0;i<(S.wip?40:130);i++){const x=(i*97+t*60)%W,y=top+(i*53+t*520)%H;c.moveTo(x,y);c.lineTo(x-3,y+13)}c.stroke();if(S.wip){const k=Math.sin(t*5)*.7;c.strokeStyle='rgba(15,23,42,.65)';c.lineWidth=5;c.lineCap='round';[110,250].forEach(px=>{c.beginPath();c.moveTo(px,top+H+10);c.lineTo(px+Math.sin(k)*120,top+H+10-Math.cos(k)*120);c.stroke()});c.lineCap='butt'}else{c.fillStyle='rgba(180,200,230,.35)';for(let i=0;i<26;i++){c.beginPath();c.arc((i*151)%W,top+(i*227+t*14)%H,5+i%5*2,0,7);c.fill()}}}
 if(L.cond==='snow'){c.fillStyle='rgba(235,242,250,.34)';c.fillRect(0,top,W,H);c.fillStyle='rgba(255,255,255,.95)';for(let i=0;i<80;i++){const x=(i*89+Math.sin(t+i)*12+W)%W,y=top+(i*61+t*55)%H;c.beginPath();c.arc(x,y,1.2+i%3*.7,0,7);c.fill()}}}
// --- малювання ---
const imgs={};
// для США малюємо американські знаки; знака «головна дорога» там немає, тож його не показуємо
function usSign(k,px){const m={stop:'us_stop',yield:'us_yield',children:'us_school',works:'us_work'};if(m[k])return window.signSvg(m[k],px);
 const box=g=>`<svg viewBox="0 0 100 100" width="${px}" height="${px}">${g}</svg>`;
 if(k.startsWith('speed:'))return box(`<rect x="16" y="3" width="68" height="94" rx="6" fill="#fff" stroke="#111" stroke-width="4"/><g font-family="Arial" font-weight="700" text-anchor="middle" fill="#111"><text x="50" y="24" font-size="15">SPEED</text><text x="50" y="41" font-size="15">LIMIT</text><text x="50" y="84" font-size="42">${k.slice(6)}</text></g>`);
 return k==='main'?box(''):window.signSvg(k,px)}
function sgnImg(key){const us=(window.__simP||{}).code==='us',k=(us?'us|':'')+key;if(imgs[k])return imgs[k];const i=new Image();let s=window.signSvg?(us?usSign(key,192):window.signSvg(key,192)):'';s=s.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" ');i.src='data:image/svg+xml;utf8,'+encodeURIComponent(s);return imgs[k]=i}
function decos(L){const d=[];let n=0;while(d.length<26&&n++<400){const x=rnd()*W,y=rnd()*H;if(Math.abs(x-CX)<66)continue;if((L.junction||L.rail)&&Math.abs(y-CY)<66)continue;d.push({x,y,r:9+rnd()*9,h:rnd()<.35})}return d}
function drawCar(c,x,y,a,col,o={}){c.save();c.translate(x,y);c.rotate(a);
 const cone=(len,wid,color)=>{const g=c.createLinearGradient(14,0,14+len,0);g.addColorStop(0,color+'.55)');g.addColorStop(1,color+'0)');c.fillStyle=g;c.beginPath();c.moveTo(14,-6);c.lineTo(14+len,-wid);c.lineTo(14+len,wid);c.lineTo(14,6);c.fill()};
 if(o.beam)cone(o.beam===2?190:85,o.beam===2?30:26,'rgba(255,250,200,');if(o.fog)cone(48,38,'rgba(255,225,120,');c.fillStyle='rgba(0,0,0,.25)';c.fillRect(-14,-6,30,17);c.fillStyle='#111827';[[-11,-10],[6,-10],[-11,7],[6,7]].forEach(([wx,wy])=>c.fillRect(wx,wy,6,3));c.fillStyle=col;c.beginPath();c.roundRect(-15,-8,30,16,5);c.fill();c.strokeStyle='rgba(0,0,0,.35)';c.lineWidth=1;c.stroke();
 c.fillStyle='#dbeafe';c.fillRect(2,-6,6,12);c.fillRect(-10,-5,3,10);c.fillStyle='rgba(255,255,255,.22)';c.fillRect(-7,-6,9,12);c.fillStyle=o.brake?'#ff2a2a':'#7f1d1d';c.fillRect(-15,-7,3,4);c.fillRect(-15,3,3,4);c.fillStyle='#fffbd0';c.fillRect(13,-7,3,4);c.fillRect(13,3,3,4);
 if((o.sig||o.haz)&&Math.floor(o.t*3)%2===0){c.fillStyle='#fb923c';(o.haz?[-9,7]:[o.sig==='L'?-9:7]).forEach(yy=>{c.fillRect(11,yy,5,3);c.fillRect(-15,yy,5,3)})}c.restore()}
function drawPed(c,x,y,t){c.save();c.translate(x,y);c.fillStyle='rgba(0,0,0,.25)';c.beginPath();c.ellipse(1,2,6,4,0,0,7);c.fill();c.fillStyle='#f97316';c.beginPath();c.ellipse(0,0,6,4,0,0,7);c.fill();c.fillStyle='#fcd9b6';c.beginPath();c.arc(0,0,3.4,0,7);c.fill();
 c.strokeStyle='#222';c.lineWidth=2;const sw=Math.sin(t*9)*3;c.beginPath();c.moveTo(-1,-5);c.lineTo(-1+sw,-8);c.moveTo(1,5);c.lineTo(1-sw,8);c.stroke();c.restore()}
function drawLight(c,l,t,S){const st=l.st(t,S);c.fillStyle=isUS()?'#e0a800':'#222';c.fillRect(l.x-7,l.y-20,14,40);if(isUS()){c.fillStyle='#222';c.fillRect(l.x-5.5,l.y-18,11,36)}[['red',-12],['yellow',0],['green',12]].forEach(([n,dy])=>{c.fillStyle=(st==='flash'?n==='yellow'&&Math.floor((t||0)*2.5)%2===0&&'yellow':st)===n?({red:'#ef4444',yellow:'#facc15',green:'#22c55e'})[n]:'#444';c.beginPath();c.arc(l.x,l.y+dy,5,0,7);c.fill()})}
function drawWorld(c,L,S,objectsOnly,pre){if(!objectsOnly){c.fillStyle='#6fae55';c.fillRect(0,0,W,H);
 L.deco.forEach(d=>{if(d.h){c.fillStyle='#e7e1d3';c.fillRect(d.x-14,d.y-12,28,24);c.fillStyle='#b45309';c.fillRect(d.x-14,d.y-12,28,8)}else{c.fillStyle='#4c8c3a';c.beginPath();c.arc(d.x,d.y,d.r,0,7);c.fill();c.fillStyle='#3b7a2c';c.beginPath();c.arc(d.x-2,d.y-2,d.r*.55,0,7);c.fill()}});
 // тротуари
 c.fillStyle='#c3c9d4';c.fillRect(CX-LW/2-9,0,LW+18,H);if(L.junction)c.fillRect(0,CY-LW/2-9,W,LW+18);
 c.fillStyle='#4b5563';c.fillRect(CX-LW/2,0,LW,H);if(L.junction){c.fillRect(0,CY-LW/2,W,LW)}
 c.strokeStyle=isUS()?'#facc15':'#fff';c.lineWidth=isUS()?3:2;c.setLineDash([14,12]);c.beginPath();c.moveTo(CX,0);c.lineTo(CX,H);if(L.junction){c.moveTo(0,CY);c.lineTo(W,CY)}c.stroke();c.setLineDash([]);
 if(L.junction){c.fillStyle='#4b5563';c.fillRect(CX-LW/2,CY-LW/2,LW,LW);c.fillStyle='#fff';c.fillRect(CX,CY+LW/2+2,LW/2,4);c.fillRect(CX-LW/2,CY-LW/2-6,LW/2,4)}
 if(L.zebra!=null){c.fillStyle='#fff';for(let i=0;i<7;i++)c.fillRect(CX-LW/2+i*10+2,L.zebra-20,6,40)}
 if(L.rail){c.fillStyle='#6b5b4a';c.fillRect(0,L.rail-16,W,32);for(let x=0;x<W;x+=14){c.fillStyle='#3b2f24';c.fillRect(x,L.rail-18,6,36)}c.strokeStyle='#cfcfcf';c.lineWidth=2;[L.rail-7,L.rail+7].forEach(y=>{c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.stroke()});c.fillStyle='#fff';c.fillRect(CX,L.rail+LW/2+2+16,LW/2,4)}
 if(pre)pre(c,L,S)}
 const SP=window.__simP||{town:50,school:30,home:20},mk=k=>k==='speed:50'?'speed:'+SP.town:k==='speed:30'?'speed:'+SP.school:k==='speed:20'?'speed:'+(SP.home||20):k,mir=!!window.__simMir;
 const di=(im,x,y,w)=>{if(!im.complete)return;if(mir){c.save();c.translate(x,y);c.scale(-1,1);c.drawImage(im,-w/2,-w/2,w,w);c.restore()}else c.drawImage(im,x-w/2,y-w/2,w,w)};
 if(L.sign)di(sgnImg(mk(L.sign.k)),L.sign.x,L.sign.y,32);
 (L.signs||[]).filter(s=>!(SP.walk&&s.k==='speed:20')).forEach(s=>di(sgnImg(mk(s.k)),s.x,s.y,28));
 (L.lights||[]).forEach(l=>drawLight(c,l,S.t,S));
 if(L.rail){const closed=L.barrier(S.t);const bx=CX,by=L.rail+30;if(!L.noBarrier){c.save();c.translate(bx+LW/2,by);c.rotate(closed?-Math.PI/2*0.02:-1.2);c.fillStyle='#fff';c.fillRect(-LW,-3,LW,6);c.fillStyle='#e11d2e';for(let i=0;i<4;i++)c.fillRect(-LW+i*18,-3,9,6);c.restore();}c.fillStyle='#333';c.fillRect(bx+LW/2-2,by-4,6,8);
  if(closed){const on=Math.floor(S.t*3)%2===0;[[bx+LW/2+18,by-6],[bx+LW/2+18,by+8]].forEach((p,i)=>{c.fillStyle=(i?on:!on)?'#ef4444':'#5a2020';c.beginPath();c.arc(p[0],p[1],5,0,7);c.fill()})}}
}
// --- гра ---
// roundRect немає на iPhone з iOS < 16 і старих Android-браузерах — без цього гра не малюється
if(typeof CanvasRenderingContext2D!=='undefined'&&!CanvasRenderingContext2D.prototype.roundRect)CanvasRenderingContext2D.prototype.roundRect=function(x,y,w,h,r){r=Math.max(0,Math.min(+r||0,w/2,h/2));this.moveTo(x+r,y);this.arcTo(x+w,y,x+w,y+h,r);this.arcTo(x+w,y+h,x,y+h,r);this.arcTo(x,y+h,x,y,r);this.arcTo(x,y,x+w,y,r);this.closePath()};
window.startSim=function(root,onExit,prof,opt){
 opt=opt||{};
 const P=Object.assign({code:'ua',name:'Україна',law:'ПДР України',walk:false,town:50,school:30,home:20,unit:'км/год',uf:1,left:false,skip:[],refs:null},prof||{});
 const UAP=P.code==='ua',MIR=!!P.left;window.__simMir=MIR;window.__simP=P;
 let lang=opt.lang||'uk';const alt=opt.alt&&window.PRL[opt.alt]?opt.alt:null;if(!window.PRL[lang])lang='uk';
 const D=()=>window.PRL[lang]||window.PRL.uk;
 const U=k=>{const v=k==='crashAnimal'?(X().crashAnimal||''):(D().u[k]!=null?D().u[k]:window.PRL.uk.u[k]);return typeof v==='string'&&P.code==='us'&&lang==='en'?v.replace(/[Gg]ive way/g,m=>m[0]==='G'?'Yield':'yield').replace(/junction/g,'intersection').replace(/indicator/g,'turn signal').replace(/Built-up area/g,'City streets'):v};
 const US=P.code==='us';
 const usWord=v=>!US||lang!=='en'?v:String(v).replace(/Give way/g,'Yield').replace(/give way/g,'yield').replace(/junction/g,'intersection').replace(/indicator/g,'turn signal').replace(/amber/g,'yellow').replace(/Amber/g,'Yellow').replace(/pavement/g,'sidewalk').replace(/kerb/g,'curb').replace(/dipped headlights/g,'low beams').replace(/Dip your high beam/g,'Dim your high beams').replace(/level crossing/g,'railroad crossing').replace(/Level crossing/g,'Railroad crossing').replace(/speed hump/g,'speed bump').replace(/Speed hump/g,'Speed bump').replace(/overtak/g,'pass').replace(/Built-up area/g,'City streets').replace(/Roadworks/g,'Road work').replace(/yard/g,'driveway').replace(/main road/g,'cross street').replace(/minor road/g,'side street');
 const USL={49:{en:['Right turn on red','Turn right at a red light.','Stop completely, yield to traffic and pedestrians, then turn.'],uk:['Праворуч на червоний','Поверніть праворуч на червоне світло.','Повна зупинка, пропустіть усіх, потім повертайте.']},
  50:{en:['All-way stop','Every approach has a STOP sign.','Stop completely; vehicles go in the order they arrived.'],uk:['Стоп з усіх боків','На кожному під’їзді знак STOP.','Повна зупинка; першим їде той, хто першим під’їхав.']},
  3:{en:['Uncontrolled intersection','Drive straight through an intersection with no signs.','Yield to a vehicle on your right.'],uk:null},
  32:{en:['Flashing yellow','The signal flashes yellow.','Slow down, proceed with caution and obey the yield sign.'],uk:null}};
 const LT=(l,i)=>{if(US){const o=USL[l.id],v0=o&&(o[lang]||(l.id>=49?o.en:null));if(v0)return v0[i]}const d=D().l,key=MIR&&[7,9,21,25,26,27,31].includes(l.id)&&d[l.id+'m']?l.id+'m':l.id;let v=(d[key]||window.PRL.uk.l[key])[i];if(P.walk&&l.id===17&&i===2&&X().walk17)v=X().walk17;return usWord(v).replace(/\{town\}/g,P.town).replace(/\{school\}/g,P.school).replace(/\{home\}/g,P.home).replace(/\{u\}/g,unitL())};
 const unitL=()=>P.unit==='mph'?'mph':U('kmh');
 const pk='pdr_sim'+(UAP?'':'_'+P.code);
 const prog=(()=>{try{return JSON.parse(localStorage.getItem(pk)||'{}')}catch{return{}}})();
 const save=()=>{try{localStorage.setItem(pk,JSON.stringify(prog))}catch{}};
 const UAREF={1:'п. 8.7, 8.10',2:'п. 18.1',3:'п. 16.12',4:'знак 2.2, п. 16.11',5:'п. 20.5',6:'п. 12.4, 18.1',7:'п. 9.2, 16.13'};
 const LVREF={1:'light',2:'ped',3:'equal',4:'stop',5:'rail',6:'speed',7:'left',16:'rail',21:'left'};
 const refTxt=l=>UAP?(UAREF[l.id]||''):((P.refs&&P.refs[LVREF[l.id]])||'');
 const mapLim=x=>x===50?P.town:x===30?P.school:x===20?P.home:x;
 const LVS=()=>LV.filter(l=>!P.skip.includes(l.id)&&(l.id<49||P.code==='us')).sort((a,b)=>a.id-b.id);
 const num=l=>LVS().findIndex(x=>x.id===l.id)+1;
 const nextL=id=>{const a=LVS();const i=a.findIndex(x=>x.id===id);return a[i+1]||null};
 const esc=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
 let raf=0,keys={gas:0,brake:0};
 // щільність полотна: малюємо у 2–3 рази більше пікселів, щоб картинка не була розмитою
 const K=Math.max(2,Math.min(3,Math.ceil(window.devicePixelRatio||1)));
 const sharp=()=>{const cv=root.querySelector('#cv');cv.width=W*K;cv.height=H*K;return cv.getContext('2d')};
 // голос інструктора: записані фрази (v-<мова>.mp3 + .json), а чого немає в записі — синтез мови пристрою
 const TTS=window.speechSynthesis&&window.SpeechSynthesisUtterance?window.speechSynthesis:null;
 const ACtx=window.AudioContext||window.webkitAudioContext;
 const BCP={uk:'uk-UA',en:P.code==='ie'?'en-IE':'en-GB',de:'de-DE',fr:'fr-FR',it:'it-IT',es:'es-ES',pt:'pt-PT',nl:'nl-NL',pl:'pl-PL',cs:'cs-CZ',sk:'sk-SK',hu:'hu-HU',ro:'ro-RO',bg:'bg-BG',hr:'hr-HR',sl:'sl-SI',el:'el-GR',sv:'sv-SE',nb:'nb-NO',da:'da-DK',fi:'fi-FI',et:'et-EE',lv:'lv-LV',lt:'lt-LT'};
 let muted=false;try{muted=localStorage.getItem('pdr_voice')==='off'}catch(e){}
 if(TTS&&TTS.getVoices)TTS.getVoices();
 // повертає голос, null (список ще не завантажено) або false (такої мови на пристрої немає)
 const voiceFor=()=>{const all=TTS.getVoices?TTS.getVoices():[];if(!all.length)return null;const want=(BCP[lang]||lang).toLowerCase(),p=want.slice(0,2),ok=all.filter(v=>{const l=v.lang.toLowerCase().replace('_','-');return l.startsWith(p)||p==='nb'&&l.startsWith('no')});
  const good=v=>/enhanced|premium|natural|google|neural/i.test(v.name)?1:0;return ok.sort((a,b)=>(b.lang.toLowerCase().replace('_','-')===want)-(a.lang.toLowerCase().replace('_','-')===want)||good(b)-good(a))[0]||false};
 const clean=t=>{let r=String(t||''),p;do{p=r;r=r.replace(/\([^()]*\)/g,'')}while(r!==p);return r.replace(/\s+/g,' ').replace(/ ([.,!?])/g,'$1').trim()};
 // записи поточної мови; null — ще вантажаться, false — немає
 const packs={};
 const pack=l=>{if(l in packs)return packs[l];if(!ACtx||typeof fetch!=='function')return packs[l]=false;packs[l]=null;
  Promise.all([fetch('v-'+l+'.json').then(r=>{if(!r.ok)throw 0;return r.json()}),fetch('v-'+l+'.mp3').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()})]).then(([map,buf])=>{packs[l]={map,buf};pump()}).catch(()=>{packs[l]=false;pump()});return null};
 let ac=null,src=null,queue=[],busy=0,gen=0;
 // викликати з натискання кнопки: інакше телефон не дозволить звук
 const wake=()=>{if(!ACtx||muted)return;try{ac=ac||new ACtx();if(ac.state==='suspended')ac.resume()}catch(e){ac=null}};
 const hush=()=>{gen++;queue=[];busy=0;if(src){try{src.onended=null;src.stop()}catch(e){}src=null}if(TTS)TTS.cancel()};
 const tts=(text,done)=>{if(!TTS||voiceFor()===false)return done();const v=voiceFor(),u=new window.SpeechSynthesisUtterance(text.replace(/[^\p{L}\p{N}\s.,!?:;'’"«»\/%-]/gu,' '));u.lang=BCP[lang]||lang;if(v)u.voice=v;u.onend=u.onerror=done;TTS.speak(u)};
 function pump(){if(busy||!queue.length)return;const text=queue[0],pk=pack(lang);if(pk===null)return;queue.shift();busy=1;const g=gen,done=()=>{if(g!==gen)return;busy=0;src=null;pump()};
  const seg=pk&&ac&&pk.map[text];if(!seg)return tts(text,done);
  ac.decodeAudioData(pk.buf.slice(seg[0],seg[0]+seg[1]),b=>{if(g!==gen)return;src=ac.createBufferSource();src.buffer=b;src.connect(ac.destination);src.onended=done;src.start()},()=>tts(text,done))}
 const say=(parts,now)=>{if(muted)return;if(now)hush();[].concat(parts).map(clean).filter(Boolean).forEach(t=>queue.push(t));pump()};
 const speedWord=()=>U('speed').split(':')[0].trim()+'.';
 // усе, що інструктор може сказати поточною мовою (з цього списку робляться записи)
 const phrases=()=>{const o=new Set(),was=lang,add=t=>{t=clean(t);if(t)o.add(t)};for(const l of [lang]){LVS().forEach(v=>{add(LT(v,1));add(LT(v,2))});const x=X();['begin','good','examOk','examFail','careful','beltWarn'].forEach(k=>add(x[k]));['passed','failed','accident','crashCar','crashPed','crashTrain','crashAnimal','sigL','sigR','dist'].forEach(k=>add(U(k)));add(speedWord())}return[...o]};
 const canSound=!!(ACtx||TTS);
 // ремінь: язичок на стрічці заходить у замок із червоною кнопкою
 const beltSvg=`<svg viewBox="0 0 240 90" width="240" height="90" aria-hidden="true">
  <g class="tg"><path d="M-40 30H62V60H-40Z" fill="#1f2937"/><path d="M-40 35H62M-40 55H62" stroke="#4b5563" stroke-width="2" stroke-dasharray="6 4"/>
   <rect x="56" y="25" width="34" height="40" rx="7" fill="#cbd5e1" stroke="#64748b" stroke-width="2"/><rect x="63" y="36" width="9" height="18" rx="3" fill="#1f2937"/><rect x="88" y="37" width="30" height="16" rx="3" fill="#e2e8f0" stroke="#64748b" stroke-width="2"/><rect x="99" y="41" width="10" height="8" rx="2" fill="#475569"/></g>
  <rect x="128" y="17" width="86" height="56" rx="14" fill="#111827" stroke="#475569" stroke-width="3"/><rect x="128" y="35" width="12" height="20" fill="#030712"/>
  <rect class="key" x="158" y="28" width="42" height="34" rx="9" fill="#dc2626" stroke="#fecaca" stroke-width="2"/><text x="179" y="49" text-anchor="middle" font-size="10" font-weight="800" fill="#fff" font-family="Arial">PRESS</text>
  <path d="M214 38H250V52H214Z" fill="#1f2937"/>
  <g class="ok"><circle cx="212" cy="18" r="13" fill="#22c55e" stroke="#fff" stroke-width="2"/><path d="M206 18l4 5 8-9" fill="none" stroke="#fff" stroke-width="3"/></g></svg>`;
 const click=(freq,vol)=>{if(!ac||muted)return;try{const t=ac.currentTime,o=ac.createOscillator(),g=ac.createGain();o.type='square';o.frequency.value=freq;g.gain.setValueAtTime(vol||.12,t);g.gain.exponentialRampToValueAtTime(.001,t+.035);o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+.04)}catch(e){}};
 // --- звуки дороги (синтезуються в браузері, файлів не потребують) ---
 let snd=null,nbuf=null,bellPhase=-1,trainOn=0,crashed=0;
 const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
 const noise=()=>{if(!nbuf){nbuf=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);const d=nbuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}const n=ac.createBufferSource();n.buffer=nbuf;n.loop=true;return n};
 const node=(src,type,freq,vol)=>{const g=ac.createGain();g.gain.value=vol;g.connect(ac.destination);let f=null;if(type){f=ac.createBiquadFilter();f.type=type;f.frequency.value=freq;src.connect(f);f.connect(g)}else src.connect(g);src.start();return{src,g,f}};
 const osc=(type,freq)=>{const o=ac.createOscillator();o.type=type;o.frequency.value=freq;return o};
 const to=(p,v,tc)=>p.setTargetAtTime(v,ac.currentTime,tc||.06);
 // одноразовий звук: частота, тривалість, форма, гучність, затримка
 const tone=(freq,dur,type,vol,delay)=>{if(!ac||muted)return;try{const t=ac.currentTime+(delay||0),o=osc(type||'sine',freq),g=ac.createGain();g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol||.1,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+dur+.02)}catch(e){}};
 const burst=(dur,vol,freq)=>{if(!ac||muted)return;try{const t=ac.currentTime,n=noise(),x=node(n,'lowpass',freq,vol);x.g.gain.setValueAtTime(vol,t);x.g.gain.exponentialRampToValueAtTime(.001,t+dur);n.stop(t+dur+.05)}catch(e){}};
 const horn=()=>{tone(415,.55,'square',.07);tone(330,.55,'square',.07)};
 const sndCrash=()=>{burst(.9,.6,900);tone(70,.5,'sine',.5);tone(2100,.12,'square',.06,.03);tone(1500,.18,'square',.05,.1)};
 const sndWin=()=>[523,659,784,1047].forEach((f,i)=>tone(f,.22,'triangle',.14,i*.13));
 const sndLose=()=>[392,330,262].forEach((f,i)=>tone(f,.3,'triangle',.14,i*.18));
 const soundInit=()=>{if(snd||!ac||muted)return snd;try{
  const e1=osc('sawtooth',55),e2=osc('square',28),eng=node(e1,'lowpass',380,0);e2.connect(eng.f);e2.start();
  const road=node(noise(),'lowpass',500,0),squeal=node(noise(),'bandpass',2600,0),rain=node(noise(),'highpass',1800,0),train=node(noise(),'lowpass',260,0),siren=node(osc('triangle',700),null,0,0);
  squeal.f.Q.value=9;snd={e1,e2,eng,road,squeal,rain,train,siren}}catch(e){snd=null}return snd};
 const soundOff=()=>{if(!snd)return;const s=snd;snd=null;try{[s.eng,s.road,s.squeal,s.rain,s.train,s.siren].forEach(x=>{x.g.gain.cancelScheduledValues(0);x.g.disconnect();x.src.stop()});s.e2.stop()}catch(e){}};
 // викликається кожен крок гри
 const soundTick=()=>{const s=soundInit();if(!s||!S)return;try{
  // двигун: оберти ростуть зі швидкістю й падають на «перемиканні передач»
  const v=S.v||0,gear=v<26?0:v<52?1:v<78?2:3,rpm=v<2?0:clamp((v-gear*26)/26,0,1),hz=48+(v<2?0:gear*13+rpm*62+8);
  to(s.e1.frequency,hz);to(s.e2.frequency,hz/2);to(s.eng.f.frequency,300+v*7);to(s.eng.g.gain,.035+(keys.gas?.035:0)+v*.0003);
  to(s.road.g.gain,v*.00075);to(s.road.f.frequency,300+v*9);
  to(s.squeal.g.gain,keys.brake&&v>48&&(!L.cond||L.cond==='day'||L.cond==='dusk'||L.cond==='night')?.07:0,.03);
  to(s.rain.g.gain,L.cond==='rain'?.045:0,.3);
  const me=S.me||{x:215,y:590};
  // переїзд: дзвін у такт блиманню
  if(L.rail&&L.barrier(S.t)){const p=Math.floor(S.t*3)%2;if(p!==bellPhase){bellPhase=p;const k=clamp(1-Math.abs(me.y-L.rail)/520,.3,1);tone(p?988:784,.28,'triangle',.2*k);tone(p?2490:1980,.12,'sine',.05*k)}}else bellPhase=-1;
  if(S.train){const k=clamp(1-Math.abs(me.y-L.rail)/450,.15,1);to(s.train.g.gain,.35*k,.1);if(!trainOn){trainOn=1;[311,370,466].forEach(f=>tone(f,1.3,'sawtooth',.05*k))}}else{trainOn=0;to(s.train.g.gain,0,.2)}
  // сирена спецтранспорту
  const amb=(S.npcs||[]).find(n=>n.kind==='amb');
  if(amb){s.siren.src.frequency.setTargetAtTime(Math.floor(S.t*2.2)%2?960:690,ac.currentTime,.03);to(s.siren.g.gain,.11*clamp(1-Math.hypot(amb.x-me.x,amb.y-me.y)/520,.12,1))}else to(s.siren.g.gain,0,.1);
 }catch(e){}};
 let tickPhase=-1;
 const ticker=()=>{if(!S||!S.sig&&!S.haz){tickPhase=-1;return}const p=Math.floor(S.t*3)%2;if(p!==tickPhase){tickPhase=p;click(p?1100:1500)}};
 const sndSvg=()=>`<svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 7h3l4-4v12l-4-4H2z"/>${muted?'<path d="M12 7l4 4M16 7l-4 4"/>':'<path d="M12 6c1.5 1.5 1.5 4.500 0 6M14 3.500c3 3 3 8 0 11"/>'}</svg>`;
 const sndBtn=()=>canSound?`<button class="btn ghost sm" id="snd" aria-label="sound">${sndSvg()}</button>`:'';
 const bindSnd=()=>{const b=root.querySelector('#snd');if(b&&canSound)b.onclick=()=>{muted=!muted;if(muted){soundOff();hush()}else wake();try{localStorage.setItem('pdr_voice',muted?'off':'on')}catch(e){}b.innerHTML=sndSvg();b.blur&&b.blur()}};
 const unver=l=>!UAP&&(l.id===17&&!P.okHome||l.id===15&&!P.okBus)?`<p class="fshint">⚠️ ${esc(X().unver||'')}</p>`:'';
 const noVoice=()=>!muted&&pack(lang)===false&&(!TTS||voiceFor()===false)?`<p class="mut" style="font-size:12px">🔇 ${esc(X().noVoice||'')}</p>`:'';
 const stop=()=>{soundOff();hush();cancelAnimationFrame(raf);window.removeEventListener('keydown',kd);window.removeEventListener('keyup',ku)};
 const kd=e=>{const k=e.key;if(k==='ArrowUp'||k==='w')keys.gas=1;if(k==='ArrowDown'||k==='s'||k===' ')keys.brake=1;if((k==='ArrowLeft'||k==='q')&&!e.repeat){S&&(S.sig=S.sig==='L'?null:'L');upd()}if(!e.repeat){const m={l:'beam',f:'fogL',h:'haz',v:'wip'}[k];if(m)flip(m)}if((k==='ArrowRight'||k==='e')&&!e.repeat){S&&(S.sig=S.sig==='R'?null:'R');upd()}if(['ArrowUp','ArrowDown',' '].includes(k))e.preventDefault()};
 const ku=e=>{const k=e.key;if(k==='ArrowUp'||k==='w')keys.gas=0;if(k==='ArrowDown'||k==='s'||k===' ')keys.brake=0};
 let S=null,L=null,ctx=null,R=null;const SEG=580;
 const X=()=>(window.PRX&&(PRX[lang]||PRX.uk))||{};
 const langBtn=()=>alt?`<button class="btn ghost sm" id="lgp">${lang==='uk'?esc(opt.altLabel||alt.toUpperCase()):'UA'}</button>`:'<span></span>';
 const bindLang=redo=>{const b=root.querySelector('#lgp');if(b&&alt)b.onclick=()=>{lang=lang==='uk'?alt:'uk';opt.onLang&&opt.onLang(lang);redo()}};
 const pkey=(id,v)=>v?id+'.'+v:''+id;
 const CATS=[['cat1',[1,3,4,49,50,7,8,9,10,20,21,23,25,31,32]],['cat2',[2,6,14,17,19,28,30,43,44,45,46]],['cat3',[12,13,15,18,24,26,27,29,33,47,48]],['cat4',[5,16,34,11,42]],['cat5',[22,35,36,37,38,39,40,41]]];
 const COMBOS=[[1,12],[2,19],[3,27],[4,34],[5,41],[6,48],[7,8],[8,14],[9,21],[10,29],[11,36],[12,43],[13,2],[14,9],[15,16],[16,23],[17,31],[18,38],[19,45],[20,4],[21,11],[22,18],[23,25],[24,33],[25,40],[27,47],[28,6],[29,13],[30,20],[31,28],[32,35],[33,42],[34,1],[35,8],[36,15],[37,22],[38,30],[39,37],[40,44],[41,3],[42,10],[43,17],[44,24],[45,32],[46,39],[47,46],[48,5],[1,25],[2,33],[3,40],[4,47],[5,6]];
 const combos=()=>COMBOS.map((l,i)=>({i,l})).filter(c=>!c.l.some(id=>P.skip.includes(id)));
 function randomEx(){const open=LVS().filter(l=>!(opt.locked&&opt.locked(l.id))),all=open.filter(l=>!prog[l.id]),a=all.length?all:open;level(a[Math.floor(Math.random()*a.length)].id,0,true)}
 function menu(){stop();S=null;R=null;const done=LVS().filter(l=>prog[l.id]).length+combos().filter(c=>prog['c'+c.i]).length,total=LVS().length+combos().length,x=X();
  root.innerHTML=`<div class="wrap2"><div class="row" style="margin:14px 0 8px"><button class="btn ghost sm" id="bk">← ${esc(U('menu'))}</button><b>🎮 ${esc(U('practice'))} ${esc(P.flag||'')}</b>${langBtn()}</div>
  <p class="mut" style="font-size:13px">${esc(U('rules'))}: <b>${esc(P.law)}</b>. ${esc(U('town'))}: ${P.town} ${esc(unitL())}.${MIR?' ⚠️ <b>'+esc(U('lefthand'))+'</b>':''}</p>
  <p class="mut" style="font-size:14px">${esc(U('intro'))}</p><p style="font-weight:700">✅ ${done}/${total}</p>
  <button class="btn" id="rnd">🎲 ${esc(x.randomSit||'')}</button><p></p>
  ${CATS.map(([key,ids])=>`<h2 style="font-size:17px">${esc(x[key]||'')} <small>${ids.filter(i=>prog[i]).length}/${ids.filter(i=>!P.skip.includes(i)).length}</small></h2><div class="grid">${LVS().filter(l=>ids.includes(l.id)).map(l=>{const ix=num(l)-1;return`<button class="topic" data-l="${l.id}"><span class="ti" style="background:#2563eb22">${ix+1}</span><div class="nm"><b>${esc(LT(l,0))}</b><small>${esc(LT(l,1))}</small></div><span>${opt.locked&&opt.locked(l.id)?'🔒':prog[l.id]?'✅':'›'}</span></button>`}).join('')}</div>`).join('')}
  <h2 style="font-size:17px">${esc(x.combo||'')} <small>${combos().filter(c=>prog['c'+c.i]).length}/${combos().length}</small></h2><div class="grid">${combos().map((c,n)=>`<button class="topic" data-c="${c.i}"><span class="ti" style="background:#ea580c22">${LVS().length+n+1}</span><div class="nm"><b>${esc(LT(LV.find(l=>l.id===c.l[0]),0))} + ${esc(LT(LV.find(l=>l.id===c.l[1]),0))}</b></div><span>${opt.locked&&opt.locked('combo')?'🔒':prog['c'+c.i]?'✅':'›'}</span></button>`).join('')}</div></div>`;
  root.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>drive(0,+b.dataset.c));
  root.querySelector('#bk').onclick=()=>{stop();onExit()};root.querySelector('#rnd').onclick=randomEx;root.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>level(+b.dataset.l));bindLang(menu)}
 let rndMode=false;
 function level(id,v=0,rm=false){if(opt.locked&&opt.locked(id)){opt.paywall();return}stop();rndMode=rm;const base=LV.find(x=>x.id===id);if(!base.deco)base.deco=decos(base);L=variant(base,v);
  root.innerHTML=`<div class="wrap2 drv"><div class="row" style="margin:14px 0 8px"><button class="btn ghost sm" id="bk">← ${esc(U('levels'))}</button><b>${num(L)}. ${esc(LT(L,0))}</b><span class="row" style="gap:6px">${sndBtn()}${langBtn()}</span></div>
  <div class="simbox" style="position:relative;max-width:400px;margin:0 auto"><canvas id="cv" width="${W}" height="${H}" style="width:100%;height:auto;border-radius:18px;display:block;touch-action:none;background:#6fae55"></canvas><div id="ov" class="simov"></div></div>
  <div class="ctl"><button class="cb brake" id="bb">${esc(U('brake'))}</button><button class="cb sig" id="bl">◀ ${esc(U('left'))}</button><button class="cb sig" id="br">${esc(U('right'))} ▶</button><button class="cb gas" id="bg">${esc(U('gas'))}</button></div>
  ${sw2()}
  <p class="mut center" style="font-size:12px;margin-top:8px">${esc(U('keys'))}</p></div>`;
  ctx=sharp();bindSnd();bindSw();
  root.querySelector('#bk').onclick=menu;bindLang(()=>level(id,v,rm));
  const hold=(id,k)=>{const b=root.querySelector(id);const on=e=>{e.preventDefault();keys[k]=1;b.classList.add('on')},off=()=>{keys[k]=0;b.classList.remove('on')};b.addEventListener('pointerdown',on);['pointerup','pointerleave','pointercancel'].forEach(ev=>b.addEventListener(ev,off))};
  hold('#bg','gas');hold('#bb','brake');
  root.querySelector('#bl').onclick=()=>{if(S)S.sig=S.sig==='L'?null:'L';upd()};root.querySelector('#br').onclick=()=>{if(S)S.sig=S.sig==='R'?null:'R';upd()};
  keys.gas=0;keys.brake=0;window.addEventListener('keydown',kd);window.addEventListener('keyup',ku);intro()}
 const flip=k=>{if(!S)return;if(k==='beam')S.beam=((S.beam||0)+1)%3;else S[k]=S[k]?0:1;wake();click(k==='haz'?1300:700,.1);upd();if(S.done!==true)draw()};
 const ICON={beam:'<path d="M10 5C5 5 2 8 2 11s3 6 8 6z"/><path d="M13 7h7M13 11h7M13 15h7"/>',fogL:'<path d="M10 5C5 5 2 8 2 11s3 6 8 6z"/><path d="M13 7l7 2M13 11l7 2M13 15l7 2M17 4c-2 3 2 5 0 8s2 4 0 7"/>',haz:'<path d="M11 3L2 19h18z"/><path d="M11 8L7 16h8z"/>',wip:'<path d="M2 17c3-9 15-9 18 0"/><path d="M11 18L5 7"/>'};
 const sw2=()=>`<div class="ctl2">${['beam','fogL','haz','wip'].map(k=>`<button class="cb sw" id="sw_${k}"><svg viewBox="0 0 22 22" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8">${ICON[k]}</svg><small>${esc(X()[k]||k)}</small></button>`).join('')}</div>`;
 const bindSw=()=>['beam','fogL','haz','wip'].forEach(k=>{const b=root.querySelector('#sw_'+k);if(b)b.onclick=()=>{flip(k);b.blur&&b.blur()}});
 const upd=()=>{if(!S)return;['beam','fogL','haz','wip'].forEach(k=>{const b=root.querySelector('#sw_'+k);if(b){b.classList.toggle('on',!!S[k]);if(k==='beam')b.classList.toggle('hi',S.beam===2)}});const l=root.querySelector('#bl'),r=root.querySelector('#br');if(l)l.classList.toggle('on',S.sig==='L');if(r)r.classList.toggle('on',S.sig==='R')};
 function reset(){S={beam:0,fogL:0,haz:0,wip:0,t:0,s:0,prevS:0,v:0,sig:null,viol:[],crash:null,done:false,peds:[],npcs:[],trig:{},sigWarn:0,speedT:0};if(L.lead)S.lead={x:215,y:L.lead.y,a:-Math.PI/2,col:'#f5b800',wait:L.lead.wait,stopped:0};if(L.bus)S.bus={x:L.bus.x,y:L.bus.y,moving:false,go:null};}
 function intro(){reset();draw();const ov=root.querySelector('#ov');ov.style.display='flex';const r=refTxt(L);
  const ci=CONDS.indexOf(L.cond);
  ov.innerHTML=`<div class="simcard"><h3>${num(L)}. ${esc(LT(L,0))}</h3><p>${esc(LT(L,1))}</p><p class="mut" style="font-size:13px">💡 ${esc(LT(L,2))}${r?'<br>'+esc(U('article'))+' ('+esc(P.law)+'): '+esc(r):''}</p>${unver(L)}${noVoice()}<button class="btn" id="go">${esc(U('go'))}</button></div>`;
  ov.querySelector('#go').onclick=()=>{ov.style.display='none';wake();say([LT(L,1),BRAKE[L.cond]?X().careful:''],true);start()}}
 function start(){reset();upd();let last=performance.now();const loop=now=>{const dt=Math.min(.05,(now-last)/1000);last=now;step(dt);draw();if(!S.done)raf=requestAnimationFrame(loop);else (R?finishExam():finish())};raf=requestAnimationFrame(loop)}
 const add=(key,grave,extra)=>{const k=/^sp/.test(key)?key:key;if(S.viol.some(v=>v.key===k))return;let text;
  if(key==='belt')text=X().beltWarn;else if(key==='rule'){text=LT(L,2);const r=refTxt(L);if(r)text+=' ('+r+')'}else if(key==='sig')text=U(extra==='L'?'sigL':'sigR');else if(key==='dist')text=U('dist');else text=U('speed').replace('{v}',extra).replace('{l}',S.lim).replace(/\{u\}/g,unitL());
  S.viol.push({key:k,text,grave});if(R)R.viol.push({text,grave,seg:R.i+1,title:LT(L,0)});toast((grave?'⛔ ':'⚠️ ')+text);tone(880,.12,'square',.07);tone(660,.2,'square',.07,.14);if(key==='rule'&&(S.npcs||[]).length)horn();say(/^sp/.test(key)?speedWord():text,true)};
 let toastT=0,toastMsg='';const toast=m=>{toastMsg=m;toastT=3.5};
 function acts(L,S,dt){
  // актори
  S.npcs=(L.npcs||[]).map(([pts,t0,v,col,kind],i)=>{L._p=L._p||{};const p=L._p['n'+i]||(L._p['n'+i]=new Path(pts));const s=(S.t-t0)*v;if(s<0||s>p.len)return null;const a=p.at(s);return{x:a.x,y:a.y,a:a.a,col,kind}}).filter(Boolean);
  (L.stat||[]).forEach(o=>{const mv=Math.max(0,S.t-o.go)*o.v,a=o.a!=null?o.a:-Math.PI/2,y=o.y-(o.a!=null?0:mv);if(y>-40)S.npcs.push({x:o.x,y,a,col:o.col,kind:o.kind||(o.hazard&&S.t<o.go?'haz':''),haz:o.haz})});
  if(S.lead){const c=S.lead;if(!c.stopped&&c.y<=L.lead.stop)c.stopped=1;if(c.stopped===1){c.wait-=dt;c.brake=1;if(c.wait<=0){c.stopped=2;c.brake=0}}else if(L.lead.off&&c.y<=L.lead.off){c.x+=L.lead.v*1.6*dt;c.a=0}else c.y-=L.lead.v*dt*(c.stopped===2?1.4:1);if(c.y>-40&&c.x<440)S.npcs.push({x:c.x,y:c.y,a:c.a,col:c.col,br:c.brake,kind:L.lead.bike?'bike':L.lead.horse?'horse':''})}
  if(S.bus){const b=S.bus;if(b.go==null&&S.s>=L.bus.trig)b.go=S.t+1.2;if(b.go!=null&&S.t>=b.go){b.moving=true;if(b.x>215)b.x=Math.max(215,b.x-14*dt);b.y-=L.bus.v*dt*(b.x>220?.45:1.2)}if(b.y>-60)S.npcs.push({x:b.x,y:b.y,a:-Math.PI/2,col:'#facc15',kind:'bus',sigL:b.go!=null})}
  S.peds=(L.peds||[]).map((pd,i)=>{const o=Array.isArray(pd)?{pts:pd[0],t0:pd[1],v:pd[2]}:pd;L._pp=L._pp||{};const p=L._pp['p'+i]||(L._pp['p'+i]=new Path(o.pts));let t0=o.t0;if(o.trig!=null){if(S.trig[i]==null&&S.s>=o.trig)S.trig[i]=S.t;t0=S.trig[i]==null?1e9:S.trig[i]}const s=(S.t-t0)*o.v;if(s<0||s>p.len||o.v<.01)return null;const a=p.at(s);return{x:a.x,y:a.y,a:a.a,bike:o.bike,ball:o.ball,worker:o.worker,animal:o.animal,cane:o.cane}}).filter(Boolean);
  if(L.train){const s=(S.t-L.train.t0)*L.train.v-260;S.train=s>-300&&s<W+40?{x:s}:null}
 }
 function step(dt){soundTick();if(R&&!R.belt){if(keys.gas&&!R.beltWarn){R.beltWarn=1;add('belt',false)}return}
  ticker();S.t+=dt;S.prevS=S.s;if(R&&R.prev){R.prev.S.t+=dt;acts(R.prev.L,R.prev.S,dt)}
  let lim=L.limit;if(L.limits)for(const [s0,l] of L.limits)if(S.s>=s0)lim=l;S.lim=mapLim(lim);
  if(keys.gas)S.v+=70*dt;else S.v-=22*dt;if(keys.brake)S.v-=(BRAKE[L.cond]||170)*dt;S.v=Math.max(0,Math.min(105,S.v));S.brake=!!keys.brake&&S.v>1;
  S.s+=S.v*dt;S.kmh=S.v*.75;S.disp=S.kmh*P.uf;
  acts(L,S,dt);
  // зіткнення
  const me=L.player.at(S.s);S.me=me;const hit=(x,y,r)=>Math.hypot(me.x-x,me.y-y)<r;
  for(const n of S.npcs)if(n.kind==='bus'||n.kind==='tram'?(Math.abs(me.x-n.x)<17&&Math.abs(me.y-n.y)<38):hit(n.x,n.y,21))S.crash='crashCar';
  for(const p of S.peds)if(!p.ball&&hit(p.x,p.y,15))S.crash=p.animal?'crashAnimal':'crashPed';
  if(S.train&&Math.abs(me.y-L.rail)<22&&me.x>S.train.x-5&&me.x<S.train.x+260)S.crash='crashTrain';
  // правила
  if(L.check){const sh=L.id===22&&L.d||0;S.t-=sh;L.check(S,add);S.t+=sh}
  const over=S.disp-S.lim;if(over>4*P.uf)S.speedT+=dt;else S.speedT=Math.max(0,S.speedT-dt);if(S.speedT>1.6){add('sp'+S.lim,false,Math.round(S.disp));S.speedT=0}
  if(R){const bad=S.crash||R.viol.some(v=>v.grave);if(bad){S.done=true;return}if(S.s>=L.end){if(R.i+1>=R.list.length){S.done=true;return}nextSeg()}return}
  if(S.crash||S.s>=L.end)S.done=true}
 function nextSeg(){const v=S.v,over=S.s-L.end,e=L.player.at(L.end),noViol=!S.viol.length,sig=L.round?null:S.sig,h=R.h!=null?R.h:e.a;
  R.prev={L,S,e};R.i++;L=LV.find(x=>x.id===R.list[R.i]);if(!L.deco)L.deco=decos(L);const sw=[S.beam,S.fogL,S.haz,S.wip];reset();[S.beam,S.fogL,S.haz,S.wip]=sw;S.v=v;S.s=Math.max(0,over);S.sig=sig;S.me=L.player.at(S.s);R.h=h-(e.a+Math.PI/2);R.fogT=0;upd();say([noViol&&R.i%3===0?X().good:'',LT(L,1)])}
 // --- іспит: суцільна дорога з поворотом камери ---
 // сусідні ділянки в координатах поточної: наступна починається там, де закінчується ця
 const fwd=e=>({m:c=>{c.translate(e.x,e.y);c.rotate(e.a+Math.PI/2);c.translate(-215,-590)},inv:(x,y)=>{const a=-(e.a+Math.PI/2),dx=x-e.x,dy=y-e.y;return[215+dx*Math.cos(a)-dy*Math.sin(a),590+dx*Math.sin(a)+dy*Math.cos(a)]},to:(x,y)=>{const a=e.a+Math.PI/2,dx=x-215,dy=y-590;return[e.x+dx*Math.cos(a)-dy*Math.sin(a),e.y+dx*Math.sin(a)+dy*Math.cos(a)]}});
 const back=e=>{const f=fwd(e);return{m:c=>{c.translate(215,590);c.rotate(-(e.a+Math.PI/2));c.translate(-e.x,-e.y)},inv:f.to,to:f.inv}};
 const own={m:()=>{},inv:(x,y)=>[x,y],to:(x,y)=>[x,y]};
 function eDecos(N){if(N.eDeco)return N.eDeco;const d=[];let n=0;while(d.length<90&&n++<1500){const x=rnd()*1000-300,y=rnd()*580+5;if(Math.abs(x-CX)<66)continue;if((N.junction||N.rail)&&Math.abs(y-CY)<66)continue;d.push({x,y,r:9+rnd()*9,h:rnd()<.35})}return N.eDeco=d}
 const onRoad=(N,x,y)=>y>-20&&y<620&&Math.abs(x-CX)<56||(N.junction||N.rail)&&Math.abs(y-CY)<56&&x>-600&&x<1000;
 // шар дороги: 0 — тротуари, 1 — асфальт, 2 — розмітка
 function roadLayer(c,N,layer,y0,y1){const x0=-600,x1=1000;
  if(layer===0){c.fillStyle='#c3c9d4';c.fillRect(CX-LW/2-9,y0,LW+18,y1-y0);if(N.junction)c.fillRect(x0,CY-LW/2-9,x1-x0,LW+18)}
  else if(layer===1){c.fillStyle='#4b5563';c.fillRect(CX-LW/2,y0-1,LW,y1-y0+2);if(N.junction)c.fillRect(x0,CY-LW/2,x1-x0,LW)}
  else{c.strokeStyle=isUS()?'#facc15':'#fff';c.lineWidth=isUS()?3:2;c.setLineDash([14,12]);c.beginPath();c.moveTo(CX,y0);c.lineTo(CX,y1);if(N.junction){c.moveTo(x0,CY);c.lineTo(x1,CY)}c.stroke();c.setLineDash([]);
   if(N.junction){c.fillStyle='#4b5563';c.fillRect(CX-LW/2,CY-LW/2,LW,LW);c.fillStyle='#fff';c.fillRect(CX,CY+LW/2+2,LW/2,4);c.fillRect(CX-LW/2,CY-LW/2-6,LW/2,4)}
   if(N.zebra!=null){c.fillStyle='#fff';for(let i=0;i<7;i++)c.fillRect(CX-LW/2+i*10+2,N.zebra-20,6,40)}
   if(N.rail){c.fillStyle='#6b5b4a';c.fillRect(x0,N.rail-16,x1-x0,32);for(let x=x0;x<x1;x+=14){c.fillStyle='#3b2f24';c.fillRect(x,N.rail-18,6,36)}c.strokeStyle='#cfcfcf';c.lineWidth=2;[N.rail-7,N.rail+7].forEach(y=>{c.beginPath();c.moveTo(x0,y);c.lineTo(x1,y);c.stroke()});c.fillStyle='#fff';c.fillRect(CX,N.rail+LW/2+2+16,LW/2,4)}}}
 function segMoving(c,N,St,preview){
  if(N.train&&St.train){c.fillStyle='#374151';c.fillRect(St.train.x,N.rail-15,260,30);c.fillStyle='#9ca3af';for(let i=0;i<9;i++)c.fillRect(St.train.x+8+i*28,N.rail-9,18,18);c.fillStyle='#fde047';c.fillRect(St.train.x+256,N.rail-10,4,6);c.fillRect(St.train.x+256,N.rail+4,4,6)}
  if(preview||!St.npcs.length&&St.t===0){(N.stat||[]).forEach(o=>actor(c,{x:o.x,y:o.y,a:o.a!=null?o.a:-Math.PI/2,col:o.col}));if(N.lead)actor(c,{x:215,y:N.lead.y,a:-Math.PI/2,col:'#f5b800'});if(N.bus)actor(c,{x:N.bus.x,y:N.bus.y,col:'#facc15',kind:'bus'})}
  if(!preview){(St.npcs||[]).forEach(n=>actor(c,n));(St.peds||[]).forEach(p=>person(c,p))}}
 function drawExam(c){const me=S.me||L.player.at(S.s),dum={t:0,s:0,npcs:[],peds:[]};
  let d=me.a-(R.h!=null?R.h:me.a);d=Math.atan2(Math.sin(d),Math.cos(d));R.h=(R.h!=null?R.h:me.a)+d*.14;
  const segs=[];if(R.prev)segs.push({N:R.prev.L,T:back(R.prev.e),St:R.prev.S});
  const nid=R.list[R.i+1];if(nid){const N=LV.find(x=>x.id===nid);segs.push({N,T:fwd(L.player.at(L.end)),St:dum,preview:1})}
  segs.push({N:L,T:own,St:S,cur:1});
  c.fillStyle='#6fae55';c.fillRect(0,0,W,H);
  c.save();c.translate(215,450);c.rotate(-Math.PI/2-R.h);c.translate(-me.x,-me.y);
  const each=f=>segs.forEach(g=>{c.save();g.T.m(c);f(g);c.restore()});
  // дорога продовжується позаду на старті й прямо за перехрестям, де маршрут повертає
  const ys=g=>[g.N.round?-600:0,g.cur&&R.i===0?1200:600];
  for(let layer=0;layer<3;layer++)each(g=>{const [a,b]=ys(g);roadLayer(c,g.N,layer,a,b)});
  each(g=>eDecos(g.N).forEach(o=>{const w=g.T.to(o.x,o.y);if(segs.some(h=>{if(h===g)return false;const p=h.T.inv(w[0],w[1]);return onRoad(h.N,p[0],p[1])}))return;
   if(o.h){c.fillStyle='#e7e1d3';c.fillRect(o.x-14,o.y-12,28,24);c.fillStyle='#b45309';c.fillRect(o.x-14,o.y-12,28,8)}else{c.fillStyle='#4c8c3a';c.beginPath();c.arc(o.x,o.y,o.r,0,7);c.fill();c.fillStyle='#3b7a2c';c.beginPath();c.arc(o.x-2,o.y-2,o.r*.55,0,7);c.fill()}}));
  each(g=>{props(c,g.N,g.St);drawWorld(c,g.N,g.St,true);extras(c,g.N)});
  each(g=>segMoving(c,g.N,g.St,g.preview));
  drawCar(c,me.x,me.y,me.a,'#e11d2e',{brake:S.brake,sig:MIR?(S.sig==='L'?'R':S.sig==='R'?'L':null):S.sig,t:S.t,beam:S.beam,fog:S.fogL,haz:S.haz});
  c.restore();
  // темрява, дощ, сніг і тунель накочуються поступово
  R.wx=Math.max(0,Math.min(1,(R.wx||0)+(L.cond||L.tunnel?.03:-1)));if(R.wx>0){c.globalAlpha=R.wx;weather(c,L,S,{x:215,y:450},0);c.globalAlpha=1}
  // туман з'являється й зникає поступово
  R.fog=Math.max(0,Math.min(1,(R.fog||0)+(L.fog?.02:-.02)));if(R.fog>0){c.globalAlpha=R.fog;const g=c.createRadialGradient(215,410,50,215,410,230);g.addColorStop(0,'rgba(215,222,230,0)');g.addColorStop(1,'rgba(215,222,230,.94)');c.fillStyle=g;c.fillRect(0,0,W,H);c.globalAlpha=1}}
 // елементи нових ситуацій
 function props(c,L,S){const t=S&&S.t||0;
  if(L.walk){c.fillStyle='#6b7280';c.fillRect(CX-LW/2,L.walk+22,LW,H-L.walk-22);c.fillStyle='#d6d3d1';c.fillRect(0,L.walk-22,W,44);c.strokeStyle='#a8a29e';c.lineWidth=1;for(let x=0;x<W;x+=20){c.beginPath();c.moveTo(x,L.walk-22);c.lineTo(x,L.walk+22);c.stroke()}c.fillStyle='#78716c';c.fillRect(20,L.walk+45,130,90);c.fillRect(255,L.walk+45,120,90)}
  if(L.puddle){c.fillStyle='rgba(96,165,250,.85)';c.beginPath();c.ellipse(226,L.puddle,15,30,0,0,7);c.fill();c.fillStyle='rgba(255,255,255,.5)';c.beginPath();c.ellipse(222,L.puddle-8,4,9,0,0,7);c.fill();drawPed(c,250,L.puddle-12,0);drawPed(c,253,L.puddle+12,0)}
  if(L.circle){c.fillStyle='#c3c9d4';c.beginPath();c.arc(CX,CY,92,0,7);c.fill();c.fillStyle='#4b5563';c.beginPath();c.arc(CX,CY,83,0,7);c.fill();c.fillStyle='#c3c9d4';c.beginPath();c.arc(CX,CY,38,0,7);c.fill();c.fillStyle='#5b9a45';c.beginPath();c.arc(CX,CY,32,0,7);c.fill();
   c.strokeStyle='#fff';c.lineWidth=2;c.setLineDash([8,8]);c.beginPath();c.arc(CX,CY,80,Math.PI*.35,Math.PI*.65);c.stroke();c.setLineDash([])}
  if(L.block){const[x,y1,y2]=L.block;c.fillStyle='#6b5b4a';c.fillRect(202,y2,32,y1-y2);for(let y=y2;y<y1;y+=14){c.fillStyle='#fff';c.fillRect(202,y,32,7);c.fillStyle='#f97316';c.fillRect(202,y+7,32,7)}c.fillStyle='#fde047';[y1+4,y2-8].forEach(y=>{c.beginPath();c.arc(218,y,4,0,7);c.fill()})}
  if(L.bay){const[a,b]=L.bay,y1=590-b,y2=590-a;c.fillStyle='#4b5563';c.fillRect(CX+LW/2,y1,26,y2-y1);c.strokeStyle='#fde047';c.lineWidth=3;c.setLineDash([9,6]);c.strokeRect(CX+4,y1,LW/2+24,y2-y1);c.setLineDash([]);if(!L.noP){c.fillStyle='#2563eb';c.fillRect(CX+LW/2+30,y1+4,18,18);c.fillStyle='#fff';c.font='800 13px Arial';c.save();if(window.__simMir){c.translate(CX+LW/2+39,0);c.scale(-1,1);c.translate(-(CX+LW/2+39),0)}c.fillText('P',CX+LW/2+35,y1+18);c.restore()}}
  if(L.bikeLane){c.fillStyle='#b4493c';c.fillRect(CX+LW/2,0,16,CY-LW/2);c.fillRect(CX+LW/2,CY+LW/2,16,H-CY)}
  if(L.hump){c.fillStyle='#1f2937';c.fillRect(CX-LW/2,L.hump-9,LW,18);c.fillStyle='#facc15';for(let i=0;i<7;i++){c.beginPath();c.moveTo(CX-LW/2+i*10,L.hump+9);c.lineTo(CX-LW/2+i*10+5,L.hump-9);c.lineTo(CX-LW/2+i*10+10,L.hump-9);c.lineTo(CX-LW/2+i*10+5,L.hump+9);c.fill()}}
  if(L.officer){const go=L.officer(t)==='go';c.save();c.translate(CX,CY);c.scale(1.5,1.5);c.fillStyle='rgba(255,255,255,.9)';c.beginPath();c.arc(0,0,20,0,7);c.fill();if(go)c.rotate(Math.PI/2);
   c.strokeStyle='#1e3a8a';c.lineWidth=6;c.lineCap='round';c.beginPath();c.moveTo(-24,0);c.lineTo(24,0);c.stroke();c.strokeStyle='#fff';c.lineWidth=6;c.beginPath();c.moveTo(-24,0);c.lineTo(-19,0);c.moveTo(19,0);c.lineTo(24,0);c.stroke();
   c.fillStyle='#bef264';c.beginPath();c.ellipse(0,0,11,8,0,0,7);c.fill();c.fillStyle='#1e3a8a';c.beginPath();c.arc(0,0,6,0,7);c.fill();c.fillStyle='#fcd9b6';c.beginPath();c.arc(0,6,3,0,7);c.fill();c.lineCap='butt';c.restore()}
 }
 function extras(c,L){
  if(L.cyc){c.fillStyle='#b91c1c';c.fillRect(CX-LW/2,L.cyc-14,LW,28);c.fillStyle='#fff';for(let i=0;i<7;i++){c.fillRect(CX-LW/2+i*10+2,L.cyc-18,6,5);c.fillRect(CX-LW/2+i*10+2,L.cyc+13,6,5)}}
  if(L.zebraV){c.fillStyle='#fff';for(let i=0;i<7;i++)c.fillRect(L.zebraV-14,CY-LW/2+i*10+2,28,6)}
  if(L.busStop){c.fillStyle='#4b5563';c.fillRect(CX+LW/2,L.busStop-55,22,110);c.fillStyle='#facc15';c.fillRect(CX+LW/2+22,L.busStop-40,5,80)}
  (L.cones||[]).forEach(([x,y])=>{c.fillStyle='#f97316';c.beginPath();c.arc(x,y,4,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(x,y,1.6,0,7);c.fill()})}
 function actor(c,n){if(n.kind==='horse'){c.save();c.translate(n.x,n.y);c.rotate(n.a+Math.PI/2);c.fillStyle='rgba(0,0,0,.25)';c.beginPath();c.ellipse(2,3,9,17,0,0,7);c.fill();c.fillStyle='#7c4a21';c.beginPath();c.ellipse(0,0,8,15,0,0,7);c.fill();c.beginPath();c.ellipse(0,-18,4,7,0,0,7);c.fill();c.strokeStyle='#3b2410';c.lineWidth=2;c.beginPath();c.moveTo(0,14);c.lineTo(Math.sin(S.t*6)*3,23);c.stroke();drawPed(c,0,2,0);c.fillStyle='#fde047';c.fillRect(-4,0,8,3);c.restore();return}
  if(n.kind==='tram'){c.save();c.translate(n.x,n.y);c.fillStyle='#374151';c.fillRect(-9,-110,2,220);c.fillRect(7,-110,2,220);c.fillStyle='rgba(0,0,0,.25)';c.fillRect(-10,-62,24,128);c.fillStyle=n.col;c.beginPath();c.roundRect(-12,-66,24,128,7);c.fill();c.fillStyle='#fef3c7';for(let i=0;i<7;i++)c.fillRect(-9,-58+i*17,18,11);c.fillStyle='#111';c.fillRect(10,-30,3,18);c.fillRect(10,20,3,18);c.restore();return}if(n.kind==='bike'){c.save();c.translate(n.x,n.y);c.rotate(n.a+Math.PI/2);person(c,{x:0,y:0,bike:1,vert:1});c.restore();return}if(n.kind==='bus'){c.save();c.translate(n.x,n.y);c.fillStyle='rgba(0,0,0,.25)';c.fillRect(-9,-31,22,68);c.fillStyle=n.col;c.beginPath();c.roundRect(-11,-34,22,68,5);c.fill();c.fillStyle='#dbeafe';c.fillRect(-9,-30,18,10);for(let i=0;i<3;i++)c.fillRect(-9,-14+i*14,18,9);if((n.sigL||n.haz)&&Math.floor(S.t*3)%2===0){c.fillStyle='#fb923c';c.fillRect(-14,-32,4,6);c.fillRect(-14,26,4,6);if(n.haz){c.fillRect(10,-32,4,6);c.fillRect(10,26,4,6)}}c.restore();return}
  drawCar(c,n.x,n.y,n.a,n.col,{t:S.t,brake:n.br});const on=Math.floor(S.t*6)%2===0;
  if(n.kind==='amb'){c.fillStyle=on?'#2563eb':'#ef4444';c.beginPath();c.arc(n.x,n.y,5,0,7);c.fill()}
  if(n.kind==='haz'&&on){c.fillStyle='#fb923c';[[-9,-13],[5,-13],[-9,11],[5,11]].forEach(([x,y])=>c.fillRect(n.x+x,n.y+y,4,4))}}
 function person(c,p){if(p.animal){c.save();c.translate(p.x,p.y);c.fillStyle='rgba(0,0,0,.25)';c.beginPath();c.ellipse(2,4,15,8,0,0,7);c.fill();c.strokeStyle='#5b3a1e';c.lineWidth=2;const sw=Math.sin(S.t*14)*4;c.beginPath();[[-8,1],[-4,-1],[6,1],[10,-1]].forEach(([x,k])=>{c.moveTo(x,0);c.lineTo(x+sw*k,11)});c.stroke();
   c.fillStyle='#8b5a2b';c.beginPath();c.ellipse(0,0,14,7,0,0,7);c.fill();c.beginPath();c.arc(-16,-3,5,0,7);c.fill();c.strokeStyle='#d6b98c';c.beginPath();c.moveTo(-17,-7);c.lineTo(-21,-15);c.moveTo(-14,-7);c.lineTo(-12,-15);c.stroke();c.restore();return}
  if(p.vert||p.bike&&Math.abs(Math.sin(p.a))>.7){c.strokeStyle='#111';c.lineWidth=2.5;c.beginPath();c.moveTo(0,-12);c.lineTo(0,12);c.stroke();c.fillStyle='#111';c.fillRect(-2,-13,4,7);c.fillRect(-2,7,4,7);drawPed(c,0,1,S.t);return}
  if(p.cane){c.strokeStyle='#fff';c.lineWidth=2.5;c.beginPath();c.moveTo(p.x+4,p.y+2);c.lineTo(p.x+19,p.y+10+Math.sin(S.t*5)*3);c.stroke()}
  if(p.ball){c.fillStyle='#ef4444';c.beginPath();c.arc(p.x,p.y,5,0,7);c.fill();c.strokeStyle='#fff';c.lineWidth=1.5;c.stroke();return}
  if(p.bike){c.strokeStyle='#111';c.lineWidth=2;[-8,8].forEach(d=>{c.beginPath();c.arc(p.x+d,p.y,4.5,0,7);c.stroke()});c.beginPath();c.moveTo(p.x-8,p.y);c.lineTo(p.x+8,p.y);c.stroke()}
  drawPed(c,p.x,p.y,S.t);if(p.worker){c.fillStyle='#fde047';c.beginPath();c.arc(p.x,p.y,4,0,7);c.fill()}}
 function draw(){if(!ctx)return;const c=ctx;if(!S)reset();c.setTransform(K,0,0,K,0,0);c.save();if(MIR){c.translate(W,0);c.scale(-1,1)}if(R){drawExam(c)}else{
  drawWorld(c,L,S,false,props);extras(c,L);
  if(L.train&&S.train){c.fillStyle='#374151';c.fillRect(S.train.x,L.rail-15,260,30);c.fillStyle='#9ca3af';for(let i=0;i<9;i++)c.fillRect(S.train.x+8+i*28,L.rail-9,18,18);c.fillStyle='#fde047';c.fillRect(S.train.x+256,L.rail-10,4,6);c.fillRect(S.train.x+256,L.rail+4,4,6)}
  if(!S.npcs.length&&(L.stat||L.lead||L.bus)&&S.t===0){(L.stat||[]).forEach(o=>actor(c,{x:o.x,y:o.y,a:o.a!=null?o.a:-Math.PI/2,col:o.col}));if(S.lead)actor(c,S.lead);if(S.bus)actor(c,{x:S.bus.x,y:S.bus.y,col:'#facc15',kind:'bus'})}
  S.npcs.forEach(n=>actor(c,n));S.peds.forEach(p=>person(c,p));
  const me=S.me||L.player.at(0);drawCar(c,me.x,me.y,me.a,'#e11d2e',{brake:S.brake,sig:MIR?(S.sig==='L'?'R':S.sig==='R'?'L':null):S.sig,t:S.t,beam:S.beam,fog:S.fogL,haz:S.haz});
  if(L.fog){const g=c.createRadialGradient(me.x,me.y-40,50,me.x,me.y-40,230);g.addColorStop(0,'rgba(215,222,230,0)');g.addColorStop(1,'rgba(215,222,230,.94)');c.fillStyle=g;c.fillRect(0,0,W,H)}
  weather(c,L,S,me,0);
  }
  c.restore();
  c.fillStyle='rgba(15,23,42,.82)';c.beginPath();c.roundRect(10,10,100,46,10);c.fill();c.fillStyle='#fff';c.font='700 22px system-ui';c.fillText(Math.round(S.disp||0),20,40);c.font='11px system-ui';c.fillStyle='#94a3b8';c.fillText(unitL(),60,40);
  const lm=S.lim||mapLim(L.limit);if(isUS()){c.fillStyle='#fff';c.fillRect(W-54,10,40,52);c.strokeStyle='#111';c.lineWidth=2;c.strokeRect(W-51,13,34,46);c.fillStyle='#111';c.textAlign='center';c.font='800 9px Arial';c.fillText('SPEED',W-34,24);c.fillText('LIMIT',W-34,34);c.font='800 20px Arial';c.fillText(lm,W-34,55);c.textAlign='left'}else{c.fillStyle='#fff';c.beginPath();c.arc(W-34,34,22,0,7);c.fill();c.strokeStyle='#d9202c';c.lineWidth=5;c.stroke();c.fillStyle='#111';c.font='800 18px Arial';c.textAlign='center';c.fillText(lm,W-34,40);c.textAlign='left';}
  if(S.sig){c.fillStyle='#fb923c';c.font='700 20px system-ui';if(Math.floor((S.t||0)*3)%2===0)c.fillText(S.sig==='L'?'◀':'▶',S.sig==='L'?120:138,40)}
  if(!R&&L.cond&&L.cond!=='day'){c.font='600 12px system-ui';const t=CIC[CONDS.indexOf(L.cond)]+' '+(X()[L.cond]||'')+(BRAKE[L.cond]?' · '+(X().longBrake||''):''),w=Math.min(W-20,c.measureText(t).width+20);c.fillStyle='rgba(15,23,42,.82)';c.beginPath();c.roundRect(10,62,w,26,8);c.fill();c.fillStyle='#fff';c.fillText(t,20,79,W-40)}
  if(R){c.font='600 13px system-ui';const words=('🗣 '+LT(L,1)).split(' '),lines=[''];for(const w of words){const t=(lines[lines.length-1]+' '+w).trim();if(c.measureText(t).width>W-40&&lines[lines.length-1])lines.push(w);else lines[lines.length-1]=t}
   const hh=14+lines.length*16;c.fillStyle='rgba(30,58,138,.92)';c.beginPath();c.roundRect(10,62,W-20,hh,10);c.fill();c.fillStyle='#fff';lines.forEach((t,i)=>c.fillText(t,20,80+i*16));
   // один рядок прогресу всього маршруту
   const p=(R.i+Math.min(1,S.s/L.end))/R.list.length;c.fillStyle='rgba(15,23,42,.6)';c.fillRect(0,0,W,4);c.fillStyle='#22c55e';c.fillRect(0,0,W*p,4)}
  if(L.fail&&S.s>60&&!S.parked&&Math.floor(S.t*2)%2===0){c.fillStyle='#dc2626';c.beginPath();c.roundRect(118,10,150,46,10);c.fill();c.fillStyle='#fff';c.font='800 13px system-ui';c.fillText('⚠ '+(X().engine||''),126,38,134)}
  if(toastT>0){toastT-=.016;c.font='600 13px system-ui';const words=toastMsg.split(' '),lines=[''];for(const w of words){const t=(lines[lines.length-1]+' '+w).trim();if(c.measureText(t).width>W-48&&lines[lines.length-1])lines.push(w);else lines[lines.length-1]=t}
   const hh=lines.length*17+16;c.fillStyle='rgba(15,23,42,.92)';c.beginPath();c.roundRect(12,H-hh-14,W-24,hh,10);c.fill();c.fillStyle='#fff';c.textAlign='center';lines.forEach((t,i)=>c.fillText(t,W/2,H-hh+8+i*17));c.textAlign='left'}}
 function finish(){stop();window.addEventListener('keydown',kd);window.addEventListener('keyup',ku);const g=S.viol.filter(v=>v.grave).length,m=S.viol.length-g,pass=!S.crash&&g===0&&m<=1;
  if(pass){prog[pkey(L.id,L.vi)]=1;save()}
  S.crash?sndCrash():pass?sndWin():sndLose();
  say(S.crash?U(S.crash):pass?U('passed'):U('failed'));
  const hasNext=rndMode||nextL(L.id);
  const ov=root.querySelector('#ov');ov.style.display='flex';
  ov.innerHTML=`<div class="simcard"><div class="big ${pass?'pass':'fail'}" style="font-size:30px">${S.crash?'💥 '+esc(U('accident')):(pass?'✅ '+esc(U('passed')):'❌ '+esc(U('failed')))}</div>${S.crash?`<p><b>${esc(U(S.crash))}</b></p>`:''}
  <div style="font-size:14px">${S.viol.length?S.viol.map(v=>`<div style="text-align:left;margin:4px 0">${v.grave?'⛔':'⚠️'} ${esc(v.text)}</div>`).join(''):(S.crash?'💡 '+esc(LT(L,2)):esc(U('clean')))}</div>
  <p class="mut" style="font-size:12px">${esc(U('grade'))}</p>
  <button class="btn" id="again">${esc(U('again'))}</button><p></p>${hasNext?`<button class="btn ghost" id="nxt">${esc(U('next'))} →</button><p></p>`:''}<button class="btn ghost" id="lv">${esc(U('list'))}</button></div>`;
  ov.querySelector('#again').onclick=()=>{ov.style.display='none';intro()};const nx=ov.querySelector('#nxt');if(nx)nx.onclick=()=>rndMode?randomEx():level(nextL(L.id).id);ov.querySelector('#lv').onclick=menu}

 // повний екран для практичного іспиту (на iPhone Safari працює лише CSS-режим .drv)
 const fsOn=()=>typeof document!=='undefined'&&(document.fullscreenElement||document.webkitFullscreenElement);
 const fsEnter=()=>{if(typeof document==='undefined'||fsOn())return;const d=document.documentElement,f=d&&(d.requestFullscreen||d.webkitRequestFullscreen);if(f)try{const p=f.call(d);p&&p.catch&&p.catch(()=>{})}catch(e){}};
 const fsExit=()=>{if(!fsOn())return;const f=document.exitFullscreen||document.webkitExitFullscreen;if(f)try{const p=f.call(document);p&&p.catch&&p.catch(()=>{})}catch(e){}};
 // підказка для телефонів: показуємо, поки сайт відкрито у звичайній вкладці браузера
 const fsHint=()=>{if(typeof document==='undefined'||typeof matchMedia!=='function'||typeof navigator==='undefined')return'';
  if(navigator.standalone||matchMedia('(display-mode: standalone)').matches||matchMedia('(display-mode: fullscreen)').matches&&!fsOn()||!matchMedia('(pointer: coarse)').matches)return'';
  const d=document.documentElement,api=d&&(d.requestFullscreen||d.webkitRequestFullscreen),ios=/iPhone|iPod/.test(navigator.userAgent),t=ios||!api&&/Mac|iPad/.test(navigator.userAgent)?X().hintIos:(!api?X().hint:'');
  return t?`<p class="fshint">${esc(t)}</p>`:''};
 const ek='pdr_drive'+(UAP?'':'_'+P.code);
 const best=()=>{try{return JSON.parse(localStorage.getItem(ek)||'{}')}catch{return{}}};
 const allowed=a=>a.filter(i=>!P.skip.includes(i)&&!LV.find(l=>l.id===i).solo);
 const ROUTES=()=>[['r1',X().r1,allowed([1,2,6,33,13,4,25,15,7,23,12,27,9,45,5])],['r2',X().r2,allowed([3,14,8,28,18,24,43,21,16,29,19,31,11,30,44,32,34,46,42,20,48,10,22])],['r3',X().r3,allowed(LV.map(l=>l.id))],['r4',X().r4,allowed([36,37,35,38,39,41,40,47,42])],...CATS.slice(0,4).map(([k,l])=>[k,X()[k],allowed(l)]),['r5',X().r1+' 2',allowed([32,43,9,46,23,44,6,17,31,45,12,27])],['r6',X().r2+' 2',allowed([34,48,24,29,16,47,28,30,35,21,41,14])],['r7',X().r1+' 3',allowed([25,40,15,2,42,33,18,39,4,19,13,8])],['r8',X().r2+' 3',allowed([36,11,37,5,38,3,22,7,10,20,1])],['rr',X().rr,null]];
 function examMenu(){stop();fsExit();S=null;R=null;const x=X(),b=best();
  root.innerHTML=`<div class="wrap2"><div class="row" style="margin:14px 0 8px"><button class="btn ghost sm" id="bk">← ${esc(U('menu'))}</button><b>🚗 ${esc(x.drExam)} ${esc(P.flag||'')}</b>${langBtn()}</div>
  <p class="mut" style="font-size:14px">${esc(x.rules)}</p>${fsHint()}<div class="grid">${ROUTES().map(([k,n,l],i)=>`<button class="topic" data-r="${i}"><span class="ti" style="background:#16a34a22">🛣</span><div class="nm"><b>${esc(n)}</b><small>📍 ${l?l.length:12}</small></div><span>${opt.locked&&opt.locked('drive')?'🔒':b[k]?'✅':'›'}</span></button>`).join('')}</div>
  ${opt.extra?`<p></p><button class="btn ghost" id="ex">${esc(opt.extra.label)}</button>`:''}</div>`;
  root.querySelector('#bk').onclick=()=>{stop();onExit()};const e=root.querySelector('#ex');if(e&&opt.extra)e.onclick=opt.extra.run;
  root.querySelectorAll('[data-r]').forEach(bt=>bt.onclick=()=>drive(+bt.dataset.r));bindLang(examMenu)}
 function drive(ri,combo){if(opt.locked&&opt.locked(combo!=null?'combo':'drive')){opt.paywall();return}stop();const cb=combo!=null,[key,name,fixed]=cb?['c'+combo,`${LVS().length+combos().findIndex(c=>c.i===combo)+1}. ${esc(X().combo||'')}`,COMBOS[combo]]:ROUTES()[ri];let list=fixed;if(!list){list=allowed(LV.map(l=>l.id));for(let i=list.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[list[i],list[j]]=[list[j],list[i]]}list=list.slice(0,12)}
  R={ri,combo:cb?combo:null,belt:cb?1:0,key,name,list,i:0,viol:[],fade:0};L=LV.find(x=>x.id===list[0]);if(!L.deco)L.deco=decos(L);
  if(!cb)fsEnter();
  root.innerHTML=`<div class="wrap2 drv"><div class="row" style="margin:14px 0 8px"><button class="btn ghost sm" id="bk">← ${esc(U('list'))}</button><b>🚗 ${esc(name)}</b><span class="row" style="gap:6px">${sndBtn()}<button class="btn ghost sm" id="fs" aria-label="fullscreen"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 5V1h4M11 1h4v4M15 11v4h-4M5 15H1v-4"/></svg></button>${langBtn()}</span></div>
  <div class="simbox" style="position:relative;max-width:400px;margin:0 auto"><canvas id="cv" width="${W}" height="${H}" style="width:100%;height:auto;border-radius:18px;display:block;touch-action:none;background:#6fae55"></canvas><button class="beltbtn" id="belt" style="display:none" aria-label="${esc(X().belt)}">${beltSvg}<span>${esc(X().belt)}</span></button><div id="ov" class="simov"></div></div>
  <div class="ctl"><button class="cb brake" id="bb">${esc(U('brake'))}</button><button class="cb sig" id="bl">◀ ${esc(U('left'))}</button><button class="cb sig" id="br">${esc(U('right'))} ▶</button><button class="cb gas" id="bg">${esc(U('gas'))}</button></div>
  ${sw2()}
  <p class="mut center" style="font-size:12px;margin-top:8px">${esc(U('keys'))}</p></div>`;
  ctx=sharp();bindSnd();bindSw();root.querySelector('#bk').onclick=cb?menu:examMenu;bindLang(()=>drive(ri,combo));if(typeof document!=='undefined'&&document.documentElement&&!document.documentElement.requestFullscreen&&!document.documentElement.webkitRequestFullscreen){const b=root.querySelector('#fs');if(b)b.style.display='none'}
  root.querySelector('#fs').onclick=e=>{e.currentTarget&&e.currentTarget.blur();fsOn()?fsExit():fsEnter()};
  const hold=(id,k)=>{const b=root.querySelector(id);const on=e=>{e.preventDefault();keys[k]=1;b.classList.add('on')},off=()=>{keys[k]=0;b.classList.remove('on')};b.addEventListener('pointerdown',on);['pointerup','pointerleave','pointercancel'].forEach(ev=>b.addEventListener(ev,off))};
  hold('#bg','gas');hold('#bb','brake');
  root.querySelector('#bl').onclick=()=>{if(S)S.sig=S.sig==='L'?null:'L';upd()};root.querySelector('#br').onclick=()=>{if(S)S.sig=S.sig==='R'?null:'R';upd()};
  keys.gas=0;keys.brake=0;window.addEventListener('keydown',kd);window.addEventListener('keyup',ku);
  reset();draw();const ov=root.querySelector('#ov');ov.style.display='flex';
  ov.innerHTML=`<div class="simcard"><h3>${name}</h3><p>${cb?list.map((id,n)=>{const l=LV.find(x=>x.id===id);return`<b>${n+1}. ${esc(LT(l,0))}</b><br>💡 ${esc(LT(l,2))}`}).join('<br>'):esc(X().rules)}</p>${cb?'':fsHint()}${noVoice()}<button class="btn" id="go">${esc(U('go'))}</button></div>`;
  ov.querySelector('#go').onclick=()=>{if(!cb)fsEnter();ov.style.display='none';toastT=0;wake();say([cb?'':X().begin,LT(L,1)],true);startDrive();if(!cb)showBelt()}}
 function showBelt(){const b=root.querySelector('#belt'),run=R;if(!b)return;b.style.display='';b.onclick=()=>{if(R!==run||run.belt)return;run.belt=1;wake();click(300,.25);setTimeout(()=>click(900,.2),90);b.className='beltbtn done';const t=b.querySelector&&b.querySelector('span');if(t)t.textContent=X().belted;b.blur&&b.blur();setTimeout(()=>{b.style.display='none'},2200)}}
 function startDrive(){reset();upd();let last=performance.now();const loop=now=>{const dt=Math.min(.05,(now-last)/1000);last=now;step(dt);draw();if(!S.done)raf=requestAnimationFrame(loop);else finishExam()};raf=requestAnimationFrame(loop)}
 function finishExam(){stop();const x=X(),g=R.viol.filter(v=>v.grave).length,m=R.viol.length-g,pass=!S.crash&&g===0&&m<=3;
  say([S.crash?U(S.crash):'',R.combo!=null?U(pass?'passed':'failed'):pass?x.examOk:x.examFail],!!S.crash);
  S.crash?sndCrash():pass?sndWin():sndLose();
  if(pass){if(R.combo!=null){prog[R.key]=1;save()}else{const b=best();b[R.key]=1;try{localStorage.setItem(ek,JSON.stringify(b))}catch{}}}
  const ov=root.querySelector('#ov');ov.style.display='flex';
  ov.innerHTML=`<div class="simcard"><div class="big ${pass?'pass':'fail'}" style="font-size:28px">${S.crash?'💥 '+esc(U('accident')):(pass?'✅ '+esc(U('passed')):'❌ '+esc(U('failed')))}</div>
  <p><b>${esc(x.segment)} ${Math.min(R.i+1,R.list.length)}/${R.list.length}</b></p>${S.crash?`<p>${esc(U(S.crash))} (${esc(LT(L,0))})<br>💡 ${esc(LT(L,2))}</p>`:''}
  <div style="font-size:13px">${R.viol.length?R.viol.map(v=>`<div style="text-align:left;margin:5px 0">${v.grave?'⛔':'⚠️'} <b>${v.seg}. ${esc(v.title)}:</b> ${esc(v.text)}</div>`).join(''):(S.crash?'':esc(U('clean')))}</div>
  <p></p><button class="btn" id="again">${esc(U('again'))}</button><p></p><button class="btn ghost" id="lv">${esc(U('list'))}</button></div>`;
  const ri=R.ri,cc=R.combo;ov.querySelector('#again').onclick=()=>cc!=null?drive(0,cc):drive(ri);ov.querySelector('#lv').onclick=cc!=null?menu:examMenu}
 if(opt.exam)examMenu();else menu();
 return{soundOff,combos,step,draw,say,phrases,clean,level,randomEx,NV,variant,menu,keys,LV,get L(){return L},examMenu,drive,get S(){return S},get R(){return R}}};
})();
