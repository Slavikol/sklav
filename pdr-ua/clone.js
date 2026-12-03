// Країни з тією ж мовою, що вже є: беремо перевірені за змістом питання з пакета-джерела, прибираючи ті, що залежать від країни (ліміти, документи, штрафи), і додаємо місцеві.
window.cloneCountry=(src,code,def,excl)=>{const S=window.PACKS[src];if(!S)return null;
 const p=window.mkPack(code,Object.assign({lc:S.lc,lcLabel:S.lcLabel,ui:S.ui,topicsLoc:Object.assign({},S.topicsLoc),meta:Object.assign({},S.meta)},def));
 S.questions.forEach(q=>{const txt=q.q+' '+q.o.join(' ')+' '+(q.loc?q.loc[0]+' '+q.loc[2]:'');if(excl.test(txt))return;
  p.questions.push(Object.assign({},q,{k:(q.k||'')+'@'+code}))});return p};
