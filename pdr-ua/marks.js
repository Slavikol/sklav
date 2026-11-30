// Дорожня розмітка: малюнки зверху (вертикальна дорога) та автопитання
(()=>{
const W='#fff',Y='#f5c518';
const road=g=>`<svg viewBox="0 0 120 140" aria-hidden="true"><rect width="120" height="140" fill="#6b9a52"/><rect x="18" width="84" height="140" fill="#4b5563"/>${g}</svg>`;
const ln=(x,c=W,w=2.6,dash='')=>`<line x1="${x}" y1="0" x2="${x}" y2="140" stroke="${c}" stroke-width="${w}" ${dash?`stroke-dasharray="${dash}"`:''}/>`;
const edges=(c=W,dash='')=>ln(23,c,2.2,dash)+ln(97,c,2.2,dash);
const car=(x,y,c='#2563eb')=>`<g transform="translate(${x} ${y})"><rect x="-7" y="-14" width="14" height="28" rx="4" fill="${c}"/><rect x="-4.5" y="-8" width="9" height="6" rx="1.5" fill="#cfe3ff"/></g>`;
const arr=(x,y,r)=>`<g transform="translate(${x} ${y}) rotate(${r})" fill="${W}"><rect x="-2.5" y="-4" width="5" height="22"/><path d="M0 -18l8 14h-16z"/></g>`;
const M={
 solid:['Суцільна лінія, що розділяє зустрічні потоки','Її перетин заборонено. Позначає межу між зустрічними смугами.',road(edges()+ln(60)+car(78,105))],
 dashed:['Переривчаста лінія, що розділяє зустрічні потоки','Її можна перетинати, якщо це безпечно (наприклад, для обгону).',road(edges()+ln(60,W,2.6,'14 10')+car(78,105))],
 double:['Подвійна суцільна лінія','Розділяє зустрічні потоки; перетин заборонено.',road(edges()+ln(57)+ln(63)+car(78,105))],
 solidDashed:['Суцільна й переривчаста лінії поруч','Перетинати можна лише тим, хто з боку переривчастої лінії.',road(edges()+ln(57)+ln(63,W,2.6,'12 9')+car(80,105))],
 edgeSolid:['Суцільна біла лінія вздовж краю проїзної частини','Позначає край проїзної частини.',road(edges()+ln(60,W,2.6,'14 10')+car(78,105))],
 edgeDashed:['Переривчаста біла лінія вздовж краю','Позначає край проїзної частини там, де допускається в’їзд на узбіччя (напр., до місця зупинки).',road(ln(23,W,2.4,'7 7')+ln(97,W,2.4,'7 7')+ln(60,W,2.6,'14 10')+car(78,105))],
 ySolid:['Жовта суцільна лінія біля краю дороги','Зупинка й стоянка заборонені.',road(ln(23)+ln(60,W,2.6,'14 10')+`<line x1="95" y1="0" x2="95" y2="140" stroke="${Y}" stroke-width="3.2"/>`+`<rect x="102" width="18" height="140" fill="#9aa3ad"/>`+car(78,105))],
 zebra:['Пішохідний перехід («зебра»)','Пішоходи мають перевагу; дайте їм дорогу.',road(edges()+ln(60,W,2.6,'14 10')+[0,1,2,3,4,5].map(i=>`<rect x="${24+i*13}" y="52" width="8" height="30" fill="${W}"/>`).join('')+car(78,120))],
 stopline:['Стоп-лінія','Тут потрібно зупинитись перед перехрестям або знаком «Стоп».',road(edges()+ln(60,W,2.6,'14 10')+`<rect x="62" y="48" width="35" height="5" fill="${W}"/>`+car(79,95))],
 giveway:['Лінія з трикутників («дати дорогу»)','Дайте дорогу транспорту на перехрещуваній дорозі, зупинка не обов’язкова.',road(edges()+ln(60,W,2.6,'14 10')+[0,1,2,3].map(i=>`<polygon points="${64+i*8.5},44 ${72+i*8.5},44 ${68+i*8.5},56" fill="${W}"/>`).join('')+car(79,95))],
 arrows:['Стрілки на смугах руху','Показують дозволені напрямки руху по смузі.',road(edges()+ln(60,W,2.6,'14 10')+arr(79,50,0)+arr(79,100,0))],
 hatch:['Косі лінії (острівець) на проїзній частині','Територія, на яку заїжджати заборонено.',road(edges()+ln(60,W,2.6,'14 10')+`<polygon points="30,30 52,30 52,110 30,110" fill="none" stroke="${W}" stroke-width="2"/>`+[0,1,2,3,4,5,6].map(i=>`<line x1="30" y1="${40+i*11}" x2="52" y2="${28+i*11}" stroke="${W}" stroke-width="2"/>`).join('')+car(79,100))],
 bike:['Смуга для велосипедистів','Рух ТЗ по цій смузі заборонено; вона призначена для велосипедистів.',road(edges()+ln(60,W,2.6,'14 10')+`<rect x="82" y="0" width="15" height="140" fill="#556b3f" opacity=".35"/><line x1="82" y1="0" x2="82" y2="140" stroke="${W}" stroke-width="2" stroke-dasharray="8 6"/><g transform="translate(89.5 70) scale(.14) translate(-50 -50)" fill="none" stroke="${W}" stroke-width="7"><circle cx="30" cy="62" r="18"/><circle cx="70" cy="62" r="18"/><path d="M30 62L46 36H62M46 36L56 62L70 62"/></g>`+car(40,100))]
};
window.MARKS=M;
window.markImg=k=>`<div class="mark">${M[k][2]}</div>`;
const keys=Object.keys(M);let n=0;
keys.forEach(k=>{const [name,meaning]=M[k];
 const w=[];for(let i=1;w.length<3;i++){const c=keys[(keys.indexOf(k)+i*3+n)%keys.length];if(c!==k&&!w.includes(M[c][1]))w.push(M[c][1])}
 n++;
 window.QUESTIONS.push({t:'Розмітка',q:'Що означає розмітка, зображена на малюнку?',o:[meaning,...w],e:`${name}. ${meaning}`,img:window.markImg(k),k:'mk-'+k});
 const nw=[];for(let i=1;nw.length<3;i++){const c=keys[(keys.indexOf(k)+i*2+n)%keys.length];if(c!==k&&!nw.includes(M[c][0]))nw.push(M[c][0])}
 window.QUESTIONS.push({t:'Розмітка',q:'Як називається ця розмітка?',o:[name,...nw],e:`${name}. ${meaning}`,img:window.markImg(k),k:'mkn-'+k});
});
})();
