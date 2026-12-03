(()=>{
const TFL=(code,lbl)=>(t,l)=>window.PACKS[code].TF(t,l,lbl);
// ===== Австрія (на основі німецького пакета) =====
const DEX=/km\/h|‰|Probezeit|Flensburg|Punkte|Richtgeschwindigkeit|Zulassungsbescheinigung|TÜV|\bHU\b|Umweltplakette|BF17|Promille|Fahrerlaubnis|Klasse B|Anhänger|Winterreifen|Tempo|Parkscheibe|Haltverbot|Halteverbot|Spielstraße|verkehrsberuhigt|Grünpfeil|Bußgeld|MPU|Aufbauseminar|Notruf|112|110|Verbandkasten|Warnweste|Warndreieck|Feuerlöscher|Kindersitz|150 cm|Wenden verboten|Haftpflicht|Mindestgeschwindigkeit|Autobahn|Hauptuntersuchung|Plakette/;
const at=window.cloneCountry('de','at',{name:'Австрія',flag:'🇦🇹',nameLoc:'Österreich',cfg:{EXAM_QUESTIONS:40,EXAM_MINUTES:30,EXAM_MAX_ERRORS:6},
 note:'Теорія в Австрії (Führerschein B): офіційний формат (кількість питань і прохідний бал) уточнюйте у автошколі та на сайті міністерства; тут спрощений іспит. Основу складають питання за німецьким зразком; місцеві правила додано окремо.',
 noteLoc:'Theorieprüfung Klasse B: Format und Mindestpunktzahl bitte bei Fahrschule und Ministerium prüfen; hier vereinfachte Prüfung. Unoffizielle Lernhilfe.'},DEX);
{window.TR.at=window.TR.de;window.addBank('at',['Ja.','Nein.'],{uk:['Вірно','Невірно'],loc:['Richtig','Falsch']});const T=TFL('at',{uk:['Вірно','Невірно'],loc:['Richtig','Falsch']});
T('Швидкість і дистанція',[
["у населеному пункті ліміт швидкості — 50 км/год","Im Ortsgebiet gilt grundsätzlich 50 km/h.",1,"Так.","Ja."],
["на дорогах поза населеним пунктом — 100 км/год","Auf Freilandstraßen gilt grundsätzlich 100 km/h.",1,"Так.","Ja."],
["на автобані (Autobahn) — 130 км/год","Auf Autobahnen gilt 130 km/h.",1,"Так.","Ja."],
["авто з причепом має нижчі ліміти","Mit Anhänger gelten niedrigere Höchstgeschwindigkeiten.",1,"Так.","Ja."],
]);
T('Права та документи',[
["для автобану в Австрії потрібна віньєтка (Vignette)","Für Autobahnen in Österreich ist eine Vignette nötig.",1,"Так.","Ja."],
["технічний огляд (Pickerl) нового авто — вперше через 3 роки","Das Pickerl (§57a) ist beim Neuwagen erstmals nach 3 Jahren fällig.",1,"Так.","Ja."],
["мінімальний вік для категорії B — 18 років (з 17 — з супроводом)","Klasse B ab 18, mit Begleitung ab 17.",1,"Так.","Ja."],
["у Австрії є випробувальний період для нових водіїв","Für Führerscheinneulinge gilt eine Probezeit.",1,"Так.","Ja."],
]);
T('Алкоголь і випробувальний термін',[
["загальний ліміт алкоголю — 0,5 проміле","Die allgemeine Promillegrenze beträgt 0,5 ‰.",1,"Так.","Ja."],
["для водіїв у випробувальний період ліміт значно нижчий (0,1 ‰)","In der Probezeit gilt 0,1 ‰.",1,"Так.","Ja."],
]);
T('Безпека руху і техніка водіння',[
["діти до 14 років і нижче 150 см потребують дитячого крісла","Kinder unter 14 und unter 150 cm brauchen einen Kindersitz.",1,"Так.","Ja."],
["у авто мають бути знак аварійної зупинки, жилет і аптечка","Im Auto: Warndreieck, Warnweste und Verbandpäckchen.",1,"Так.","Ja."],
["взимку за умов снігу чи льоду потрібні зимові шини (з 1 листопада до 15 квітня)","Bei winterlichen Verhältnissen gilt vom 1. Nov bis 15. Apr Winterausrüstungspflicht.",1,"Так.","Ja."],
]);
T('ДТП і перша допомога',[
["єдиний номер екстреної допомоги — 112 (поліція 133, швидка 144, пожежні 122)","Notruf 112 (Polizei 133, Rettung 144, Feuerwehr 122).",1,"Так.","Ja."],
["при заторі слід утворити коридор для рятувальників","Im Stau bildet man eine Rettungsgasse.",1,"Так.","Ja."],
]);}
// ===== Швейцарія (на основі німецького пакета) =====
const ch=window.cloneCountry('de','ch',{name:'Швейцарія',flag:'🇨🇭',nameLoc:'Schweiz',cfg:{EXAM_QUESTIONS:50,EXAM_MINUTES:45,EXAM_MAX_ERRORS:7},
 note:'Теорія у Швейцарії (категорія B): офіційний формат і бали уточнюйте в cantonal відомстві (Strassenverkehrsamt); тут спрощений іспит. Основу складають питання за німецьким зразком; швейцарські правила додано окремо.',
 noteLoc:'Theorieprüfung Kategorie B: Format und Punktzahl beim Strassenverkehrsamt prüfen; hier vereinfachte Prüfung. Unoffizielle Lernhilfe.'},DEX);
{window.TR.ch=window.TR.de;window.addBank('ch',['Ja.','Nein.'],{uk:['Вірно','Невірно'],loc:['Richtig','Falsch']});const T=TFL('ch',{uk:['Вірно','Невірно'],loc:['Richtig','Falsch']});
T('Швидкість і дистанція',[
["у населеному пункті ліміт швидкості — 50 км/год","Innerorts gilt 50 km/h.",1,"Так.","Ja."],
["на дорогах поза населеним пунктом — 80 км/год","Ausserorts gilt 80 km/h.",1,"Так.","Ja."],
["на швидкісних дорогах (Autostrasse) — 100 км/год","Auf Autostrassen gilt 100 km/h.",1,"Так.","Ja."],
["на автомагістралі — 120 км/год","Auf Autobahnen gilt 120 km/h.",1,"Так.","Ja."],
]);
T('Права та документи',[
["для автомагістралей у Швейцарії потрібна віньєтка (Vignette)","Für Autobahnen ist in der Schweiz eine Vignette nötig.",1,"Так.","Ja."],
["водії-початківці мають випробувальний період 3 роки","Neulenker haben eine Probezeit von 3 Jahren.",1,"Так.","Ja."],
["мінімальний вік для категорії B — 18 років","Kategorie B ab 18 Jahren.",1,"Так.","Ja."],
]);
T('Алкоголь і випробувальний термін',[
["загальний ліміт алкоголю — 0,5 проміле","Die allgemeine Grenze beträgt 0,5 ‰.",1,"Так.","Ja."],
["для початківців діє суворіше обмеження (0,1 ‰)","Für Neulenker gilt ein strengerer Wert (0,1 ‰).",1,"Так.","Ja."],
]);
T('Світло і сигнали',[
["у Швейцарії вдень слід вмикати ближнє світло","In der Schweiz fährt man auch am Tag mit Abblendlicht.",1,"Так.","Ja."],
]);
T('Безпека руху і техніка водіння',[
["діти до 12 років і нижче 150 см потребують дитячого крісла","Kinder unter 12 und unter 150 cm brauchen einen Kindersitz.",1,"Так.","Ja."],
["у авто має бути знак аварійної зупинки","Im Auto muss ein Pannendreieck mitgeführt werden.",1,"Так.","Ja."],
]);
T('ДТП і перша допомога',[
["єдиний номер екстреної допомоги — 112 (поліція 117, швидка 144, пожежні 118)","Notruf 112 (Polizei 117, Sanität 144, Feuerwehr 118).",1,"Так.","Ja."],
]);}

window.PACKS.at.TF('Загальні положення',[['водій має виконувати вказівки поліцейського', 'Anweisungen der Polizei sind zu befolgen.', 1, 'Так.', 'Ja.'], ['на залізничному переїзді слід зупинитись при червоному сигналі', 'Am Bahnübergang hält man bei Rotlicht an.', 1, 'Так.', 'Ja.'], ['не слід перевозити дітей без дитячих утримувальних пристроїв', 'Kinder dürfen nicht ohne passende Rückhaltesysteme befördert werden.', 1, 'Так.', 'Ja.'], ['зупинка на мосту без потреби небезпечна', 'Unnötiges Halten auf Brücken ist gefährlich.', 1, 'Так.', 'Ja.'], ['при тривалій їзді вночі слід робити перерви', 'Bei langen Nachtfahrten sind Pausen wichtig.', 1, 'Так.', 'Ja.'], ['автомобіль, що наближається з боку, має бути помічений заздалегідь', 'Von der Seite kommende Fahrzeuge muss man früh erkennen.', 1, 'Так.', 'Ja.'], ['при ожеледі слід уникати різких гальмувань', 'Bei Glätte vermeidet man scharfes Bremsen.', 1, 'Так.', 'Ja.'], ['загальна швидкість має відповідати умовам, а не лише ліміту', 'Die Geschwindigkeit richtet sich nach den Verhältnissen, nicht nur nach dem Limit.', 1, 'Так.', 'Ja.'], ['водій відповідає за стан авто', 'Der Fahrer ist für den Zustand des Fahrzeugs verantwortlich.', 1, 'Так.', 'Ja.'], ['перед довгою поїздкою слід перевірити шини й світло', 'Vor langen Fahrten prüft man Reifen und Licht.', 1, 'Так.', 'Ja.'], ['жовте світло — сигнал зупинитись, якщо це безпечно', 'Gelb heißt anhalten, wenn es sicher möglich ist.', 1, 'Так.', 'Ja.'], ['проїзд на червоне світло — серйозне порушення', 'Rotlichtverstöße sind schwere Verstöße.', 1, 'Так.', 'Ja.']],{uk:['Вірно','Невірно'],loc:['Richtig','Falsch']});
window.PACKS.ch.TF('Загальні положення',[['водій має виконувати вказівки поліцейського', 'Anweisungen der Polizei sind zu befolgen.', 1, 'Так.', 'Ja.'], ['на залізничному переїзді слід зупинитись при червоному сигналі', 'Am Bahnübergang hält man bei Rotlicht an.', 1, 'Так.', 'Ja.'], ['не слід перевозити дітей без дитячих утримувальних пристроїв', 'Kinder dürfen nicht ohne passende Rückhaltesysteme befördert werden.', 1, 'Так.', 'Ja.'], ['зупинка на мосту без потреби небезпечна', 'Unnötiges Halten auf Brücken ist gefährlich.', 1, 'Так.', 'Ja.'], ['при тривалій їзді вночі слід робити перерви', 'Bei langen Nachtfahrten sind Pausen wichtig.', 1, 'Так.', 'Ja.'], ['автомобіль, що наближається з боку, має бути помічений заздалегідь', 'Von der Seite kommende Fahrzeuge muss man früh erkennen.', 1, 'Так.', 'Ja.'], ['при ожеледі слід уникати різких гальмувань', 'Bei Glätte vermeidet man scharfes Bremsen.', 1, 'Так.', 'Ja.'], ['загальна швидкість має відповідати умовам, а не лише ліміту', 'Die Geschwindigkeit richtet sich nach den Verhältnissen, nicht nur nach dem Limit.', 1, 'Так.', 'Ja.'], ['водій відповідає за стан авто', 'Der Fahrer ist für den Zustand des Fahrzeugs verantwortlich.', 1, 'Так.', 'Ja.'], ['перед довгою поїздкою слід перевірити шини й світло', 'Vor langen Fahrten prüft man Reifen und Licht.', 1, 'Так.', 'Ja.'], ['жовте світло — сигнал зупинитись, якщо це безпечно', 'Gelb heißt anhalten, wenn es sicher möglich ist.', 1, 'Так.', 'Ja.'], ['проїзд на червоне світло — серйозне порушення', 'Rotlichtverstöße sind schwere Verstöße.', 1, 'Так.', 'Ja.']],{uk:['Вірно','Невірно'],loc:['Richtig','Falsch']});
// ===== Бельгія (на основі нідерландського пакета) =====
const NEX=/km\/h|Voorrangsweg|haaientanden|fietsstraat|promille|APK|WA-|bebouwde kom|CBR|erf|stapvoets|kenteken|Nederland|rijbewijs|verzekering|bromfiets|zebra|Nederlandse|motorrijtuigenbelasting|autosnelweg|spitsstrook|rotonde|kinderzitje|135 cm|112|alarm|Voorrang verlenen|gevarendriehoek/;
const be=window.cloneCountry('nl','be',{name:'Бельгія',flag:'🇧🇪',nameLoc:'België',cfg:{EXAM_QUESTIONS:50,EXAM_MINUTES:50,EXAM_MAX_ERRORS:9},
 note:'Теорія в Бельгії (permis B): офіційний формат уточнюйте в школі водіння та на сайті міністерства; тут спрощений іспит. Питання подано нідерландською (Фландрія); основу складають питання за нідерландським зразком, бельгійські правила додано окремо.',
 noteLoc:'Theorie-examen rijbewijs B: controleer het officiële formaat; hier een vereenvoudigd oefenexamen. Onofficieel leermiddel.'},NEX);
{window.TR.be=window.TR.nl;window.addBank('be',['Ja.','Nee.'],{uk:['Вірно','Невірно'],loc:['Waar','Onwaar']});const T=TFL('be',{uk:['Вірно','Невірно'],loc:['Waar','Onwaar']});
T('Швидкість і дистанція',[
["у населеному пункті ліміт швидкості — 50 км/год (у багатьох місцях 30)","Binnen de bebouwde kom is de limiet 50 km/h (vaak 30).",1,"Так.","Ja."],
["поза населеним пунктом у Фландрії загальний ліміт — 70 км/год, у Валлонії — 90","Buiten de bebouwde kom geldt 70 km/h (Vlaanderen) of 90 km/h (Wallonië).",1,"Так.","Ja."],
["на автомагістралі — 120 км/год","Op de snelweg geldt 120 km/h.",1,"Так.","Ja."],
]);
T('Алкоголь і випробувальний термін',[
["загальний ліміт алкоголю — 0,5 проміле","De algemene limiet is 0,5 promille.",1,"Так.","Ja."],
]);
T('Перехрестя і пріоритет',[
["на перехресті рівнозначних доріг перевагу має транспорт справа","Op een gelijkwaardig kruispunt heeft verkeer van rechts voorrang.",1,"Так.","Ja."],
["знак «Voorrang verlenen» — перевернутий трикутник","Het bord voorrang verlenen is een omgekeerde driehoek.",1,"Так.","Ja."],
["акулячі зуби на дорозі означають поступитись","Haaientanden betekenen voorrang verlenen.",1,"Так.","Ja."],
]);
T('ДТП і перша допомога',[
["єдиний номер екстреної допомоги — 112","Het alarmnummer is 112.",1,"Так.","Ja."],
]);}
// ===== Ірландія (на основі британського пакета, рух лівосторонній, км/год) =====
const GEX=/mph|MOT|DVLA|DVSA|V5C|SORN|ULEZ|Highway Code|Scotland|Blue Badge|Northern Ireland|999|VED|licence|PIP|clearway|pelican|puffin|toucan|zebra|Give way|national speed|speed limit|miles|30 mph|£|Brit|England|Wales|UK|lollipop|Wild horses|bus lane|Dutch Reach/;
const ie=window.cloneCountry('gb','ie',{name:'Ірландія',flag:'🇮🇪',nameLoc:'Ireland',cfg:{EXAM_QUESTIONS:40,EXAM_MINUTES:45,EXAM_MAX_ERRORS:5},
 note:'Теорія в Ірландії (Driver Theory Test, category B): 40 питань, 45 хвилин, допускається до 5 помилок. Рух лівосторонній, швидкості в км/год. Основу складають питання за британським зразком; ірландські правила додано окремо.',
 noteLoc:'Driver Theory Test (category B): 40 questions, 45 minutes, up to 5 errors. Left-hand traffic, speeds in km/h. Unofficial study tool.'},GEX);
{window.TR.ie=window.TR.en;window.addBank('ie',['Yes.','No.'],{uk:['Вірно','Невірно'],loc:['True','False']},{skip:[13,61,64,69,131]});const T=TFL('ie',{uk:['Вірно','Невірно'],loc:['True','False']});
T('Швидкість і дистанція',[
["у населених пунктах загальний ліміт швидкості — 50 км/год","In built-up areas the general limit is 50 km/h.",1,"Так.","Yes."],
["на регіональних і місцевих дорогах — 80 км/год","On regional and local roads the limit is 80 km/h.",1,"Так.","Yes."],
["на національних дорогах — 100 км/год","On national roads the limit is 100 km/h.",1,"Так.","Yes."],
["на автомагістралі (motorway) — 120 км/год","On motorways the limit is 120 km/h.",1,"Так.","Yes."],
["в Ірландії швидкості на знаках вказані в км/год","Irish speed limit signs are in km/h.",1,"Так.","Yes."],
]);
T('Алкоголь і випробувальний термін',[
["загальний ліміт алкоголю — 50 мг на 100 мл крові","The general limit is 50 mg per 100 ml of blood.",1,"Так.","Yes."],
["для новачків і професійних водіїв ліміт — 20 мг на 100 мл","Learner, novice and professional drivers: 20 mg per 100 ml.",1,"Так.","Yes."],
]);
T('Права та документи',[
["водії-початківці проходять Driver Theory Test перед learner permit","You take the Driver Theory Test to get a learner permit.",1,"Так.","Yes."],
["водій-початківець має носити знак L, потім N","Learners display L plates; novice drivers display N plates.",1,"Так.","Yes."],
["техогляд NCT потрібен вперше через 4 роки","A car needs its first NCT after 4 years.",1,"Так.","Yes."],
["в Ірландії діє система штрафних балів","Ireland has a penalty point system.",1,"Так.","Yes."],
]);
T('ДТП і перша допомога',[
["у Ірландії номер екстреної допомоги — 112 або 999","In Ireland the emergency numbers are 112 and 999.",1,"Так.","Yes."],
]);}
// ===== Молдова (на основі румунського пакета) =====
const REX=/RCA|ITP|rovinietă|rovin|DRPCIV|km\/h|Romania|România|Codul rutier|puncte|Cedează|Sfârșitul|Drum cu prioritate|categoria|permis|asigur|vestă|stingător|trusă|Oprirea|Staționarea|Accesul|Depășirea|Limită|Direcție|Pistă|Parcare|Autostradă|Stație|Sens giratoriu|Alte pericole|Curbă|Pantă|Drum |Lucrări|Copii|Semafor|Trecere|Circulație|Intersecție|Întoarcerea|Interzis|Înainte|Stop/;
const md=window.cloneCountry('ro','md',{name:'Молдова',flag:'🇲🇩',nameLoc:'Moldova',cfg:{EXAM_QUESTIONS:30,EXAM_MINUTES:30,EXAM_MAX_ERRORS:4},
 note:'Теорія в Молдові: формат іспиту та частина правил відрізняються від румунських; уточнюйте в Службі публічних послуг. Основу складають універсальні питання за румунським зразком.',
 noteLoc:'Examen teoretic: formatul și unele reguli diferă; verificați la serviciul public. Instrument de studiu neoficial.'},REX);
{window.TR.md=window.TR.ro;window.addBank('md',['Da.','Nu.'],{uk:['Вірно','Невірно'],loc:['Adevărat','Fals']});const T=TFL('md',{uk:['Вірно','Невірно'],loc:['Adevărat','Fals']});
T('Алкоголь і випробувальний термін',[
["за кермом алкоголь у крові понад норму заборонений","alcoolul peste limita legală la volan este interzis.",1,"Так.","Da."],
]);
T('ДТП і перша допомога',[
["єдиний номер екстреної допомоги — 112","numărul unic de urgență este 112.",1,"Так.","Da."],
]);}
})();
