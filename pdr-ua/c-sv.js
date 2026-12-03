// Швеція: Trafikförordningen. Питання Sant/Falskt, кожне українською та шведською. Потрібна перевірка людиною.
(()=>{const S=window.mkPack('se',{name:'Швеція',flag:'🇸🇪',lc:'sv',lcLabel:'SV',nameLoc:'Sverige',
 cfg:{EXAM_QUESTIONS:65,EXAM_MINUTES:50,EXAM_MAX_ERRORS:13},
 note:'Теорія у Швеції (Trafikverket, B): 65 питань, 50 хвилин, потрібно щонайменше 52 правильних відповіді. Питання тут складені за змістом правил; офіційну базу уточнюйте в Trafikverket.',
 noteLoc:'Kunskapsprov B: 65 frågor, 50 minuter, minst 52 rätt. Inofficiellt studiehjälpmedel – kontrollera Trafikverkets regler.',
 meta:{'Алкоголь і випробувальний термін':['🍺','#b45309'],'Права та документи':['🪪','#7c3aed'],'Довкілля і економне водіння':['🌱','#16a34a']},
 topicsLoc:{'Швидкість і дистанція':'Hastighet och avstånd','Загальні положення':'Allmänna regler','Алкоголь і випробувальний термін':'Alkohol och nya förare','Права та документи':'Körkort och handlingar','Зупинка і стоянка':'Stannande och parkering','Обгін і роз’їзд':'Omkörning och möte','Світло і сигнали':'Ljus och signaler','Автомагістраль і особливі умови':'Motorväg och särskilda förhållanden','Пішоходи і велосипедисти':'Fotgängare och cyklister','ДТП і перша допомога':'Olyckor och första hjälp','Безпека руху і техніка водіння':'Säkerhet och körteknik','Технічний стан і документи':'Fordonets skick och försäkring','Перехрестя і пріоритет':'Företräde och korsningar','Світлофори і регулювальник':'Trafiksignaler och polis','Знаки: попереджувальні':'Varningsmärken','Знаки: пріоритет і заборони':'Väjnings- och förbudsmärken','Знаки: наказові та інформаційні':'Påbuds- och informationsmärken','Розмітка':'Vägmarkeringar','Ризик і поведінка':'Risk och beteende','Довкілля і економне водіння':'Miljö och sparsam körning'},
 ui:{logo:'Teoriprov',tag:'Teoriprov för körkort',examT:'Prov (teori)',examS:'{n} frågor · {m} min · högst {e} fel',learned:'inlärda',correct:'rätt',streak:'dagar i rad',train:'Träning',trainS:'Slumpade frågor',mist:'Mina fel',mistNone:'Tomt än så länge',mistN:'{n} att repetera',newQ:'Nya frågor',newS:'{n} ej sedda',topics:'Ämnen',reset:'Nollställ framsteg',resetQ:'Nollställa alla framsteg?',noMist:'Inga fel att repetera 🎉',noNew:'Du har sett alla frågor 🎉',menu:'← Meny',next:'Nästa →',ok:'Rätt.',bad:'Fel.',exit:'← Avsluta',examTitle:'Prov',qOf:'Fråga {i} av {n}',answered:'Besvarade: {a} av {n}. Du kan gå tillbaka till vilken fråga som helst.',back:'← Tillbaka',fin:'Avsluta provet',unans:'Det finns obesvarade frågor ({n}). Avsluta ändå?',abort:'Avbryta provet? Resultatet sparas inte.',abortT:'Avbryta provet?',passE:'Godkänd',failE:'Underkänd',rightN:'Rätt',errN:'Fel',allowed:'högst {e} tillåtna',allowedS:'tillåtna: {e}',review:'Genomgång av fel',yours:'Ditt svar',noAns:'— inget svar —',home:'Hem',chooseC:'Välj land',close:'Stäng',soon:'snart',qcount:'{n} frågor',foot:'Inofficiellt studiehjälpmedel.',country:'Land',lang:'Språk'}});
const LB={uk:['Вірно','Невірно'],loc:['Sant','Falskt']},T=(t,l)=>S.TF(t,l,LB);
window.addSigns('se','Vad betyder detta vägmärke?',[
['warn','Annan fara'],['curveR','Varning för kurva till höger'],['curveL','Varning för kurva till vänster'],['curves','Varning för flera kurvor'],['down','Varning för brant utförslut'],['up','Varning för brant uppförslut'],['slippery','Varning för hal väg'],['bumps','Varning för ojämn väg'],['narrow','Varning för avsmalnande väg'],['children','Varning för barn'],['works','Varning för vägarbete'],['pedWarn','Varning för övergångsställe'],['tlight','Varning för trafiksignal'],['rwBar','Varning för järnvägskorsning med bommar'],['twoway','Varning för mötande trafik'],['roundW','Varning för cirkulationsplats'],['cross','Varning för vägkorsning'],
['stop','Stopplikt'],['yield','Väjningsplikt'],['main','Huvudled'],['endmain','Huvudled upphör'],['noentry','Förbud mot infart'],['novehicles','Förbud mot trafik med fordon'],['nostop','Stoppförbud'],['noparking','Parkeringsförbud'],['noovertake','Omkörningsförbud'],['endnoovertake','Omkörningsförbud upphör'],['noleft','Förbud mot vänstersväng'],['noright','Förbud mot högersväng'],['nouturn','Förbud mot U-sväng'],['noped','Förbud mot trafik med gående'],['nobike','Förbud mot trafik med cykel'],['endall','Upphörande av alla förbud'],
['speed:30','Hastighetsbegränsning 30'],['speed:50','Hastighetsbegränsning 50'],['speed:70','Hastighetsbegränsning 70'],['straight','Påbjuden körriktning rakt fram'],['right','Påbjuden körriktning höger'],['left','Påbjuden körriktning vänster'],['roundabout','Påbjuden cirkulationsplats'],['bikePath','Cykelbana'],['pedPath','Gångbana'],['parking','Parkering'],['motorway','Motorväg'],['fuel','Bensinstation']]);
window.TR.se=window.TR.sv;window.addBank('se',['Sant.','Falskt.'],LB);
T('Швидкість і дистанція',[
["у населеному пункті ліміт швидкості — 50 км/год","inom tättbebyggt område är hastighetsgränsen 50 km/h.",1,"Так.","Ja."],
["на дорогах поза населеним пунктом загальний ліміт — 70 км/год","utanför tättbebyggt område gäller 70 km/h om inget annat skyltas.",1,"Так.","Ja."],
["на автомагістралі макс. швидкість — 120 км/год","på motorväg är högsta hastighet 120 km/h.",1,"Так.","Ja."],
["з причепом ліміт нижчий (80 км/год)","med släp är gränsen 80 km/h.",1,"Так.","Ja."],
]);
T('Алкоголь і випробувальний термін',[
["ліміт алкоголю — 0,2 проміле","gränsen för rattfylleri är 0,2 promille.",1,"Так.","Ja."],
["за 0,2‰ і більше — відповідальність за водіння напідпитку","från 0,2 promille är det rattfylleri.",1,"Так.","Ja."],
]);
T('Права та документи',[
["мінімальний вік для категорії B — 18 років","minimiåldern för behörighet B är 18 år.",1,"Так.","Ja."],
["технічний огляд вперше через 3 роки, потім кожні 2 роки","första kontrollbesiktningen görs efter 3 år, därefter vartannat år.",1,"Так.","Ja."],
["страхування (trafikförsäkring) обов’язкове","trafikförsäkring är obligatorisk.",1,"Так.","Ja."],
]);
T('Світло і сигнали',[
["у Швеції ближнє світло вмикають цілодобово","i Sverige ska dimljus eller varselljus användas dygnet runt.",1,"Так.","Ja."],
]);
T('Безпека руху і техніка водіння',[
["діти нижче 135 см потребують дитячого крісла","barn under 135 cm ska sitta i särskild barnsäkerhetsutrustning.",1,"Так.","Ja."],
["взимку (1 грудня–31 березня) за умов снігу потрібні зимові шини","vinterdäck krävs 1 dec–31 mars vid vinterväglag.",1,"Так.","Ja."],
["в авто має бути знак аварійної зупинки","varningstriangel rekommenderas i bilen.",1,"Так.","Ja."],
]);
T('ДТП і перша допомога',[
["у Швеції номер екстреної допомоги — 112","nödnumret i Sverige är 112.",1,"Так.","Ja."],
]);
})();
