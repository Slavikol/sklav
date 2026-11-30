(()=>{
const Q=window.QUESTIONS,C=window.CONFIG,app=document.getElementById('app'),$=s=>document.querySelector(s);
const L=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},S=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
const hash=s=>{let h=5381;for(const c of s)h=(h*33^c.charCodeAt(0))>>>0;return h.toString(36)};
Q.forEach(q=>q.id=hash(q.q+'|'+(q.k||'')));
const META={'Загальні положення':['📘','#2563eb'],'Обов’язки водія':['🪪','#7c3aed'],'Швидкість і дистанція':['⚡','#f59e0b'],'Світлофори і регулювальник':['🚦','#16a34a'],
 'Знаки: попереджувальні':['⚠️','#ef4444'],'Знаки: пріоритет і заборони':['⛔','#dc2626'],'Знаки: наказові та інформаційні':['ℹ️','#0ea5e9'],'Розмітка':['🛣️','#64748b'],
 'Перехрестя':['✖️','#8b5cf6'],'Перехрестя: схеми':['🚙','#0891b2'],'Обгін і роз’їзд':['🏎️','#ea580c'],'Маневрування':['↪️','#0d9488'],'Зупинка і стоянка':['🅿️','#2563eb'],
 'Пішоходи і велосипедисти':['🚶','#16a34a'],'Залізничні переїзди':['🚆','#b45309'],'Світло і сигнали':['💡','#eab308'],'Буксирування і перевезення':['🚛','#475569'],
 'ДТП і перша допомога':['🚑','#e11d48'],'Безпека руху і техніка водіння':['🛡️','#059669'],'Технічний стан і документи':['🔧','#6366f1'],'Автомагістраль і особливі умови':['🏔️','#0369a1'],'Розташування на дорозі і сигнали':['🧭','#0d9488'],'Навчальна їзда, житлові зони, тварини':['🏡','#65a30d'],'Основи безпечного водіння':['🧠','#7c3aed']};
const meta=t=>META[t]||['📗','#2563eb'];
const TOPICS=Object.keys(META).filter(t=>Q.some(q=>q.t===t)).concat([...new Set(Q.map(q=>q.t))].filter(t=>!META[t]));
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const stats=()=>L('pdr_stats3',{});
const mark=(id,ok)=>{const s=stats(),r=s[id]||{ok:0,bad:0};r[ok?'ok':'bad']++;r.last=ok;s[id]=r;S('pdr_stats3',s);const d=new Date().toISOString().slice(0,10),h=L('pdr_days',{});h[d]=(h[d]||0)+1;S('pdr_days',h)};
const streak=()=>{const h=L('pdr_days',{});let n=0,d=new Date();if(!h[d.toISOString().slice(0,10)])d.setDate(d.getDate()-1);while(h[d.toISOString().slice(0,10)]){n++;d.setDate(d.getDate()-1)}return n};
document.documentElement.dataset.theme=L('pdr_theme',matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light');
const toggleTheme=()=>{const t=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=t;S('pdr_theme',t);const b=$('#th');if(b)b.textContent=t==='dark'?'☀️':'🌙'};
const topicStat=t=>{const l=Q.filter(q=>q.t===t),s=stats();return{n:l.length,d:l.filter(q=>s[q.id]).length,ok:l.filter(q=>s[q.id]&&s[q.id].last).length}};
const sv=(k,px)=>window.signSvg(k,px);
let timer=null;const stopT=()=>{clearInterval(timer);timer=null;window.onkeydown=null};
const isSign=q=>q.k&&q.k.startsWith('sg'),isMark=q=>q.k&&q.k.startsWith('mk'),isScene=q=>q.k&&q.k.startsWith('sc');

function home(){stopT();scrollTo(0,0);const s=stats(),all=Object.values(s),done=all.length,okc=all.filter(v=>v.last).length,wrong=all.filter(v=>v.last===false).length,acc=done?Math.round(okc/done*100):0;
 const nS=Q.filter(isSign).length,nM=Q.filter(isMark).length,nC=Q.filter(isScene).length;
 app.innerHTML=`<div class="hero"><div class="row"><div><div class="logo">🚗 ПДР Тест</div><div class="tag">Підготовка до іспиту в ТСЦ · Україна</div></div><button class="theme" id="th">${document.documentElement.dataset.theme==='dark'?'☀️':'🌙'}</button></div>
 <div class="pic">${['stop','yield','main','speed:50','pedCross'].map(k=>sv(k)).join('')}</div></div>
 <div class="stats"><div class="stat"><b>${done}/${Q.length}</b><span>вивчено</span></div><div class="stat"><b>${acc}%</b><span>правильних</span></div><div class="stat"><b>${streak()}🔥</b><span>днів поспіль</span></div></div>
 <div class="grid"><button class="tile main" data-a="exam"><span class="ic">⏱</span><div><b>Іспит як у ТСЦ</b><small>${C.EXAM_QUESTIONS} питань · ${C.EXAM_MINUTES} хв · до ${C.EXAM_MAX_ERRORS} помилок</small></div></button>
 <div class="grid g2"><button class="tile" data-a="rand"><span class="ic" style="background:#dbeafe">🎲</span><b>Тренування</b><small>Випадкові питання</small></button>
 <button class="tile" data-a="mist"><span class="ic" style="background:#fee2e2">❗</span><b>Мої помилки</b><small>${wrong?wrong+' для повторення':'Поки порожньо'}</small></button></div>
  <button class="tile" data-a="ref"><div class="row"><div><b>📖 Довідник знаків і розмітки</b><small>Усі знаки з поясненнями — для швидкого вивчення</small></div><span style="font-size:22px">›</span></div></button>
 <button class="tile" data-a="new"><div class="row"><div><b>🆕 Нові питання</b><small>${Q.length-done} ще не бачили</small></div><span style="font-size:22px">›</span></div></button></div>
 <h2>Теми <small>${TOPICS.length}</small></h2><div class="grid">${TOPICS.map((t,i)=>{const x=topicStat(t),[ic,c]=meta(t);return`<button class="topic" data-t="${i}"><span class="ti" style="background:${c}22">${ic}</span><div class="nm"><b>${esc(t)}</b><div class="pbar"><i style="width:${x.d/x.n*100}%"></i></div></div><small>${x.ok}/${x.n}</small></button>`}).join('')}</div>
 <p class="foot">Навчальний застосунок, не є офіційним матеріалом МВС України.<br>Питання складені за змістом ПДР — звіряйтесь із чинною редакцією.<br><a href="#" id="rs" style="color:inherit">Скинути прогрес</a></p>`;
 $('#th').onclick=toggleTheme;
 $('#rs').onclick=e=>{e.preventDefault();if(confirm('Скинути весь прогрес?')){localStorage.removeItem('pdr_stats3');localStorage.removeItem('pdr_days');home()}};
 app.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>run(shuffle(Q.filter(q=>q.t===TOPICS[b.dataset.t])),{mode:'train',title:TOPICS[b.dataset.t]}));
 app.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{const a=b.dataset.a,s=stats();
  if(a==='exam')run(shuffle(Q).slice(0,C.EXAM_QUESTIONS),{mode:'exam',end:Date.now()+C.EXAM_MINUTES*60000,title:'Іспит'});
  if(a==='rand')run(shuffle(Q).slice(0,20),{mode:'train',title:'Тренування'});
  if(a==='mist'){const l=Q.filter(q=>s[q.id]&&s[q.id].last===false);l.length?run(shuffle(l),{mode:'train',title:'Мої помилки'}):alert('Помилок для повторення немає 🎉')}
  if(a==='new'){const l=Q.filter(q=>!s[q.id]);l.length?run(shuffle(l).slice(0,20),{mode:'train',title:'Нові питання'}):alert('Ви бачили всі питання 🎉')}
  if(a==='signs')run(shuffle(Q.filter(isSign)).slice(0,30),{mode:'train',title:'Знаки'});
  if(a==='marks')run(shuffle(Q.filter(isMark)),{mode:'train',title:'Розмітка'});
  if(a==='scenes')run(shuffle(Q.filter(isScene)).slice(0,30),{mode:'train',title:'Хто проїде першим'});
  if(a==='ref')reference()})}

function reference(){const G=window.SIGN_GROUPS,S=window.SIGNS;
 app.innerHTML=`<div class="wrap2" style="padding-top:14px"><div class="row" style="margin-bottom:6px"><button class="btn ghost sm" id="x">← Меню</button><b>Довідник</b><span></span></div>
 ${Object.keys(G).map(g=>`<h2>${G[g]}</h2><div class="ref">${Object.keys(S).filter(k=>S[k][0]===g).map(k=>`<button data-k="${k}">${sv(k)}<span>${esc(S[k][1])}</span></button>`).join('')}</div>`).join('')}
 <h2>Дорожня розмітка</h2><div class="ref">${Object.keys(window.MARKS).map(k=>`<button data-m="${k}"><div class="mark" style="margin:0">${window.MARKS[k][2]}</div><span>${esc(window.MARKS[k][0])}</span></button>`).join('')}</div></div>`;
 $('#x').onclick=home;scrollTo(0,0);
 const modal=(img,t,e)=>{const m=document.createElement('div');m.className='modal';m.innerHTML=`<div class="card">${img}<h3>${esc(t)}</h3><p>${esc(e)}</p><button class="btn" id="c">Закрити</button></div>`;document.body.appendChild(m);m.onclick=ev=>{if(ev.target===m||ev.target.id==='c')m.remove()}};
 app.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>modal(window.signImg(b.dataset.k),S[b.dataset.k][1],S[b.dataset.k][2]));
 app.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>modal(window.markImg(b.dataset.m),window.MARKS[b.dataset.m][0],window.MARKS[b.dataset.m][1]))}

function run(list,o){stopT();let i=0,bad=0,ok=0;const wrongs=[],exam=o.mode==='exam';
 const step=()=>{ if(i>=list.length||(exam&&bad>C.EXAM_MAX_ERRORS))return finish();
  const q=list[i],opts=shuffle(q.o.map((t,k)=>({t,c:k===0})));scrollTo(0,0);
  app.innerHTML=`<div class="wrap2"><div class="row" style="margin:14px 0 8px"><button class="btn ghost sm" id="x">← Меню</button><b>${esc(o.title)}</b><span class="mut timer" id="tm">${i+1}/${list.length}</span></div>
  <div class="pbar" style="margin-bottom:14px"><i style="width:${i/list.length*100}%"></i></div>
  <div class="card"><span class="chip">${meta(q.t)[0]} ${esc(q.t)}</span><div style="height:10px"></div>${q.img||''}<h3>${esc(q.q)}</h3>
  ${opts.map((p,k)=>`<button class="opt" data-k="${k}"><span class="k">${k+1}</span><span>${esc(p.t)}</span></button>`).join('')}<div id="ex"></div></div></div>`;
  $('#x').onclick=()=>{if(!exam||confirm('Перервати іспит?')){stopT();home()}};
  let locked=false;const pick=k=>{if(locked)return;locked=true;const p=opts[k];mark(q.id,p.c);p.c?ok++:(bad++,wrongs.push({q,chosen:p.t}));
   if(exam){i++;return step()}
   const bs=app.querySelectorAll('.opt');bs.forEach((x,j)=>{if(opts[j].c)x.classList.add('ok')});if(!p.c)bs[k].classList.add('bad');
   $('#ex').innerHTML=`<div class="exp">${p.c?'✅ <b>Правильно.</b> ':'❌ <b>Неправильно.</b> '}${esc(q.e)}</div><p><button class="btn" id="nx">Далі →</button></p>`;
   $('#nx').onclick=()=>{i++;step()};$('#nx').scrollIntoView({block:'nearest',behavior:'smooth'})};
  app.querySelectorAll('.opt').forEach(b=>b.onclick=()=>pick(+b.dataset.k));
  window.onkeydown=e=>{const n=+e.key;if(n>=1&&n<=opts.length&&!locked)pick(n-1);else if((e.key==='Enter'||e.key===' ')&&locked&&$('#nx')){e.preventDefault();$('#nx').click()}};};
 const finish=()=>{stopT();const pass=exam&&bad<=C.EXAM_MAX_ERRORS&&i>=list.length;
  app.innerHTML=`<div class="wrap2" style="padding-top:20px"><div class="card center"><div class="big ${exam?(pass?'pass':'fail'):''}">${exam?(pass?'✅ Склали':'❌ Не склали'):ok+' / '+list.length}</div>
  <p>Правильних: <b>${ok}</b> · Помилок: <b>${bad}</b>${exam?` · дозволено: ${C.EXAM_MAX_ERRORS}`:''}</p><button class="btn" id="h">На головну</button></div>
  ${wrongs.length?`<h2>Розбір помилок</h2><div class="card">${wrongs.map(w=>`<div class="rev">${w.q.img||''}<b>${esc(w.q.q)}</b><br><small>Ваша відповідь: ${esc(w.chosen)}</small><br>✅ ${esc(w.q.o[0])}<br><small>${esc(w.q.e)}</small></div>`).join('')}</div>`:''}</div>`;$('#h').onclick=home;scrollTo(0,0)};
 if(exam){timer=setInterval(()=>{const t=Math.max(0,o.end-Date.now()),e=$('#tm');if(e){e.textContent='⏱ '+(t/60000|0)+':'+String((t/1000|0)%60).padStart(2,'0');e.classList.toggle('low',t<120000)}if(t<=0){i=list.length;finish()}},500)}
 step()}
home();
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
})();
