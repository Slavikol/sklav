// Пакети країн. Кожен файл c-xx.js створює пакет через mkPack і додає питання через p.G(тема,[...]).
// Формат питання той самий, що в q-core.js: [питання,[ПРАВИЛЬНА,хибна,хибна,хибна],пояснення,ключ знака?]
window.PACKS={};
window.COUNTRIES=[ // порядок = пріоритет запуску; ready виставляється, коли пакет завантажено
 ['ua','🇺🇦','Україна'],['de','🇩🇪','Німеччина'],['fr','🇫🇷','Франція'],['it','🇮🇹','Італія'],['es','🇪🇸','Іспанія'],['pl','🇵🇱','Польща'],
 ['gb','🇬🇧','Велика Британія'],['nl','🇳🇱','Нідерланди'],['cz','🇨🇿','Чехія'],['ro','🇷🇴','Румунія'],['pt','🇵🇹','Португалія'],['at','🇦🇹','Австрія'],
 ['ch','🇨🇭','Швейцарія'],['be','🇧🇪','Бельгія'],['se','🇸🇪','Швеція'],['no','🇳🇴','Норвегія'],['dk','🇩🇰','Данія'],['fi','🇫🇮','Фінляндія'],
 ['ie','🇮🇪','Ірландія'],['gr','🇬🇷','Греція'],['hu','🇭🇺','Угорщина'],['sk','🇸🇰','Словаччина'],['bg','🇧🇬','Болгарія'],['hr','🇭🇷','Хорватія'],
 ['lt','🇱🇹','Литва'],['lv','🇱🇻','Латвія'],['ee','🇪🇪','Естонія'],['si','🇸🇮','Словенія'],['md','🇲🇩','Молдова']];
window.mkPack=(code,o)=>{const p=window.PACKS[code]=Object.assign({code,questions:[],cfg:{EXAM_QUESTIONS:30,EXAM_MINUTES:30,EXAM_MAX_ERRORS:3},meta:{},note:''},o);
 p.G=(topic,list)=>list.forEach(x=>{if(p.questions.some(y=>y.q===x[0]))return;
  p.questions.push({t:topic,q:x[0],o:x[1],e:x[2],img:x[3]&&window.signImg?window.signImg(x[3]):'',loc:x[4]||undefined})});
 return p};
window.mkTL=(p,arr)=>{if(arr.length!==p.questions.length)console.warn('TL mismatch',p.code,arr.length,p.questions.length);arr.forEach((x,i)=>{if(p.questions[i])p.questions[i].loc=x})};
