// Профілі країн для «Практика: живі ситуації». refs — лише статті, звірені з офіційними текстами у цьому проєкті (інші поля порожні → показується лише назва закону).
(()=>{
const left7={7:'Поверніть праворуч на перехресті (у країні лівосторонній рух: дорога дзеркальна). Увімкніть правий покажчик заздалегідь і дайте дорогу зустрічному транспорту.'};
const left7t={7:'Правий поворот у лівосторонньому русі перетинає зустрічну смугу: поступіться зустрічним, що їдуть прямо чи повертають ліворуч.'};
const S={};
const D=(c,o)=>S[c]=Object.assign({code:c,town:50,school:30,home:20,unit:'км/год',uf:1,left:false,skip:[],refs:{}},o);
D('de',{law:'StVO',refs:{light:'§ 37 Abs. 2 StVO',ped:'§ 26 StVO',equal:'§ 8 Abs. 1 StVO',stop:'§ 8 Abs. 2 StVO',rail:'§ 19 StVO',speed:'§ 3 Abs. 3 StVO',left:'§ 9 Abs. 4 StVO'}});
D('at',{law:'StVO 1960',refs:{light:'§ 38 StVO',ped:'§ 9 Abs. 2 StVO',equal:'§ 19 Abs. 1 StVO',stop:'§ 19 Abs. 4 StVO',speed:'§ 20 Abs. 2 StVO',left:'§ 19 Abs. 5 StVO'}});
D('ch',{law:'VRV / SVG',refs:{ped:'Art. 6 Abs. 1 VRV',stop:'Art. 15 Abs. 2 VRV',speed:'Art. 4a Abs. 1 VRV'}});
D('nl',{law:'RVV 1990',refs:{light:'art. 68 RVV 1990',ped:'art. 49 lid 2 RVV 1990',equal:'art. 15 lid 1 RVV 1990',rail:'art. 15a lid 1 RVV 1990',speed:'art. 20 RVV 1990',left:'art. 18 lid 2 RVV 1990'}});
D('be',{law:'Code de la route / Wegverkeerswet (Бельгія)'});
D('fr',{law:'Code de la route',refs:{light:'R. 412-30, R. 412-31',stop:'R. 415-6',speed:'R. 413-3'}});
D('it',{law:'Codice della Strada',refs:{light:'art. 146 c. 3',ped:'art. 191 c. 1',rail:'art. 147',speed:'art. 142 c. 1'}});
D('es',{law:'Reglamento General de Circulación',refs:{stop:'art. 56 RGC',speed:'art. 50 RGC'}});
D('pt',{law:'Código da Estrada',refs:{equal:'art. 30.º n.º 1',rail:'art. 67.º',left:'art. 44.º'}});
D('pl',{law:'Prawo o ruchu drogowym',refs:{light:'art. 5 ust. 3',ped:'art. 13 ust. 1a',rail:'art. 28',speed:'art. 20 ust. 1',left:'art. 25 ust. 1'}});
D('cs',{law:'zákon č. 361/2000 Sb.',refs:{stop:'§ 22 odst. 4',speed:'§ 18 odst. 4'}});
D('sk',{law:'zákon č. 8/2009 Z. z.',refs:{ped:'§ 4 ods. 1 písm. f',equal:'§ 20 ods. 2',stop:'§ 20 ods. 1',rail:'§ 28',speed:'§ 16 ods. 4'}});
D('hu',{law:'KRESZ (1/1975 KPM–BM)',refs:{light:'9. § (1) a',ped:'43. § (1)',equal:'28. § (1)',stop:'12. § (1) b',speed:'26. § (1)'}});
D('ro',{law:'OUG 195/2002',refs:{ped:'art. 72 alin. (2)',equal:'art. 57 alin. (1)',rail:'art. 60 alin. (2)',speed:'art. 49 alin. (1)'}});
D('bg',{law:'ЗДвП (Закон за движението по пътищата)',refs:{equal:'чл. 48',stop:'чл. 50, ал. 1',rail:'чл. 51–52',speed:'чл. 21',left:'чл. 37, ал. 1'}});
D('hr',{law:'Zakon o sigurnosti prometa na cestama',refs:{light:'čl. 59',ped:'čl. 134',equal:'čl. 57 st. 1',stop:'čl. 57 st. 4',rail:'čl. 136–137',speed:'čl. 53 st. 1',left:'čl. 57 st. 2'}});
D('si',{law:'Zakon o pravilih cestnega prometa (Словенія)'});
D('gr',{law:'Κώδικας Οδικής Κυκλοφορίας (ν. 5209/2025)',refs:{speed:'άρθρο 20 (50 км/год на двосторонніх вулицях; на інших вулицях у населеному пункті — 30)'}});
D('se',{law:'Trafikförordningen',refs:{light:'2 kap. 2 §',ped:'3 kap. 61 §',equal:'3 kap. 18 §',stop:'3 kap. 19 §',rail:'2 kap. 7 §',speed:'3 kap. 15 §',left:'3 kap. 24 §'}});
D('no',{law:'Trafikkreglene',refs:{rail:'§ 10 nr. 2'}});
D('dk',{law:'Færdselsloven',refs:{equal:'§ 26 stk. 4',stop:'§ 26 stk. 2',rail:'§ 5 stk. 1',speed:'§ 42 stk. 1'}});
D('fi',{law:'Tieliikennelaki (729/2018)',refs:{speed:'9 §',left:'24 § 1 mom. 3 k.'}});
D('ee',{law:'Liiklusseadus',refs:{light:'§ 58',ped:'§ 35 lg 4',stop:'§ 57 lg 1',rail:'§ 59',speed:'§ 15 lg 1'}});
D('lv',{law:'Ceļu satiksmes noteikumi (MK nr. 279)',refs:{light:'p. 53–54',ped:'p. 145',equal:'p. 133',stop:'p. 132',rail:'p. 153–155',speed:'p. 101',left:'p. 136'}});
D('lt',{law:'Kelių eismo taisyklės (Литва)'});
D('md',{law:'Regulamentul circulației rutiere (Молдова)'});
D('gb',{law:'The Highway Code (Велика Британія)',unit:'mph',uf:0.6214,town:30,school:20,home:20,left:true,skip:[3],refs:{stop:'Rule 171'},tasks:left7,tips:left7t,titles:{7:'Правий поворот'},
 refsNote:'Швидкості в милях за годину (mph): 30 mph у населеному пункті, 20 mph біля шкіл.'});
D('us',{law:'State driver handbook',unit:'mph',uf:0.6214,town:30,school:25,home:25,skip:[15,20,23,43,44],refsNote:'Швидкості в милях за годину (mph). Точні норми залежать від штату.'});
D('ie',{law:'Rules of the Road (Ірландія)',left:true,skip:[3],tasks:left7,tips:left7t,titles:{7:'Правий поворот'}});
// Житлова зона та автобус від зупинки, звірено з офіційними текстами (грудень 2026):
// walk — швидкість пішохода; okHome / okBus — норму підтверджено, без позначки гра показує «ще не звірено».
for(const c of ['de','at','se','no','hr'])Object.assign(S[c],{walk:true,home:10,okHome:true});
S.nl.home=15;S.dk.home=15;
for(const c of ['nl','ch','fr','pl','cs','sk','hu','bg','fi','ee','lv'])S[c].okHome=true;
for(const c of ['de','at','ch','nl','fr','es','pl','cs','sk','hu','bg','hr','se','no','dk','fi','ee','lv','gb'])S[c].okBus=true;
window.SIM=S;
})();
