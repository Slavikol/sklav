// Прибирає дублікати питань за списком, порахованим заздалегідь (tools/build_loader.js).
(()=>{const D=(window.QFILES||{}).drop||{},cc=window.QCC,p=window.PACKS&&window.PACKS[cc],d=D[cc];if(p&&d){const x=new Set(d);p.questions=p.questions.filter((q,i)=>!x.has(i))}delete window.PACKS.usca})();
