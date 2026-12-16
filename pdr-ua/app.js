(()=>{
let Q=window.QUESTIONS,C=window.CONFIG;const app=document.getElementById('app'),$=s=>document.querySelector(s);
const L=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},S=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
const hash=s=>{let h=5381;for(const c of s)h=(h*33^c.charCodeAt(0))>>>0;return h.toString(36)};
const P=window.PACKS;P.ua=Object.assign(P.ua||{},{code:'ua',name:'Україна',flag:'🇺🇦',questions:window.QUESTIONS,cfg:window.CONFIG,meta:{},note:'',full:true});
Object.values(P).forEach(p=>p.questions.forEach(q=>q.id=hash(q.q+'|'+(q.k||''))));
// Країна: адреса (rulemo.com/fr) → збережений вибір → часовий пояс пристрою → мова браузера. Жодних запитів про місцезнаходження.
const SLUG={cs:'cz'},UNSLUG={cz:'cs',uk:'gb',el:'gr'};
const TZ={Kyiv:'ua',Kiev:'ua',Uzhgorod:'ua',Zaporozhye:'ua',Simferopol:'ua',Berlin:'de',Busingen:'de',Paris:'fr',Rome:'it',Madrid:'es',Canary:'es',Ceuta:'es',Warsaw:'pl',London:'gb',Belfast:'gb',New_York:'us',Chicago:'us',Denver:'us',Los_Angeles:'us',Phoenix:'us',Detroit:'us',Anchorage:'us',Honolulu:'us',Boise:'us',Amsterdam:'nl',Prague:'cs',Bucharest:'ro',Lisbon:'pt',Madeira:'pt',Azores:'pt',Vienna:'at',Zurich:'ch',Brussels:'be',Dublin:'ie',Chisinau:'md',Stockholm:'se',Oslo:'no',Copenhagen:'dk',Helsinki:'fi',Bratislava:'sk',Budapest:'hu',Athens:'gr',Sofia:'bg',Zagreb:'hr',Vilnius:'lt',Riga:'lv',Tallinn:'ee',Ljubljana:'si'};
const LANGS=(navigator.languages&&navigator.languages.length?navigator.languages:[navigator.language||'']).map(l=>String(l).toLowerCase());
const fromPath=()=>{const m=(location.pathname||'').match(/^\/([a-z]{2,4})\/?$/i);if(!m)return null;const c=m[1].toLowerCase(),r=UNSLUG[c]||c;return P[r]?r:null};
const detect=()=>{let z='';try{z=Intl.DateTimeFormat().resolvedOptions().timeZone||''}catch(e){}const t=TZ[z.split('/').pop()];if(t&&P[t])return t;
 for(const l of LANGS){const reg=(l.split('-')[1]||''),r=UNSLUG[reg]||reg;if(reg&&P[r])return r}
 const first=(LANGS[0]||'').split('-')[0],byLang={uk:'ua',ru:'ua',de:'de',fr:'fr',it:'it',es:'es',pt:'pt',pl:'pl',nl:'nl',cs:'cs',sk:'sk',hu:'hu',ro:'ro',bg:'bg',hr:'hr',sl:'si',el:'gr',sv:'se',nb:'no',no:'no',da:'dk',fi:'fi',et:'ee',lv:'lv',lt:'lt',en:'gb'}[first];return byLang&&P[byLang]?byLang:'ua'};
let cc=window.QCC||fromPath()||L('pdr_country',null)||detect();if(!P[cc])cc='ua';
// показуємо адресу країни, лише якщо сервер справді її відкриває (інакше оновлення сторінки дало б помилку)
let canPath=!!fromPath();
const syncUrl=()=>{if(!canPath||!/^https?:$/.test(location.protocol))return;const u='/'+(SLUG[cc]||cc)+'/';if(location.pathname!==u)history.replaceState(null,'',u+location.search)};
const META={'Загальні положення':['📘','#2563eb'],'Обов’язки водія':['🪪','#7c3aed'],'Швидкість і дистанція':['⚡','#f59e0b'],'Світлофори і регулювальник':['🚦','#16a34a'],
 'Знаки: попереджувальні':['⚠️','#ef4444'],'Знаки: пріоритет і заборони':['⛔','#dc2626'],'Знаки: наказові та інформаційні':['ℹ️','#0ea5e9'],'Розмітка':['🛣️','#64748b'],
 'Перехрестя':['✖️','#8b5cf6'],'Перехрестя: схеми':['🚙','#0891b2'],'Обгін і роз’їзд':['🏎️','#ea580c'],'Маневрування':['↪️','#0d9488'],'Зупинка і стоянка':['🅿️','#2563eb'],
 'Пішоходи і велосипедисти':['🚶','#16a34a'],'Залізничні переїзди':['🚆','#b45309'],'Світло і сигнали':['💡','#eab308'],'Буксирування і перевезення':['🚛','#475569'],
 'ДТП і перша допомога':['🚑','#e11d48'],'Безпека руху і техніка водіння':['🛡️','#059669'],'Технічний стан і документи':['🔧','#6366f1'],'Автомагістраль і особливі умови':['🏔️','#0369a1'],'Розташування на дорозі і сигнали':['🧭','#0d9488'],'Навчальна їзда, житлові зони, тварини':['🏡','#65a30d'],'Основи безпечного водіння':['🧠','#7c3aed']};
const UK={logo:'ПДР Тест',tag_ua:'Підготовка до іспиту в ТСЦ',tag:'Теорія водійського іспиту',examU:'Іспит як у ТСЦ',examT:'Іспит (теорія)',examS:'{n} питань · {m} хв · до {e} помилок',learned:'вивчено',correct:'правильних',streak:'днів поспіль',
 train:'Тренування',trainS:'Випадкові питання',mist:'Мої помилки',mistNone:'Поки порожньо',mistN:'{n} для повторення',newQ:'Нові питання',newS:'{n} ще не бачили',topics:'Теми',reset:'Скинути прогрес',resetQ:'Скинути весь прогрес?',
 noMist:'Помилок для повторення немає 🎉',noNew:'Ви бачили всі питання 🎉',menu:'← Меню',next:'Далі →',ok:'Правильно.',bad:'Неправильно.',exit:'← Вийти',examTitle:'Іспит',qOf:'Питання {i} з {n}',
 answered:'Відповідено: {a} з {n}. Можна повертатися до будь-якого питання.',back:'← Назад',fin:'Завершити іспит',unans:'Є невідповідені питання ({n}). Завершити іспит?',abort:'Перервати іспит? Результат не збережеться.',abortT:'Перервати іспит?',
 passE:'Іспит складено',failE:'Іспит не складено',rightN:'Правильних',errN:'Помилок',allowed:'допускається не більше {e}',allowedS:'дозволено: {e}',review:'Розбір помилок',yours:'Ваша відповідь',noAns:'— без відповіді —',home:'На головну',
 chooseC:'Оберіть країну',close:'Закрити',soon:'скоро',qcount:'{n} питань',foot_ua:'Навчальний застосунок, не є офіційним матеріалом МВС України.<br>Питання складені за змістом ПДР — звіряйтесь із чинною редакцією.',
 foot:'Навчальний застосунок, не є офіційним матеріалом. Питання складені за змістом місцевих правил — звіряйтесь із чинною редакцією.',country:'Країна',lang:'Мова'};
let lang='uk';const T=(k,o)=>{let s=((lang!=='uk'&&P[cc].ui&&P[cc].ui[k])||UK[k]||k);for(const x in o)s=s.replace('{'+x+'}',o[x]);return s};
const tn=t=>lang!=='uk'&&P[cc].topicsLoc&&P[cc].topicsLoc[t]||t;
const baseQ=()=>P[cc].questions;
const applyLang=()=>{const p=P[cc];if(lang!=='uk'&&!p.questions.some(x=>x.loc))lang='uk';
 Q=lang==='uk'?p.questions:p.questions.filter(x=>x.loc).map(x=>Object.assign({},x,{q:x.loc[0],o:x.loc[1],e:x.loc[2]}));document.documentElement.lang=lang==='uk'?'uk':(p.lc||'en')};
let TOPICS=[];const meta=t=>(P[cc].meta[t])||META[t]||['📗','#2563eb'];
const setCountry=c=>{cc=c;S('pdr_country',c);const saved=L('pdr_lang_'+c,null),isUk=LANGS.some(l=>l==='uk'||l.startsWith('uk-'));lang=c==='ua'?'uk':'loc';applyLang();syncUrl();C=P[c].cfg;const M=Object.assign({},META,P[c].meta);TOPICS=Object.keys(M).filter(t=>Q.some(q=>q.t===t)).concat([...new Set(Q.map(q=>q.t))].filter(t=>!M[t]))};setCountry(cc);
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

function pickCountry(){const m=document.createElement('div');m.className='modal';const ready=c=>window.QFILES?window.QFILES.count[c]!=null:!!P[c];
 m.innerHTML=`<div class="card" style="text-align:left"><h3 style="text-align:center">${T('chooseC')}</h3><div class="cl">${window.COUNTRIES.map(([c,f,n])=>`<button class="cb2 ${c===cc?'cur':''}" data-c="${c}" ${ready(c)?'':'disabled'}>${f} <b>${n}</b>${ready(c)?`<small>${T('qcount',{n:window.QFILES?window.QFILES.count[c]:P[c].questions.length})}</small>`:`<small>${T('soon')}</small>`}</button>`).join('')}</div><button class="btn" id="c">${T('close')}</button></div>`;
 document.body.appendChild(m);m.onclick=e=>{if(e.target===m||e.target.id==='c')m.remove()};
 m.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{const c=b.dataset.c;m.remove();if(!window.QFILES||c===window.QCC){setCountry(c);home();return}
  // іншу країну довантажуємо перезавантаженням сторінки
  S('pdr_country',c);if(canPath)location.href='/'+(SLUG[c]||c)+'/'+location.search;else location.reload()})}
const ua0=()=>cc==='ua';
const uiLang=()=>lang!=='uk'?(P[cc].lc||'en'):'uk';
const locked=()=>!window.PAY.premium();
const freeIds=()=>new Set(window.PAY.free(Q).map(q=>q.id));
const HGT={uk:['Rulemo Game','Старт на підйомі: 100 рівнів','Rulemo Parking','Паркування з кермом: 100 рівнів'],en:['Rulemo Game','Hill-start driving: 100 levels','Rulemo Parking','Parking with a steering wheel: 100 levels'],de:['Rulemo Game','Anfahren am Berg: 100 Level','Rulemo Parking','Einparken mit Lenkrad: 100 Level'],fr:['Rulemo Game','Démarrage en côte : 100 niveaux','Rulemo Parking','Stationnement au volant : 100 niveaux'],es:['Rulemo Game','Arranque en cuesta: 100 niveles','Rulemo Parking','Aparcamiento con volante: 100 niveles'],pl:['Rulemo Game','Ruszanie pod górę: 100 poziomów','Rulemo Parking','Parkowanie z kierownicą: 100 poziomów']};
const HG=i=>(HGT[uiLang()]||HGT.en)[i];
function home(){stopT();window.PAY.lang(uiLang());document.title=`Rulemo — ${lang!=='uk'&&P[cc].nameLoc||P[cc].name}: ${T(cc==='ua'?'tag_ua':'tag')}`;const X=(window.PRX&&(window.PRX[lang!=='uk'?P[cc].lc:'uk']||window.PRX.uk));const simL=lang!=='uk'&&window.PRL?window.PRL[P[cc].lc]:null;scrollTo(0,0);const s=stats(),all=Q.map(q=>s[q.id]).filter(Boolean),done=all.length,okc=all.filter(v=>v.last).length,wrong=all.filter(v=>v.last===false).length,acc=done?Math.round(okc/done*100):0,pk=P[cc],ua=!!pk.full;
 const nS=Q.filter(isSign).length,nM=Q.filter(isMark).length,nC=Q.filter(isScene).length;
 app.innerHTML=`<a href="/game.html" id="gbar" style="display:flex;align-items:center;gap:10px;margin:10px 0 8px;padding:10px 14px;border-radius:16px;background:linear-gradient(135deg,#0891b2,#6366f1 55%,#c026d3);color:#fff;text-decoration:none;font-weight:800;box-shadow:0 6px 20px rgba(99,102,241,.35)"><span style="font-size:22px">🎮</span><span style="flex:1;line-height:1.2">${esc(HG(0))}<small style="display:block;font-weight:600;opacity:.9;font-size:12px">${esc(HG(1))}</small></span><span style="font-size:20px">›</span></a><a href="/parking.html" id="pbar" style="display:flex;align-items:center;gap:10px;margin:0 0 14px;padding:10px 14px;border-radius:16px;background:linear-gradient(135deg,#059669,#0891b2 55%,#2563eb);color:#fff;text-decoration:none;font-weight:800;box-shadow:0 6px 20px rgba(99,102,241,.35)"><span style="font-size:22px">🅿️</span><span style="flex:1;line-height:1.2">${esc(HG(2))}<small style="display:block;font-weight:600;opacity:.9;font-size:12px">${esc(HG(3))}</small></span><span style="font-size:20px">›</span></a><div class="hero"><div class="row"><div><div class="logo"><img src="icon.svg" alt="" width="34" height="34">Rulemo</div><div class="tag">${ua?T('tag_ua'):T('tag')} · ${lang!=='uk'&&pk.nameLoc||pk.name}</div></div><div style="display:flex;gap:8px"><button class="theme" id="ct" title="${T('country')}">${pk.flag}</button>${false?`<button class="theme" id="lg" title="${T('lang')}">${lang==='uk'?pk.lcLabel:'UA'}</button>`:''}<button class="theme" id="th">${document.documentElement.dataset.theme==='dark'?'☀️':'🌙'}</button></div></div>
 <div class="pic">${(cc.startsWith('us')?['us_stop','us_yield','us_ped','us_speed']:['stop','yield','main','speed:50'].concat(ua?['pedCross']:[])).map(k=>sv(k)).join('')}</div></div>
 <div class="stats"><div class="stat"><b>${done}/${Q.length}</b><span>${T('learned')}</span></div><div class="stat"><b>${acc}%</b><span>${T('correct')}</span></div><div class="stat"><b>${streak()}🔥</b><span>${T('streak')}</span></div></div>
 <div class="grid">${[['theory','📚',X.theory,X.thSub,'#7c3aed,#4f46e5'],['sim','🎮',X.practice,X.prSub,'#16a34a,#0891b2'],['exam','⏱',X.thExam,T('examS',{n:C.EXAM_QUESTIONS,m:C.EXAM_MINUTES,e:C.EXAM_MAX_ERRORS}),'#2563eb,#7c3aed'],['drive','🚗',X.drExam,X.drSub,'#ea580c,#db2777']].map(([k,ic,n,d,g])=>`<button class="tile main" data-a="${k}" style="background:linear-gradient(135deg,${g})"><span class="ic">${ic}</span><div><b>${esc(n)}${locked()&&k==='drive'?' 🔒':''}</b><small>${esc(d)}</small></div></button>`).join('')}</div>
 ${locked()?`<button class="btn" data-a="buy" style="margin-top:12px">🔓 ${esc(window.PAY.t().title)}</button>`:''}
 <p class="foot">${ua?T('foot_ua'):esc((lang!=='uk'&&pk.noteLoc)||pk.note)+'<br>'+T('foot')}<br><a href="#" id="rs" style="color:inherit">${T('reset')}</a><br><span class="legal">${(lang==='uk'?[['pricing','Ціни'],['terms','Умови'],['privacy','Конфіденційність'],['refunds','Повернення']]:[['pricing','Pricing'],['terms','Terms'],['privacy','Privacy'],['refunds','Refunds']]).map(([p,n])=>`<a href="/${p}.html${lang==='uk'?'#uk':''}">${n}</a>`).join(' · ')} · <a href="mailto:support@rulemo.com">support@rulemo.com</a></span></p>`;
 $('#th').onclick=toggleTheme;$('#ct').onclick=pickCountry;if($('#lg'))$('#lg').onclick=()=>{S('pdr_lang_'+cc,lang==='uk'?'loc':'uk');setCountry(cc);home()};
 $('#rs').onclick=e=>{e.preventDefault();if(confirm(T('resetQ'))){localStorage.removeItem('pdr_stats3');localStorage.removeItem('pdr_days');home()}};
 bind()}



// обробники кнопок (головна й теорія)
function bind(){
 app.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>run(shuffle(Q.filter(q=>q.t===TOPICS[b.dataset.t])),{mode:'train',title:tn(TOPICS[b.dataset.t])}));
 app.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{const a=b.dataset.a,s=stats();
  if(a==='exam')run(shuffle(Q).slice(0,C.EXAM_QUESTIONS),{mode:'exam',end:Date.now()+C.EXAM_MINUTES*60000,title:T('examTitle')});
  if(a==='buy')window.PAY.open();
  if(a==='game')location.href='/game.html';
  if(a==='sim')openSim(false);
  if(a==='drive')openSim(true);
  if(a==='theory')theory();
  if(a==='rand')run(shuffle(Q).slice(0,20),{mode:'train',title:T('train')});
  if(a==='mist'){const l=Q.filter(q=>s[q.id]&&s[q.id].last===false);l.length?run(shuffle(l),{mode:'train',title:T('mist')}):alert(T('noMist'))}
  if(a==='new'){const l=Q.filter(q=>!s[q.id]);l.length?run(shuffle(l).slice(0,20),{mode:'train',title:T('newQ')}):alert(T('noNew'))}
  if(a==='signs')run(shuffle(Q.filter(isSign)).slice(0,30),{mode:'train',title:'Знаки'});
  if(a==='marks')run(shuffle(Q.filter(isMark)),{mode:'train',title:'Розмітка'});
  if(a==='scenes')run(shuffle(Q.filter(isScene)).slice(0,30),{mode:'train',title:'Хто проїде першим'});
  if(a==='ref')reference()})
}

// Теорія: тести за темами та режими тренування
function theory(){stopT();scrollTo(0,0);const X=window.PRX[lang!=='uk'?P[cc].lc:'uk']||window.PRX.uk,s=stats(),done=Q.filter(q=>s[q.id]).length,wrong=Q.filter(q=>s[q.id]&&s[q.id].last===false).length,ua=!!P[cc].full;
 app.innerHTML=`<div class="wrap2"><div class="row" style="margin:14px 0 8px"><button class="btn ghost sm" id="bk">← ${esc(window.PRL?(window.PRL[lang!=='uk'?P[cc].lc:'uk']||window.PRL.uk).u.menu:'Меню')}</button><b>📚 ${esc(X.theory)}</b><span></span></div>
 <div class="grid g2"><button class="tile" data-a="rand"><span class="ic" style="background:#dbeafe">🎲</span><b>${T('train')}</b><small>${T('trainS')}</small></button>
 <button class="tile" data-a="mist"><span class="ic" style="background:#fee2e2">❗</span><b>${T('mist')}</b><small>${wrong?T('mistN',{n:wrong}):T('mistNone')}</small></button></div>
 <div class="grid">${ua?`<button class="tile" data-a="ref"><div class="row"><div><b>📖 Довідник знаків і розмітки</b><small>Усі знаки з поясненнями — для швидкого вивчення</small></div><span style="font-size:22px">›</span></div></button>`:''}
 <button class="tile" data-a="new"><div class="row"><div><b>🆕 ${T('newQ')}</b><small>${T('newS',{n:Q.length-done})}</small></div><span style="font-size:22px">›</span></div></button></div>
 <h2>${T('topics')} <small>${TOPICS.length}</small></h2><div class="grid">${TOPICS.map((t,i)=>{const x=topicStat(t),[ic,c]=meta(t);return`<button class="topic" data-t="${i}"><span class="ti" style="background:${c}22">${ic}</span><div class="nm"><b>${esc(tn(t))}</b><div class="pbar"><i style="width:${x.d/x.n*100}%"></i></div></div><small>${x.ok}/${x.n}</small></button>`}).join('')}</div></div>`;
 $('#bk').onclick=home;bind()}
// запуск практики / практичного іспиту
function openSim(exam){stopT();scrollTo(0,0);const cd=(window.COUNTRIES||[]).find(x=>x[0]===cc)||[];
 const prof=ua0()?null:Object.assign({name:cd[2]||'',flag:cd[1]||''},(window.SIM||{})[cc]||{code:cc,law:'ПДР країни'});
 const o=ua0()?{lang:'uk'}:{lang:P[cc].lc};
 o.locked=what=>locked()&&!(typeof what==='number'&&window.PAY.cfg.freeLevels.includes(what));o.paywall=()=>{window.PAY.lang(o.lang==='uk'?'uk':(P[cc].lc||'en'));window.PAY.open()};
 o.exam=exam;if(exam&&ua0())o.extra={label:'🚦 Маршрут із рішеннями (знаки, хто перший)',run:()=>startRoute()};
 window.startSim(app,home,prof,o)}

// Практика: маршрут із рішеннями (навчальна оцінка, не офіційні критерії ТСЦ)
function startRoute(){stopT();if(locked())return window.PAY.open();const P=window.ROUTE_POOL||[],pick=(g,n)=>shuffle(P.filter(x=>x.g===g)).slice(0,n);
 const steps=shuffle([...pick('scene',4),...pick('sign',4),...pick('custom',4)]),N=steps.length;let i=0,minor=0,grave=0;const log=[];
 const step=()=>{if(i>=N)return end();const s=steps[i],opts=shuffle(s.o.map((t,k)=>({t,c:k===0})));scrollTo(0,0);
  app.innerHTML=`<div class="wrap2"><div class="row" style="margin:14px 0 8px"><button class="btn ghost sm" id="x">← Вийти</button><b>🚦 Маршрут</b><span class="mut timer">${i+1}/${N}</span></div>
  <div class="pbar" style="margin-bottom:14px"><i style="width:${i/N*100}%"></i></div>
  <div class="card"><div class="mut" style="font-size:13px;margin-bottom:6px">Ситуація ${i+1} · помилок: ${minor+grave}${grave?` (грубих: ${grave})`:''}</div>${s.img||''}<h3>${esc(s.q)}</h3>
  ${opts.map((p,k)=>`<button class="opt" data-k="${k}"><span class="k">${k+1}</span><span>${esc(p.t)}</span></button>`).join('')}<div id="ex"></div></div></div>`;
  $('#x').onclick=()=>{if(confirm('Вийти з маршруту?'))home()};
  let lock=false;app.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{if(lock)return;lock=true;const k=+b.dataset.k,p=opts[k];
   const bs=app.querySelectorAll('.opt');bs.forEach((x,j)=>{if(opts[j].c)x.classList.add('ok')});if(!p.c){bs[k].classList.add('bad');if(s.grave)grave++;else minor++;log.push({s,chosen:p.t})}
   $('#ex').innerHTML=`<div class="exp">${p.c?'✅ <b>Вірно.</b> ':(s.grave?'⛔ <b>Груба помилка.</b> ':'❌ <b>Помилка.</b> ')}${esc(s.e)}</div><p><button class="btn" id="nx">${i<N-1?'Далі по маршруту →':'Завершити маршрут'}</button></p>`;
   $('#nx').onclick=()=>{i++;step()};$('#nx').scrollIntoView({block:'nearest',behavior:'smooth'})})};
 const end=()=>{const pass=grave===0&&minor<=2;
  app.innerHTML=`<div class="wrap2" style="padding-top:20px"><div class="card center"><div class="big ${pass?'pass':'fail'}">${pass?'✅ Маршрут пройдено':'❌ Маршрут не пройдено'}</div>
  <p>Помилок: <b>${minor+grave}</b> · з них грубих: <b>${grave}</b><br><small class="mut">Навчальна оцінка: пройдено, якщо немає грубих помилок і не більше двох звичайних. Це не офіційні критерії практичного іспиту.</small></p>
  <button class="btn" id="again">Новий маршрут</button><p></p><button class="btn ghost" id="h">На головну</button></div>
  ${log.length?`<h2>${T('review')}</h2><div class="card">${log.map(w=>`<div class="rev">${w.s.img||''}<b>${esc(w.s.q)}</b><br><small>${T('yours')}: ${esc(w.chosen)}</small><br>✅ ${esc(w.s.o[0])}<br><small>${esc(w.s.e)}</small></div>`).join('')}</div>`:''}</div>`;
  $('#h').onclick=home;$('#again').onclick=startRoute;scrollTo(0,0)};
 step()}

function reference(){const G=window.SIGN_GROUPS,S=window.SIGNS;
 app.innerHTML=`<div class="wrap2" style="padding-top:14px"><div class="row" style="margin-bottom:6px"><button class="btn ghost sm" id="x">← Меню</button><b>Довідник</b><span></span></div>
 ${Object.keys(G).map(g=>`<h2>${G[g]}</h2><div class="ref">${Object.keys(S).filter(k=>S[k][0]===g&&cc.startsWith('us')===k.startsWith('us_')).map(k=>`<button data-k="${k}">${sv(k)}<span>${esc(S[k][1])}</span></button>`).join('')}</div>`).join('')}
 <h2>Дорожня розмітка</h2><div class="ref">${Object.keys(window.MARKS).map(k=>`<button data-m="${k}"><div class="mark" style="margin:0">${window.MARKS[k][2]}</div><span>${esc(window.MARKS[k][0])}</span></button>`).join('')}</div></div>`;
 $('#x').onclick=home;scrollTo(0,0);
 const modal=(img,t,e)=>{const m=document.createElement('div');m.className='modal';m.innerHTML=`<div class="card">${img}<h3>${esc(t)}</h3><p>${esc(e)}</p><button class="btn" id="c">Закрити</button></div>`;document.body.appendChild(m);m.onclick=ev=>{if(ev.target===m||ev.target.id==='c')m.remove()}};
 app.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>modal(window.signImg(b.dataset.k),S[b.dataset.k][1],S[b.dataset.k][2]));
 app.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>modal(window.markImg(b.dataset.m),window.MARKS[b.dataset.m][0],window.MARKS[b.dataset.m][1]))}

function run(list,o){
 if(locked()){if(o.mode==='exam'){if(L('pdr_freeexam',0))return window.PAY.open();S('pdr_freeexam',1)}else{const f=freeIds();list=list.filter(q=>f.has(q.id));if(!list.length)return window.PAY.open()}}if(o.mode==='exam')return runExam(list,o);stopT();let i=0,bad=0,ok=0;const wrongs=[],exam=false;
 const step=()=>{ if(i>=list.length||(exam&&bad>C.EXAM_MAX_ERRORS))return finish();
  const q=list[i],opts=shuffle(q.o.map((t,k)=>({t,c:k===0})));scrollTo(0,0);
  app.innerHTML=`<div class="wrap2"><div class="row" style="margin:14px 0 8px"><button class="btn ghost sm" id="x">${T('menu')}</button><b>${esc(o.title)}</b><span class="mut timer" id="tm">${i+1}/${list.length}</span></div>
  <div class="pbar" style="margin-bottom:14px"><i style="width:${i/list.length*100}%"></i></div>
  <div class="card"><span class="chip">${meta(q.t)[0]} ${esc(tn(q.t))}</span>${q.v?` <span class="chip" style="background:#16a34a22;color:#16a34a">✓ ${lang==='uk'?'перевірено за офіційним текстом':'✓'}</span>`:''}<div style="height:10px"></div>${q.img||''}<h3>${esc(q.q)}</h3>
  ${opts.map((p,k)=>`<button class="opt" data-k="${k}"><span class="k">${k+1}</span><span>${esc(p.t)}</span></button>`).join('')}<div id="ex"></div></div></div>`;
  $('#x').onclick=()=>{if(!exam||confirm(T('abortT'))){stopT();home()}};
  let locked=false;const pick=k=>{if(locked)return;locked=true;const p=opts[k];mark(q.id,p.c);p.c?ok++:(bad++,wrongs.push({q,chosen:p.t}));
   if(exam){i++;return step()}
   const bs=app.querySelectorAll('.opt');bs.forEach((x,j)=>{if(opts[j].c)x.classList.add('ok')});if(!p.c)bs[k].classList.add('bad');
   $('#ex').innerHTML=`<div class="exp">${p.c?'✅ <b>'+T('ok')+'</b> ':'❌ <b>'+T('bad')+'</b> '}${esc(q.e)}</div><p><button class="btn" id="nx">${T('next')}</button></p>`;
   $('#nx').onclick=()=>{i++;step()};$('#nx').scrollIntoView({block:'nearest',behavior:'smooth'})};
  app.querySelectorAll('.opt').forEach(b=>b.onclick=()=>pick(+b.dataset.k));
  window.onkeydown=e=>{const n=+e.key;if(n>=1&&n<=opts.length&&!locked)pick(n-1);else if((e.key==='Enter'||e.key===' ')&&locked&&$('#nx')){e.preventDefault();$('#nx').click()}};};
 const finish=()=>{stopT();const pass=exam&&bad<=C.EXAM_MAX_ERRORS&&i>=list.length;
  app.innerHTML=`<div class="wrap2" style="padding-top:20px"><div class="card center"><div class="big ${exam?(pass?'pass':'fail'):''}">${exam?(pass?'✅ '+T('passE'):'❌ '+T('failE')):ok+' / '+list.length}</div>
  <p>${T('rightN')}: <b>${ok}</b> · ${T('errN')}: <b>${bad}</b>${exam?` · ${T('allowedS',{e:C.EXAM_MAX_ERRORS})}`:''}</p><button class="btn" id="h">${T('home')}</button></div>
  ${wrongs.length?`<h2>${T('review')}</h2><div class="card">${wrongs.map(w=>`<div class="rev">${w.q.img||''}<b>${esc(w.q.q)}</b><br><small>${T('yours')}: ${esc(w.chosen)}</small><br>✅ ${esc(w.q.o[0])}<br><small>${esc(w.q.e)}</small></div>`).join('')}</div>`:''}</div>`;$('#h').onclick=home;scrollTo(0,0)};
 if(exam){timer=setInterval(()=>{const t=Math.max(0,o.end-Date.now()),e=$('#tm');if(e){e.textContent='⏱ '+(t/60000|0)+':'+String((t/1000|0)%60).padStart(2,'0');e.classList.toggle('low',t<120000)}if(t<=0){i=list.length;finish()}},500)}
 step()}


// Іспит у стилі ТСЦ: карта питань, вільний перехід, 3 варіанти, результат у кінці
function runExam(list,o){stopT();const N=list.length,Q3=list.map(q=>{const w=shuffle(q.o.slice(1)).slice(0,2);return{q,opts:shuffle([{t:q.o[0],c:true},...w.map(t=>({t,c:false}))]),ans:-1}});let cur=0,fb=L('pdr_examfb',1)!==0;
 const answered=()=>Q3.filter(x=>x.ans>=0).length;
 const draw=()=>{const x=Q3[cur],q=x.q;scrollTo(0,0);
  app.innerHTML=`<div class="wrap2"><div class="row" style="margin:14px 0 10px"><button class="btn ghost sm" id="x">${T('exit')}</button><b>${T('examTitle')}</b><span class="timer" id="tm">⏱</span></div>
  <label class="mut" style="display:flex;gap:8px;align-items:center;font-size:13px;margin:0 0 10px"><input type="checkbox" id="fb" ${fb?'checked':''}> ${lang==='uk'?'Показувати правильну відповідь одразу':'Show the correct answer right away'}</label>
  <div class="navg">${Q3.map((y,i)=>`<button class="nv ${i===cur?'cur':''} ${y.ans>=0?(fb?(y.opts[y.ans].c?'good':'wrong'):'done'):''}" data-i="${i}">${i+1}</button>`).join('')}</div>
  <div class="card"><div class="mut" style="font-size:13px;margin-bottom:6px">${T('qOf',{i:cur+1,n:N})} · ${esc(tn(q.t))}</div>${q.img||''}<h3>${esc(q.q)}</h3>
  ${x.opts.map((p,k)=>`<button class="opt ${fb&&x.ans>=0?(p.c?'ok':(x.ans===k?'bad':'')):(x.ans===k?'sel':'')}" data-k="${k}"><span class="k">${x.ans===k?'●':k+1}</span><span>${esc(p.t)}</span></button>`).join('')}
  ${fb&&x.ans>=0?`<div class="exp">${x.opts[x.ans].c?'✅ <b>'+T('ok')+'</b> ':'❌ <b>'+T('bad')+'</b> '}${esc(q.e)}</div>`:''}</div>
  <div class="row" style="margin-top:14px;gap:10px"><button class="btn ghost" id="pv" ${cur===0?'disabled':''}>${T('back')}</button>${cur<N-1?`<button class="btn" id="nx">${T('next')}</button>`:`<button class="btn" id="fin">${T('fin')}</button>`}</div>
  <p class="mut center" style="font-size:13px;margin-top:10px">${T('answered',{a:answered(),n:N})}</p></div>`;
  $('#x').onclick=()=>{if(confirm(T('abort'))){stopT();home()}};
  app.querySelectorAll('.nv').forEach(b=>b.onclick=()=>{cur=+b.dataset.i;draw()});
  app.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{if(fb&&x.ans>=0)return;x.ans=+b.dataset.k;if(!fb&&cur<N-1){cur++}draw()});
  $('#fb').onchange=e=>{fb=e.target.checked;S('pdr_examfb',fb?1:0);draw()};
  $('#pv').onclick=()=>{if(cur>0){cur--;draw()}};
  const nx=$('#nx');if(nx)nx.onclick=()=>{cur++;draw()};
  const fin=$('#fin');if(fin)fin.onclick=()=>{const left=N-answered();if(left&&!confirm(T('unans',{n:left})))return;finish()};
  tick()};
 const tick=()=>{const e=$('#tm');if(!e)return;const t=Math.max(0,o.end-Date.now());e.textContent='⏱ '+(t/60000|0)+':'+String((t/1000|0)%60).padStart(2,'0');e.classList.toggle('low',t<120000)};
 const finish=()=>{stopT();let ok=0,bad=0;const wrongs=[];Q3.forEach(x=>{const good=x.ans>=0&&x.opts[x.ans].c;mark(x.q.id,good);if(good)ok++;else{bad++;wrongs.push({q:x.q,chosen:x.ans>=0?x.opts[x.ans].t:T('noAns')})}});
  const pass=bad<=C.EXAM_MAX_ERRORS;
  app.innerHTML=`<div class="wrap2" style="padding-top:20px"><div class="card center"><div class="big ${pass?'pass':'fail'}">${pass?'✅ '+T('passE'):'❌ '+T('failE')}</div>
  <p>${T('rightN')}: <b>${ok}</b> / ${N} · ${T('errN')}: <b>${bad}</b> (${T('allowed',{e:C.EXAM_MAX_ERRORS})})</p><button class="btn" id="h">${T('home')}</button></div>
  ${wrongs.length?`<h2>${T('review')}</h2><div class="card">${wrongs.map(w=>`<div class="rev">${w.q.img||''}<b>${esc(w.q.q)}</b><br><small>${T('yours')}: ${esc(w.chosen)}</small><br>✅ ${esc(w.q.o[0])}<br><small>${esc(w.q.e)}</small></div>`).join('')}</div>`:''}</div>`;$('#h').onclick=home;scrollTo(0,0)};
 timer=setInterval(()=>{if(Math.max(0,o.end-Date.now())<=0){finish()}else tick()},500);
 draw()}
home();
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
// перевіряємо, чи сервер відкриває адреси країн (правило Rewrite на хостингу)
if(!canPath&&/^https?:$/.test(location.protocol)&&location.pathname==='/')fetch('/'+(SLUG[cc]||cc),{method:'HEAD',cache:'no-store'}).then(r=>{if(r.ok){canPath=true;syncUrl()}}).catch(()=>{});
window.PAY.init({lang:uiLang(),redraw:home});
})();
