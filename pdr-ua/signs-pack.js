// Генератор питань про знаки для пакета країни: window.addSigns(код, текст питання місцевою, [[ключ, назва, пояснення],...])
window.addSigns=(code,qLoc,list)=>{const P=window.PACKS[code],S=window.SIGNS||{};if(!P)return;
 const TOP={warn:'Знаки: попереджувальні',prio:'Знаки: пріоритет і заборони',ban:'Знаки: пріоритет і заборони',must:'Знаки: наказові та інформаційні',info:'Знаки: наказові та інформаційні'};
 const L=list.filter(d=>S[d[0]]),grp=k=>S[k][0];let seed=code.charCodeAt(0)*131+code.charCodeAt(1);const rnd=()=>{seed=(seed*1103515245+12345)>>>0;return seed/4294967296};
 const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=(rnd()*(i+1))|0;[a[i],a[j]]=[a[j],a[i]]}return a};
 L.forEach(d=>{const g=grp(d[0]),pool=L.filter(x=>grp(x[0])===g&&x[0]!==d[0]),other=L.filter(x=>grp(x[0])!==g);
  const w=shuf(pool).slice(0,3);while(w.length<3)w.push(shuf(other)[0]);
  P.G(TOP[g],[['Що означає цей знак?',[S[d[0]][1],...w.map(x=>S[x[0]][1])],'«'+d[1]+'». '+(S[d[0]][2]||'').replace(/Знак\s*[\d.]+\s*(\([^)]*\))?\s*:?\s*/g,''),d[0],[qLoc,[d[1],...w.map(x=>x[1])],d[2]||d[1]]]])})};
