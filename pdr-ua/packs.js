// Пакети країн. Кожен файл c-xx.js створює пакет через mkPack і додає питання через p.G(тема,[...]).
// Формат питання той самий, що в q-core.js: [питання,[ПРАВИЛЬНА,хибна,хибна,хибна],пояснення,ключ знака?]
window.PACKS={};
window.COUNTRIES=[ // порядок = пріоритет запуску; ready виставляється, коли пакет завантажено
 ['ua','🇺🇦','Україна'],['de','🇩🇪','Німеччина'],['fr','🇫🇷','Франція'],['it','🇮🇹','Італія'],['es','🇪🇸','Іспанія'],['pl','🇵🇱','Польща'],
 ['gb','🇬🇧','Велика Британія'],['us','🇺🇸','США'],['nl','🇳🇱','Нідерланди'],['cs','🇨🇿','Чехія'],['ro','🇷🇴','Румунія'],['pt','🇵🇹','Португалія'],['at','🇦🇹','Австрія'],
 ['ch','🇨🇭','Швейцарія'],['be','🇧🇪','Бельгія'],['se','🇸🇪','Швеція'],['no','🇳🇴','Норвегія'],['dk','🇩🇰','Данія'],['fi','🇫🇮','Фінляндія'],
 ['ie','🇮🇪','Ірландія'],['gr','🇬🇷','Греція'],['hu','🇭🇺','Угорщина'],['sk','🇸🇰','Словаччина'],['bg','🇧🇬','Болгарія'],['hr','🇭🇷','Хорватія'],
 ['lt','🇱🇹','Литва'],['lv','🇱🇻','Латвія'],['ee','🇪🇪','Естонія'],['si','🇸🇮','Словенія'],['md','🇲🇩','Молдова']];
window.mkPack=(code,o)=>{const p=window.PACKS[code]=Object.assign({code,questions:[],cfg:{EXAM_QUESTIONS:30,EXAM_MINUTES:30,EXAM_MAX_ERRORS:3},meta:{},note:''},o);
 p.G=(topic,list)=>list.forEach(x=>{const k=x[3]||'';if(p.questions.some(y=>y.q===x[0]&&(y.k||'')===k))return;
  p.questions.push({t:topic,q:x[0],o:x[1],e:x[2],img:x[3]&&window.signImg?window.signImg(x[3]):'',k:k||undefined,loc:x[4]||undefined})});
 p.TF=(topic,list,lbl)=>{lbl=lbl||{uk:['Вірно','Невірно'],loc:['Vero','Falso']};p.G(topic,list.map(([u,l,v,eu,el])=>{const a=v?0:1;
  return['Чи вірно, що '+u+'?',[lbl.uk[a],lbl.uk[1-a]],eu,null,[l,[lbl.loc[a],lbl.loc[1-a]],el]]}))};
 return p};
window.mkTL=(p,arr)=>{if(arr.length!==p.questions.length)console.warn('TL mismatch',p.code,arr.length,p.questions.length);arr.forEach((x,i)=>{if(p.questions[i])p.questions[i].loc=x})};

// Видалення питань пакета за шаблоном (для виправлень після перевірки за офіційним текстом)
window.dropQ=(code,re)=>{const p=window.PACKS[code];if(p)p.questions=p.questions.filter(q=>!re.test(q.q+' '+(q.loc?q.loc[0]:'')))};
// Перевірені питання: R(код,мітки)(тема,[[uk,loc,v,реф],...]) додає пояснення «за офіційним джерелом»
window.mkVer=(code,lbl,src)=>(t,l)=>{const P=window.PACKS[code],n0=P.questions.length;P.TF(t,l.map(([u,x,v,r])=>[u,x,v,'Перевірено за офіційним текстом: '+r+'.',r+' ('+src+')']),lbl);P.questions.slice(n0).forEach(q=>q.v=1)};
