// Прибирає дублікати питань у пакетах країн: (1) однаковий текст, картинка і правильна відповідь;
// (2) те саме питання, лише по-іншому сформульоване (збіг слів ≥80%, однакові числа і відповідь, без картинки).
(()=>{const n=s=>String(s||'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const tok=q=>new Set(n(q.q).split(' ').filter(x=>x.length>2||/\d/.test(x))),dg=s=>[...s].filter(x=>/\d/.test(x)).sort().join(',');
Object.values(window.PACKS||{}).forEach(p=>{if(!p||!p.questions)return;const seen=new Set();
 let qs=p.questions.filter(q=>{const k=n(q.q)+'||'+n((q.o||[])[0])+'||'+(q.img||'');if(seen.has(k))return false;seen.add(k);return true});
 const keep=[],T=new Map();
 for(const q of qs){if(q.img){keep.push(q);continue}
  const A=tok(q),o=n((q.o||[])[0]);let dup=false;
  if(A.size>=4)for(const [B,ob] of T){if(ob!==o||B.size<4||dg(A)!==dg(B))continue;let i=0;for(const x of A)if(B.has(x))i++;if(i/(A.size+B.size-i)>=0.8){dup=true;break}}
  if(!dup){keep.push(q);T.set(A,o)}}
 p.questions=keep})})();
