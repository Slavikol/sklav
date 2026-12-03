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
const LV=[
{id:1,title:'Світлофор',task:'Доїдьте до перехрестя й проїдьте його за правилами сигналу світлофора.',tip:'На червоний зупиніться перед стоп-лінією. Рушайте на зелений, переконавшись, що перехрестя вільне.',ref:'П. 8.7, 8.10',limit:50,
 junction:true,player:UP(),end:575,
 lights:[{x:255,y:345,st:cyc([['red',7],['green',6],['yellow',2],['red',7],['green',6],['yellow',2]]),stopS:255}],
 npcs:[[[[-30,315],[430,315]],2.0,90,'#f5b800'],[[[430,285],[-30,285]],2.8,90,'#2563eb'],[[[-30,315],[430,315]],3.6,90,'#16a34a'],[[[430,285],[-30,285]],4.4,90,'#8b5cf6']],
 check(S,add){const L=this.lights[0];if(S.prevS<L.stopS&&S.s>=L.stopS&&L.st(S.t)==='red')add('red','Проїзд на червоний сигнал світлофора (п. 8.7, 8.10)',true)}},
{id:2,title:'Пішохідний перехід',task:'Проїдьте нерегульований пішохідний перехід, пропускаючи пішоходів.',tip:'Побачили пішохода на переході чи біля нього: знизьте швидкість і зупиніться перед «зеброю».',ref:'П. 18.1',limit:50,
 junction:false,zebra:300,player:UP(),end:575,
 peds:[[[[140,300],[262,300]],2.5,25],[[[262,308],[140,308]],11,25]],
 check(S,add){if(S.s>=245&&S.s<=335&&S.peds.some(p=>p.x>165&&p.x<235&&Math.abs(p.y-300)<34))add('ped','Не пропустили пішохода на пішохідному переході (п. 18.1)',true)}},
{id:3,title:'Рівнозначне перехрестя',task:'Проїдьте нерегульоване перехрестя рівнозначних доріг прямо.',tip:'Правило «перешкода справа»: дайте дорогу транспорту, що наближається праворуч.',ref:'П. 16.12',limit:50,
 junction:true,player:UP(),end:575,
 npcs:[[[[430,285],[-30,285]],1.6,76,'#f5b800'],[[[-30,315],[430,315]],9,80,'#2563eb']],
 check(S,add){const n=S.npcs[0];if(n&&S.s>=255&&S.s<=345&&n.x>120&&n.x<330)add('yr','Не дали дорогу транспорту справа (п. 16.12)',true)}},
{id:4,title:'Знак «Стоп»',task:'Проїдьте перехрестя, на якому ви на другорядній дорозі зі знаком «Стоп».',tip:'Зупиніться повністю перед стоп-лінією, дайте дорогу всім на головній дорозі.',ref:'П. 16.3, знак 2.2',limit:50,
 junction:true,player:UP(),end:575,sign:{k:'stop',x:252,y:352},
 npcs:[[[[430,285],[-30,285]],2.0,70,'#f5b800'],[[[-30,315],[430,315]],3.0,70,'#16a34a'],[[[430,285],[-30,285]],9.0,70,'#8b5cf6'],[[[-30,315],[430,315]],11.0,70,'#2563eb']],
 check(S,add){if(S.s>=165&&S.s<=258&&S.v<2.5)S.stopOk=true;if(S.prevS<255&&S.s>=255&&!S.stopOk)add('stop','Не зупинились перед стоп-лінією знака «Стоп» (знак 2.2)',true);
  if(S.s>=255&&S.s<=350&&S.npcs.some(n=>Math.abs(n.x-215)<75&&Math.abs(n.y-300)<48))add('yg','Не дали дорогу транспорту на головній дорозі (п. 16.11)',true)}},
{id:5,title:'Залізничний переїзд',task:'Проїдьте залізничний переїзд.',tip:'Шлагбаум опущений чи ввімкнено червоні сигнали: зупиніться перед стоп-лінією й чекайте.',ref:'П. 20.5, 20.7',limit:50,
 junction:false,rail:300,player:UP(),end:575,
 train:{t0:5.5,v:160,y:300},barrier:t=>t>=2.5&&t<=11.5,
 check(S,add){if(S.prevS<245&&S.s>=245&&this.barrier(S.t))add('rail','Виїзд на переїзд при закритому шлагбаумі (п. 20.5)',true)}},
{id:6,title:'Швидкість і школа',task:'Проїдьте вулицю, дотримуючись обмежень швидкості. Біля школи може вийти дитина.',tip:'У зоні знака «30» тримайте не більше 30 км/год і будьте готові зупинитись.',ref:'П. 12.4, 1.7',limit:50,
 junction:false,zebra:130,player:new Path([[215,590],[215,30]]),end:540,
 limits:[[0,50],[150,30],[380,50]],signs:[{k:'speed:50',x:252,y:560},{k:'children',x:252,y:420},{k:'speed:30',x:252,y:400},{k:'speed:50',x:252,y:215}],
 peds:[{pts:[[140,135],[262,135]],trig:340,v:30}],
 check(S,add){if(S.s>=395&&S.s<=470&&S.peds.some(p=>p.x>165&&p.x<235&&Math.abs(p.y-135)<34))add('ped','Не пропустили пішохода біля школи (п. 18.1, 1.7)',true)}},
{id:7,title:'Лівий поворот',task:'Поверніть ліворуч на перехресті. Увімкніть лівий покажчик заздалегідь і дайте дорогу зустрічному транспорту.',tip:'Лівий поворот: поступіться зустрічним, що їдуть прямо чи праворуч.',ref:'П. 16.13, 9.2',limit:50,
 junction:true,player:new Path([[215,590],[215,285],[-30,285]],55),end:0,
 npcs:[[[[185,-30],[185,640]],2.0,75,'#f5b800'],[[[185,-30],[185,640]],9.5,75,'#16a34a']],
 check(S,add){if(S.s>=180&&S.s<260&&S.sig!==(window.__simMir?'R':'L')&&!S.sigWarn){S.sigWarn=1;add('sig',window.__simMir?'Не ввімкнули правий покажчик повороту заздалегідь':'Не ввімкнули лівий покажчик повороту заздалегідь (п. 9.2)',false)}
  if(S.s>=255&&S.s<=380&&S.npcs.some(n=>n.y>150&&n.y<420))add('onc','Не дали дорогу зустрічному транспорту при лівому повороті (п. 16.13)',true)}}
];
LV[6].end=LV[6].player.len-30;
// --- малювання ---
const imgs={};
function sgnImg(k){if(imgs[k])return imgs[k];const i=new Image();let s=window.signSvg?window.signSvg(k,64):'';s=s.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" ');i.src='data:image/svg+xml;utf8,'+encodeURIComponent(s);return imgs[k]=i}
function decos(L){const d=[];let n=0;while(d.length<26&&n++<400){const x=rnd()*W,y=rnd()*H;if(Math.abs(x-CX)<66)continue;if((L.junction||L.rail)&&Math.abs(y-CY)<66)continue;d.push({x,y,r:9+rnd()*9,h:rnd()<.35})}return d}
function drawCar(c,x,y,a,col,o={}){c.save();c.translate(x,y);c.rotate(a);c.fillStyle='rgba(0,0,0,.25)';c.fillRect(-14,-6,30,17);c.fillStyle=col;c.beginPath();c.roundRect(-15,-8,30,16,5);c.fill();c.strokeStyle='rgba(0,0,0,.35)';c.lineWidth=1;c.stroke();
 c.fillStyle='#dbeafe';c.fillRect(2,-6,7,12);c.fillStyle=o.brake?'#ff2a2a':'#7f1d1d';c.fillRect(-15,-7,3,4);c.fillRect(-15,3,3,4);c.fillStyle='#fffbd0';c.fillRect(13,-7,3,4);c.fillRect(13,3,3,4);
 if(o.sig&&Math.floor(o.t*3)%2===0){c.fillStyle='#fb923c';const yy=o.sig==='L'?-9:7;c.fillRect(11,yy,5,3);c.fillRect(-15,yy,5,3)}c.restore()}
function drawPed(c,x,y,t){c.save();c.translate(x,y);c.fillStyle='rgba(0,0,0,.25)';c.beginPath();c.ellipse(1,2,6,4,0,0,7);c.fill();c.fillStyle='#f97316';c.beginPath();c.ellipse(0,0,6,4,0,0,7);c.fill();c.fillStyle='#fcd9b6';c.beginPath();c.arc(0,0,3.4,0,7);c.fill();
 c.strokeStyle='#222';c.lineWidth=2;const sw=Math.sin(t*9)*3;c.beginPath();c.moveTo(-1,-5);c.lineTo(-1+sw,-8);c.moveTo(1,5);c.lineTo(1-sw,8);c.stroke();c.restore()}
function drawLight(c,l,t){const st=l.st(t);c.fillStyle='#222';c.fillRect(l.x-7,l.y-20,14,40);[['red',-12],['yellow',0],['green',12]].forEach(([n,dy])=>{c.fillStyle=st===n?({red:'#ef4444',yellow:'#facc15',green:'#22c55e'})[n]:'#444';c.beginPath();c.arc(l.x,l.y+dy,5,0,7);c.fill()})}
function drawWorld(c,L,S){c.fillStyle='#6fae55';c.fillRect(0,0,W,H);
 L.deco.forEach(d=>{if(d.h){c.fillStyle='#e7e1d3';c.fillRect(d.x-14,d.y-12,28,24);c.fillStyle='#b45309';c.fillRect(d.x-14,d.y-12,28,8)}else{c.fillStyle='#4c8c3a';c.beginPath();c.arc(d.x,d.y,d.r,0,7);c.fill();c.fillStyle='#3b7a2c';c.beginPath();c.arc(d.x-2,d.y-2,d.r*.55,0,7);c.fill()}});
 c.fillStyle='#4b5563';c.fillRect(CX-LW/2,0,LW,H);if(L.junction){c.fillRect(0,CY-LW/2,W,LW)}
 c.strokeStyle='#fff';c.lineWidth=2;c.setLineDash([14,12]);c.beginPath();c.moveTo(CX,0);c.lineTo(CX,H);if(L.junction){c.moveTo(0,CY);c.lineTo(W,CY)}c.stroke();c.setLineDash([]);
 if(L.junction){c.fillStyle='#4b5563';c.fillRect(CX-LW/2,CY-LW/2,LW,LW);c.fillStyle='#fff';c.fillRect(CX,CY+LW/2+2,LW/2,4);c.fillRect(CX-LW/2,CY-LW/2-6,LW/2,4)}
 if(L.zebra!=null){c.fillStyle='#fff';for(let i=0;i<7;i++)c.fillRect(CX-LW/2+i*10+2,L.zebra-20,6,40)}
 if(L.rail){c.fillStyle='#6b5b4a';c.fillRect(0,L.rail-16,W,32);for(let x=0;x<W;x+=14){c.fillStyle='#3b2f24';c.fillRect(x,L.rail-18,6,36)}c.strokeStyle='#cfcfcf';c.lineWidth=2;[L.rail-7,L.rail+7].forEach(y=>{c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.stroke()});c.fillStyle='#fff';c.fillRect(CX,L.rail+LW/2+2+16,LW/2,4)}
 const SP=window.__simP||{town:50,school:30},mk=k=>k==='speed:50'?'speed:'+SP.town:k==='speed:30'?'speed:'+SP.school:k,mir=!!window.__simMir;
 const di=(im,x,y,w)=>{if(!im.complete)return;if(mir){c.save();c.translate(x,y);c.scale(-1,1);c.drawImage(im,-w/2,-w/2,w,w);c.restore()}else c.drawImage(im,x-w/2,y-w/2,w,w)};
 if(L.sign)di(sgnImg(mk(L.sign.k)),L.sign.x,L.sign.y,32);
 (L.signs||[]).forEach(s=>di(sgnImg(mk(s.k)),s.x,s.y,28));
 (L.lights||[]).forEach(l=>drawLight(c,l,S.t));
 if(L.rail){const closed=L.barrier(S.t);const bx=CX,by=L.rail+30;c.save();c.translate(bx+LW/2,by);c.rotate(closed?-Math.PI/2*0.02:-1.2);c.fillStyle='#fff';c.fillRect(-LW,-3,LW,6);c.fillStyle='#e11d2e';for(let i=0;i<4;i++)c.fillRect(-LW+i*18,-3,9,6);c.restore();c.fillStyle='#333';c.fillRect(bx+LW/2-2,by-4,6,8);
  if(closed){const on=Math.floor(S.t*3)%2===0;[[bx+LW/2+18,by-6],[bx+LW/2+18,by+8]].forEach((p,i)=>{c.fillStyle=(i?on:!on)?'#ef4444':'#5a2020';c.beginPath();c.arc(p[0],p[1],5,0,7);c.fill()})}}
}
// --- гра ---
window.startSim=function(root,onExit,prof){
 const P=Object.assign({code:'ua',name:'Україна',law:'ПДР України',town:50,school:30,unit:'км/год',uf:1,left:false,skip:[],refs:null,tips:{},tasks:{}},prof||{});
 const UAP=P.code==='ua',MIR=!!P.left;window.__simMir=MIR;window.__simP=P;
 const pk='pdr_sim'+(UAP?'':'_'+P.code);
 const prog=(()=>{try{return JSON.parse(localStorage.getItem(pk)||'{}')}catch{return{}}})();
 const save=()=>{try{localStorage.setItem(pk,JSON.stringify(prog))}catch{}};
 const KEYREF={red:'light',ped:'ped',yr:'equal',stop:'stop',yg:'stop',rail:'rail',sig:'left',onc:'left'};
 const refOf=k=>{if(UAP)return null;const kk=/^sp/.test(k)?'speed':KEYREF[k];return kk&&P.refs&&P.refs[kk]?P.refs[kk]:''};
 const fixRef=(k,text)=>{if(UAP)return text;const r=refOf(k);return text.replace(/\s*\((?:п\.|знак)[^)]*\)/,r?' ('+r+')':'')};
 const mapLim=x=>x===50?P.town:x===30?P.school:x;
 const unitL=P.unit;
 const LVS=()=>LV.filter(l=>!P.skip.includes(l.id));
 const LVREF={1:'light',2:'ped',3:'equal',4:'stop',5:'rail',6:'speed',7:'left'};
 const txt=(l,f)=>{if(UAP)return l[f];const o=(f==='tip'?P.tips:f==='task'?P.tasks:{})[l.id];let v=o||l[f];if(f==='tip'||f==='task')v=v.replace(/30 км\/год/g,P.school+' '+unitL).replace(/50 км\/год/g,P.town+' '+unitL).replace('«30»','«'+P.school+'»');return v};
 const refTxt=l=>UAP?l.ref:((P.refs&&P.refs[LVREF[l.id]])||'');
 const ttl=l=>(!UAP&&P.titles&&P.titles[l.id])||l.title;
 const mapK=k=>k==='speed:50'?'speed:'+P.town:k==='speed:30'?'speed:'+P.school:k;
 const nextL=id=>{const a=LVS();const i=a.findIndex(x=>x.id===id);return a[i+1]||null};
 const esc=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
 let raf=0,keys={gas:0,brake:0};
 const stop=()=>{cancelAnimationFrame(raf);window.removeEventListener('keydown',kd);window.removeEventListener('keyup',ku)};
 const kd=e=>{const k=e.key;if(k==='ArrowUp'||k==='w')keys.gas=1;if(k==='ArrowDown'||k==='s'||k===' ')keys.brake=1;if((k==='ArrowLeft'||k==='q')&&!e.repeat)S&&(S.sig=S.sig==='L'?null:'L');if((k==='ArrowRight'||k==='e')&&!e.repeat)S&&(S.sig=S.sig==='R'?null:'R');if(['ArrowUp','ArrowDown',' '].includes(k))e.preventDefault()};
 const ku=e=>{const k=e.key;if(k==='ArrowUp'||k==='w')keys.gas=0;if(k==='ArrowDown'||k==='s'||k===' ')keys.brake=0};
 let S=null,L=null,ctx=null;
 function menu(){stop();S=null;root.innerHTML=`<div class="wrap2"><div class="row" style="margin:14px 0 8px"><button class="btn ghost sm" id="bk">← Меню</button><b>🎮 Практика${UAP?'':' · '+esc(P.flag||'')+' '+esc(P.name)}</b><span></span></div>
  ${UAP?'':`<p class="mut" style="font-size:13px">Правила: <b>${esc(P.law)}</b>.${MIR?' ⚠️ <b>Лівосторонній рух</b>: дорога дзеркальна.':''} Ліміт у населеному пункті — ${P.town} ${esc(unitL)}.${P.refsNote?' '+esc(P.refsNote):''}</p>`}
  <p class="mut" style="font-size:14px">Ви за кермом. Керуйте швидкістю (газ/гальмо) та покажчиком повороту. Світлофори, пішоходи й інші машини рухаються самі, а порушення рахуються автоматично.</p>
  <div class="grid">${LVS().map((l,ix)=>`<button class="topic" data-l="${l.id}"><span class="ti" style="background:#2563eb22">${ix+1}</span><div class="nm"><b>${esc(ttl(l))}</b><small>${esc(txt(l,'task'))}</small></div><span>${prog[l.id]?'✅':'›'}</span></button>`).join('')}</div></div>`;
  root.querySelector('#bk').onclick=()=>{stop();onExit()};root.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>level(+b.dataset.l))}
 function level(id){stop();L=LV.find(x=>x.id===id);if(!L.deco)L.deco=decos(L);
  root.innerHTML=`<div class="wrap2"><div class="row" style="margin:14px 0 8px"><button class="btn ghost sm" id="bk">← Рівні</button><b>${LVS().findIndex(x=>x.id===L.id)+1}. ${esc(ttl(L))}</b><span></span></div>
  <div class="simbox" style="position:relative;max-width:400px;margin:0 auto"><canvas id="cv" width="${W}" height="${H}" style="width:100%;height:auto;border-radius:18px;display:block;touch-action:none;background:#6fae55"></canvas><div id="ov" class="simov"></div></div>
  <div class="ctl"><button class="cb brake" id="bb">ГАЛЬМО</button><button class="cb sig" id="bl">◀ Лівий</button><button class="cb sig" id="br">Правий ▶</button><button class="cb gas" id="bg">ГАЗ</button></div>
  <p class="mut center" style="font-size:12px;margin-top:8px">Клавіші: ↑ газ, ↓ гальмо, ← → покажчики</p></div>`;
  ctx=root.querySelector('#cv').getContext('2d');
  root.querySelector('#bk').onclick=menu;
  const hold=(id,k)=>{const b=root.querySelector(id);const on=e=>{e.preventDefault();keys[k]=1;b.classList.add('on')},off=()=>{keys[k]=0;b.classList.remove('on')};b.addEventListener('pointerdown',on);['pointerup','pointerleave','pointercancel'].forEach(ev=>b.addEventListener(ev,off))};
  hold('#bg','gas');hold('#bb','brake');
  root.querySelector('#bl').onclick=()=>{if(S)S.sig=S.sig==='L'?null:'L';upd()};root.querySelector('#br').onclick=()=>{if(S)S.sig=S.sig==='R'?null:'R';upd()};
  window.addEventListener('keydown',kd);window.addEventListener('keyup',ku);intro()}
 const upd=()=>{if(!S)return;const l=root.querySelector('#bl'),r=root.querySelector('#br');if(l)l.classList.toggle('on',S.sig==='L');if(r)r.classList.toggle('on',S.sig==='R')};
 function reset(){S={t:0,s:0,prevS:0,v:0,sig:null,viol:[],keysSeen:{},crash:null,done:false,peds:[],npcs:[],trig:{},sigWarn:0,speedT:0,speedZone:-1};}
 function intro(){reset();draw();const ov=root.querySelector('#ov');ov.style.display='flex';ov.innerHTML=`<div class="simcard"><h3>${LVS().findIndex(x=>x.id===L.id)+1}. ${esc(ttl(L))}</h3><p>${esc(txt(L,'task'))}</p><p class="mut" style="font-size:13px">💡 ${esc(txt(L,'tip'))}${UAP?'<br>Пункти ПДР: '+esc(L.ref):(refTxt(L)?'<br>Стаття ('+esc(P.law)+'): '+esc(refTxt(L)):'')}</p><button class="btn" id="go">Поїхали</button></div>`;ov.querySelector('#go').onclick=()=>{ov.style.display='none';start()}}
 function start(){reset();let last=performance.now();const loop=now=>{const dt=Math.min(.05,(now-last)/1000);last=now;step(dt);draw();if(!S.done)raf=requestAnimationFrame(loop);else finish()};raf=requestAnimationFrame(loop)}
 const add=(key,text,grave)=>{if(S.viol.some(v=>v.key===key))return;text=fixRef(key,text);S.viol.push({key,text,grave});toast((grave?'⛔ ':'⚠️ ')+text)};
 let toastT=0,toastMsg='';const toast=m=>{toastMsg=m;toastT=3.2};
 function step(dt){S.t+=dt;S.prevS=S.s;
  const lim=(()=>{if(L.limits){let x=L.limit;for(const [s0,l] of L.limits)if(S.s>=s0)x=l;return x}return L.limit})();S.lim=mapLim(lim);
  if(keys.gas)S.v+=70*dt;else S.v-=22*dt;if(keys.brake)S.v-=170*dt;S.v=Math.max(0,Math.min(105,S.v));S.brake=!!keys.brake&&S.v>1;
  S.s+=S.v*dt;S.kmh=S.v*.75;S.disp=S.kmh*P.uf;
  // актори
  S.npcs=(L.npcs||[]).map(([pts,t0,v,col],i)=>{L._p=L._p||{};const p=L._p['n'+i]||(L._p['n'+i]=new Path(pts));const s=(S.t-t0)*v;if(s<0||s>p.len)return{hid:1,x:-999,y:-999,col};const a=p.at(s);return{x:a.x,y:a.y,a:a.a,col}}).filter(n=>!n.hid);
  S.peds=(L.peds||[]).map((pd,i)=>{const o=Array.isArray(pd)?{pts:pd[0],t0:pd[1],v:pd[2]}:pd;L._pp=L._pp||{};const p=L._pp['p'+i]||(L._pp['p'+i]=new Path(o.pts));let t0=o.t0;if(o.trig!=null){if(S.trig[i]==null&&S.s>=o.trig)S.trig[i]=S.t;t0=S.trig[i]==null?1e9:S.trig[i]}const s=(S.t-t0)*o.v;if(s<0||s>p.len)return null;const a=p.at(s);return{x:a.x,y:a.y}}).filter(Boolean);
  if(L.train){const s=(S.t-L.train.t0)*L.train.v-260;S.train=s>-300&&s<W+40?{x:s}:null}
  // правила
  L.check&&L.check(S,add);
  // швидкість
  const over=S.disp-S.lim;if(over>4)S.speedT+=dt;else S.speedT=Math.max(0,S.speedT-dt);if(S.speedT>1.6){add('sp'+S.lim,`Перевищення швидкості: їхали ${Math.round(S.disp)} ${unitL} при обмеженні ${S.lim} (п. 12.4, знак 3.29)`,false);S.speedT=0}
  // зіткнення
  const me=L.player.at(S.s);S.me=me;const hit=(x,y,r)=>Math.hypot(me.x-x,me.y-y)<r;
  for(const n of S.npcs)if(hit(n.x,n.y,21))S.crash='Зіткнення з автомобілем';
  for(const p of S.peds)if(hit(p.x,p.y,15))S.crash='Наїзд на пішохода';
  if(S.train&&Math.abs(me.y-L.rail)<22&&me.x>S.train.x-5-0&&me.x<S.train.x+260)S.crash='Зіткнення з поїздом';
  if(S.crash||S.s>=L.end)S.done=true}
 function draw(){if(!ctx)return;const c=ctx;if(!S)reset();c.save();if(MIR){c.translate(W,0);c.scale(-1,1)}drawWorld(c,L,S);
  if(L.train&&S.train){c.fillStyle='#374151';c.fillRect(S.train.x,L.rail-15,260,30);c.fillStyle='#9ca3af';for(let i=0;i<9;i++)c.fillRect(S.train.x+8+i*28,L.rail-9,18,18);c.fillStyle='#fde047';c.fillRect(S.train.x+256,L.rail-10,4,6);c.fillRect(S.train.x+256,L.rail+4,4,6)}
  S.npcs.forEach(n=>drawCar(c,n.x,n.y,n.a,n.col,{t:S.t}));S.peds.forEach(p=>drawPed(c,p.x,p.y,S.t));
  const me=S.me||L.player.at(0);drawCar(c,me.x,me.y,me.a,'#e11d2e',{brake:S.brake,sig:MIR?(S.sig==='L'?'R':S.sig==='R'?'L':null):S.sig,t:S.t});c.restore();
  // HUD
  c.fillStyle='rgba(15,23,42,.82)';c.beginPath();c.roundRect(10,10,92,46,10);c.fill();c.fillStyle='#fff';c.font='700 22px system-ui';c.fillText(Math.round(S.disp||0),20,40);c.font='11px system-ui';c.fillStyle='#94a3b8';c.fillText(unitL,58,40);
  const lm=S.lim||mapLim(L.limit);c.fillStyle='#fff';c.beginPath();c.arc(W-34,34,22,0,7);c.fill();c.strokeStyle='#d9202c';c.lineWidth=5;c.stroke();c.fillStyle='#111';c.font='800 18px Arial';c.textAlign='center';c.fillText(lm,W-34,40);c.textAlign='left';
  if(S.sig){c.fillStyle='#fb923c';c.font='700 20px system-ui';if(Math.floor((S.t||0)*3)%2===0)c.fillText(S.sig==='L'?'◀':'▶',S.sig==='L'?112:130,40)}
  if(toastT>0){toastT-=.016;c.fillStyle='rgba(15,23,42,.9)';const t=toastMsg;c.font='600 13px system-ui';const w=Math.min(W-20,c.measureText(t).width+24);c.beginPath();c.roundRect((W-w)/2,H-74,w,34,10);c.fill();c.fillStyle='#fff';c.textAlign='center';c.fillText(t.length>52?t.slice(0,50)+'…':t,W/2,H-52);c.textAlign='left'}}
 function finish(){stop();window.addEventListener('keydown',kd);window.addEventListener('keyup',ku);const g=S.viol.filter(v=>v.grave).length,m=S.viol.length-g,pass=!S.crash&&g===0&&m<=1;
  if(pass){prog[L.id]=1;save()}
  const ov=root.querySelector('#ov');ov.style.display='flex';
  ov.innerHTML=`<div class="simcard"><div class="big ${pass?'pass':'fail'}" style="font-size:30px">${S.crash?'💥 ДТП':(pass?'✅ Склали':'❌ Не склали')}</div>${S.crash?`<p><b>${esc(S.crash)}</b></p>`:''}
  <p style="font-size:14px">${S.viol.length?S.viol.map(v=>`<div style="text-align:left;margin:4px 0">${v.grave?'⛔':'⚠️'} ${esc(v.text)}</div>`).join(''):'Порушень немає. Чудово!'}</p>
  <p class="mut" style="font-size:12px">Навчальна оцінка: без ДТП, без грубих порушень і не більше 1 звичайного.</p>
  <button class="btn" id="again">Ще раз</button><p></p>${nextL(L.id)?'<button class="btn ghost" id="nxt">Наступний рівень →</button><p></p>':''}<button class="btn ghost" id="lv">До списку</button></div>`;
  ov.querySelector('#again').onclick=()=>{ov.style.display='none';intro()};const nx=ov.querySelector('#nxt');if(nx)nx.onclick=()=>level(nextL(L.id).id);ov.querySelector('#lv').onclick=menu}
 menu();
 return{level,menu,keys,get S(){return S}}};
})();
