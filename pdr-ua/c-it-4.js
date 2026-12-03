// Знаки для Італії: використовуємо малюнки з каталогу SIGNS (форми знаків за Віденською конвенцією збігаються).
(()=>{const I=window.PACKS.it,S=window.SIGNS||{};
const TOP={warn:'Знаки: попереджувальні',prio:'Знаки: пріоритет і заборони',ban:'Знаки: пріоритет і заборони',must:'Знаки: наказові та інформаційні',info:'Знаки: наказові та інформаційні'};
const GRP={warn:['Знаки небезпеки','Segnali di pericolo'],prio:['Знаки пріоритету','Segnali di precedenza'],ban:['Заборонні знаки','Segnali di divieto'],must:['Наказові знаки','Segnali di obbligo'],info:['Інформаційні знаки','Segnali di indicazione']};
// [ключ, назва італійською, пояснення італійською]
const D=[
['warn','Altri pericoli','Segnala un pericolo non indicato da altri segnali.'],['curveR','Curva a destra','Avverte di una curva pericolosa a destra.'],['curveL','Curva a sinistra','Avverte di una curva pericolosa a sinistra.'],
['curves','Doppia curva','Avverte di curve successive.'],['down','Discesa pericolosa','Avverte di una discesa ripida.'],['up','Salita ripida','Avverte di una salita ripida.'],
['slippery','Strada sdrucciolevole','Avverte di fondo con scarsa aderenza.'],['bumps','Strada deformata','Avverte di dossi o avvallamenti.'],['narrow','Strettoia','Avverte del restringimento della carreggiata.'],
['children','Bambini','Avverte della possibile presenza di bambini.'],['works','Lavori','Avverte di lavori in corso.'],['pedWarn','Attraversamento pedonale','Avverte della presenza di strisce pedonali.'],
['tlight','Semaforo','Avverte della presenza di un impianto semaforico.'],['rwBar','Passaggio a livello con barriere','Avverte di un passaggio a livello protetto da barriere.'],['twoway','Doppio senso di circolazione','Avverte che la strada diventa a doppio senso.'],
['roundW','Intersezione con circolazione rotatoria','Avverte di una rotatoria.'],['cross','Intersezione a livello','Avverte di un incrocio con altre strade.'],
['stop','Fermarsi e dare precedenza (STOP)','Obbliga a fermarsi e a dare precedenza.'],['yield','Dare precedenza','Obbliga a dare precedenza ai veicoli sulla strada principale.'],['main','Strada con diritto di precedenza','Indica che si ha la precedenza agli incroci.'],['endmain','Fine del diritto di precedenza','Cessa la precedenza: valgono le regole generali.'],
['noentry','Divieto di accesso','Vieta l’accesso ai veicoli.'],['novehicles','Divieto di transito','Vieta il transito a tutti i veicoli.'],['nostop','Divieto di fermata','Vieta fermata e sosta.'],['noparking','Divieto di sosta','Vieta la sosta; la fermata è consentita.'],
['noovertake','Divieto di sorpasso','Vieta di sorpassare i veicoli a motore.'],['endnoovertake','Fine del divieto di sorpasso','Il sorpasso è di nuovo consentito.'],['noleft','Divieto di svolta a sinistra','Vieta la svolta a sinistra.'],['noright','Divieto di svolta a destra','Vieta la svolta a destra.'],['nouturn','Divieto di inversione del senso di marcia','Vieta l’inversione a U.'],
['noped','Transito vietato ai pedoni','Vieta il passaggio ai pedoni.'],['nobike','Transito vietato ai velocipedi','Vieta il passaggio alle biciclette.'],['endall','Fine di tutte le prescrizioni','Cessano i divieti e i limiti precedenti.'],
['speed:30','Limite massimo di velocità 30 km/h','Non si deve superare 30 km/h.'],['speed:50','Limite massimo di velocità 50 km/h','Non si deve superare 50 km/h.'],['speed:70','Limite massimo di velocità 70 km/h','Non si deve superare 70 km/h.'],
['minspeed:30','Limite minimo di velocità 30 km/h','Non si deve procedere a velocità inferiore.'],
['straight','Direzione obbligatoria diritto','Si deve proseguire dritto.'],['right','Direzione obbligatoria a destra','Si deve svoltare a destra.'],['left','Direzione obbligatoria a sinistra','Si deve svoltare a sinistra.'],
['straightRight','Direzioni consentite: diritto e destra','Si può andare dritto o a destra.'],['straightLeft','Direzioni consentite: diritto e sinistra','Si può andare dritto o a sinistra.'],['roundabout','Circolazione rotatoria','Obbliga a percorrere la rotatoria nel senso indicato.'],
['bikePath','Pista ciclabile','Percorso riservato alle biciclette.'],['pedPath','Percorso pedonale','Percorso riservato ai pedoni.'],
['parking','Parcheggio','Indica un’area di parcheggio.'],['fuel','Rifornimento carburante','Indica un distributore di carburante.'],['busStop','Fermata autobus','Indica una fermata di autobus.']];
const grp=k=>S[k]&&S[k][0];
const L=D.filter(d=>S[d[0]]);
// кожне питання: правильна назва + 3 неправильні з тієї ж групи
let seed=7;const rnd=()=>{seed=(seed*1103515245+12345)>>>0;return seed/4294967296};
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=(rnd()*(i+1))|0;[a[i],a[j]]=[a[j],a[i]]}return a};
L.forEach(d=>{const g=grp(d[0]),pool=L.filter(x=>grp(x[0])===g&&x[0]!==d[0]);const other=L.filter(x=>grp(x[0])!==g&&x[0]!==d[0]);
 const w=shuf(pool).slice(0,3);while(w.length<3)w.push(shuf(other)[0]);
 const uk=[S[d[0]][1],...w.map(x=>S[x[0]][1]) ],it=[d[1],...w.map(x=>x[1])];
 I.G(TOP[g],[['Що означає цей знак?',uk,('Італійською: «'+d[1]+'». '+(S[d[0]][2]||'').replace(/Знак\s*[\d.]+\s*(\([^)]*\))?\s*:?\s*/g,'')), d[0], ['Che cosa significa questo segnale?',it,d[2]]]]);
 // унікальність: додаємо ключ у текст, щоб не дедуплікувалось
});
})();
