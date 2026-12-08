// Завантажувач: визначає країну і підключає лише її файли (список у files.js).
(()=>{const F=window.QFILES,C=F.count;
const L=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}};
const SLUG={cs:'cz'},UNSLUG={cz:'cs',uk:'gb',el:'gr'};
const TZ={Kyiv:'ua',Kiev:'ua',Uzhgorod:'ua',Zaporozhye:'ua',Simferopol:'ua',Berlin:'de',Busingen:'de',Paris:'fr',Rome:'it',Madrid:'es',Canary:'es',Ceuta:'es',Warsaw:'pl',London:'gb',Belfast:'gb',New_York:'us',Chicago:'us',Denver:'us',Los_Angeles:'us',Phoenix:'us',Detroit:'us',Anchorage:'us',Honolulu:'us',Boise:'us',Amsterdam:'nl',Prague:'cs',Bucharest:'ro',Lisbon:'pt',Madeira:'pt',Azores:'pt',Vienna:'at',Zurich:'ch',Brussels:'be',Dublin:'ie',Chisinau:'md',Stockholm:'se',Oslo:'no',Copenhagen:'dk',Helsinki:'fi',Bratislava:'sk',Budapest:'hu',Athens:'gr',Sofia:'bg',Zagreb:'hr',Vilnius:'lt',Riga:'lv',Tallinn:'ee',Ljubljana:'si'};
const LANGS=(navigator.languages&&navigator.languages.length?navigator.languages:[navigator.language||'']).map(l=>String(l).toLowerCase());
const fromPath=()=>{const m=(location.pathname||'').match(/^\/([a-z]{2,4})\/?$/i);if(!m)return null;const c=m[1].toLowerCase(),r=UNSLUG[c]||c;return C[r]!=null?r:null};
const detect=()=>{let z='';try{z=Intl.DateTimeFormat().resolvedOptions().timeZone||''}catch(e){}const t=TZ[z.split('/').pop()];if(t&&C[t]!=null)return t;
 for(const l of LANGS){const reg=(l.split('-')[1]||''),r=UNSLUG[reg]||reg;if(reg&&C[r]!=null)return r}
 const first=(LANGS[0]||'').split('-')[0],byLang={uk:'ua',ru:'ua',de:'de',fr:'fr',it:'it',es:'es',pt:'pt',pl:'pl',nl:'nl',cs:'cs',sk:'sk',hu:'hu',ro:'ro',bg:'bg',hr:'hr',sl:'si',el:'gr',sv:'se',nb:'no',no:'no',da:'dk',fi:'fi',et:'ee',lv:'lv',lt:'lt',en:'gb'}[first];return byLang&&C[byLang]!=null?byLang:'ua'};
let cc=fromPath()||L('pdr_country')||detect();if(C[cc]==null)cc='ua';window.QCC=cc;
const need=new Set(F.common.concat(F.per[cc]));
const add=(src,done)=>{const s=document.createElement('script');s.src=(location.pathname.split('/').length>2?'/':'')+src;s.async=false;if(done)s.onload=done;
 s.onerror=()=>{const a=document.getElementById('app');if(a&&!a.dataset.err){a.dataset.err=1;a.innerHTML='<p style="padding:24px;text-align:center">⚠️ <a href="">↻</a></p>'}};document.body.appendChild(s)};
add('packs.js',()=>{for(const c of F.stubs[cc])window.mkPack(c,{topicsLoc:{},ui:{},meta:{}});
 for(const f of F.order){if(f==='packs.js'||!need.has(f))continue;
  if(f==='pay.js')add('drop.js');
  add(f)}});
})();
