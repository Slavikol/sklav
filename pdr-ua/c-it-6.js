// Схеми перехресть для Італії: правила пріоритету (праворуч, головна/другорядна, лівий поворот) однакові, тож беремо ті самі малюнки й переклад шаблонів.
(()=>{const I=window.PACKS.it,src=(window.QUESTIONS||[]).filter(q=>q.k&&q.k.startsWith('sc'));if(!src.length)return;
const COL={'Червоний':'Rosso','Синій':'Blu','Жовтий':'Giallo','Зелений':'Verde'},ADJ={'червоним':'rossa','синім':'blu','жовтим':'gialla','зеленим':'verde'};
const ORD={'Першим':'Per primo','Другим':'Per secondo','Третім':'Per terzo','Четвертим':'Per quarto'};
const tr=s=>{let r=s;
 r=r.replace(/Ви керуєте (\S+) автомобілем\. Яким за чергою ви проїдете перехрестя\?/,(m,a)=>`Guidi l’auto ${ADJ[a]}. In che ordine attraversi l’incrocio?`)
  .replace(/Ви керуєте (\S+) автомобілем\. Ваші дії на цьому перехресті\?/,(m,a)=>`Guidi l’auto ${ADJ[a]}. Come ti comporti?`)
  .replace('Позначено головну та другорядну дороги. ','Sono indicate la strada principale e quella secondaria. ')
  .replace('Який автомобіль проїде перехрестя першим?','Quale auto attraversa per prima l’incrocio?')
  .replace('Вкажіть правильну послідовність проїзду перехрестя.','Indica l’ordine corretto di passaggio nell’incrocio.');
 for(const k in COL)r=r.split(k).join(COL[k]);
 return r};
const to=o=>{if(ORD[o])return ORD[o];
 const m={'Обидва одночасно':'Entrambe contemporaneamente','Той, що їде швидше':'Quella più veloce','Одночасно з іншим автомобілем':'Insieme a un’altra auto','Порядок не визначений правилами':'Le regole non stabiliscono l’ordine'};
 if(m[o])return m[o];let r=o;for(const k in COL)r=r.split(k).join(COL[k]);return r};
const te=e=>e.replace('На рівнозначному перехресті дайте дорогу транспорту, що наближається праворуч («перешкода справа»).','Agli incroci tra strade equivalenti si dà la precedenza ai veicoli che provengono da destra.')
 .replace('Повертаючи ліворуч, дайте дорогу зустрічному транспорту, що їде прямо чи праворуч.','Chi svolta a sinistra dà la precedenza ai veicoli contrapposti che vanno dritto o svoltano a destra.')
 .replace('Водій на другорядній дорозі дає дорогу транспорту на головній.','Chi è sulla strada secondaria dà la precedenza ai veicoli sulla strada principale.');
src.forEach(q=>{const loc=[tr(q.q),q.o.map(to),te(q.e)];
 I.questions.push({t:q.t,q:q.q,o:q.o,e:q.e,img:q.img,k:'it'+q.k,loc})});
I.topicsLoc['Перехрестя: схеми']='Incroci: schemi';
})();
