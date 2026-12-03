// Швейцарія: ПЕРЕВІРЕНО за чинним текстом VRV (SR 741.11, Stand 1. Oktober 2026; fedlex.data.admin.ch, завантажено 3 грудня 2026).
(()=>{
// прибираємо перенесені з німецького пакета питання з посиланнями на німецькі StVO/StVG
window.PACKS['ch'].questions=window.PACKS['ch'].questions.filter(q=>!(q.v&&q.loc&&/\((StVO|StVG|FeV|StVZO|StVO\/StVG\/FeV\/StVZO)\)$/.test(q.loc[2]||'')));
// Видаляємо питання, успадковані з німецького пакета, що є німецькими нормами (StVO, номери знаків, Landstraße тощо)
window.dropQ('ch',/§ ?\d|StVO|Zeichen \d{3}|in Deutschland|Wie weit vor und hinter|Haltestelle\)? darf|Seitenabstand|Schrittgeschwindigkeit|Fahrstreifen frei wählen|wintertaugliche Reifen|Radwegbenutzung|Schall- und Leuchtzeichen|Haltende Fahrzeuge sind außerhalb|Sprachsteuerung|Richtgeschw|Rechts-vor-links-Regel gilt nicht/);
const V=window.mkVer('ch',{uk:['Вірно','Невірно'],loc:['Richtig','Falsch']},'VRV');
V('Швидкість і дистанція',[
["у населеному пункті загальна максимальна швидкість — 50 км/год","In Ortschaften beträgt die allgemeine Höchstgeschwindigkeit 50 km/h.",1,"Art. 4a Abs. 1 lit. a"],
["поза населеними пунктами на звичайних дорогах — 80 км/год","Ausserorts gilt 80 km/h (ausser Autostrassen und Autobahnen).",1,"Art. 4a Abs. 1 lit. b"],
["на автошляху (Autostrasse) ліміт — 100 км/год","Auf Autostrassen gilt 100 km/h.",1,"Art. 4a Abs. 1 lit. c"],
["на автомагістралі ліміт — 120 км/год","Auf Autobahnen gilt 120 km/h.",1,"Art. 4a Abs. 1 lit. d"],
["швидкість слід обирати так, щоб можна було зупинитися в межах оглядового відрізка","Man darf nur so schnell fahren, dass man innerhalb der überblickbaren Strecke halten kann.",1,"Art. 4 Abs. 1"],
["там, де роз’їзд ускладнений, водій має вміти зупинитися на половині видимої відстані","Wo das Kreuzen schwierig ist, muss man auf halbe Sichtweite halten können.",1,"Art. 4 Abs. 1"],
["без вагомої причини їхати так повільно, що це заважає потоку, заборонено","Ohne zwingende Gründe darf man nicht so langsam fahren, dass der Verkehrsfluss behindert wird.",1,"Art. 4 Abs. 5"],
["дистанцію слід тримати такою, щоб зупинитись і при несподіваному гальмуванні переднього авто","Der Abstand muss auch bei überraschendem Bremsen des Vorausfahrenden das rechtzeitige Halten erlauben.",1,"Art. 12 Abs. 1"],
["різке гальмування дозволене лише якщо ззаду немає транспорту або в разі небезпеки","Brüskes Bremsen ist nur gestattet, wenn kein Fahrzeug folgt und im Notfall.",1,"Art. 12 Abs. 2"],
["на автомагістралі й автошляху дозволені лише ТЗ, що можуть і мають право їхати щонайменше 80 км/год","Auf Autobahnen und Autostrassen sind nur Fahrzeuge zugelassen, die mindestens 80 km/h erreichen können und dürfen.",1,"Art. 35 Abs. 1"],
["вантажівки, зчіпки з причепами і ТЗ із шипованими шинами мають ліміт 80 км/год","Für schwere Motorwagen, Anhängerzüge und Fahrzeuge mit Spikesreifen gilt 80 km/h.",1,"Art. 5 Abs. 1 lit. a"]]);
V('Перехрестя і пріоритет',[
["водій, що має поступитися, не повинен заважати тому, хто має перевагу, і має вчасно зменшити швидкість","Wer den Vortritt gewähren muss, darf den Vortrittsberechtigten nicht behindern und mässigt frühzeitig die Geschwindigkeit.",1,"Art. 14 Abs. 1"],
["якщо водій мусить чекати, він зупиняється перед початком перехрестя","Wer warten muss, hält vor Beginn der Verzweigung.",1,"Art. 14 Abs. 1"],
["вершникам і погоничам великих тварин надано ті самі права на перевагу, що й водіям","Reiter und Führer grösserer Tiere sind den Fahrzeugführern beim Vortritt gleichgestellt.",1,"Art. 14 Abs. 4"],
["при лівому повороті на перехресті не можна зрізати кут","Beim Linksabbiegen darf man die Kurve nicht schneiden.",1,"Art. 13 Abs. 4"],
["авто з протилежних напрямків, що обидва повертають ліворуч, роз’їжджаються лівими боками","Fahrzeuge, die beide links abbiegen, haben sich links zu kreuzen.",1,"Art. 13 Abs. 4"],
["перед поворотом слід вчасно зайняти потрібну смугу","Beim Abbiegen muss man frühzeitig einspuren.",1,"Art. 13 Abs. 1"],
["вогнегасникам, швидкій, поліції й митниці з синім маячком і двотональною сиреною дають дорогу всі, навіть при регулюванні світлофором","Fahrzeugen mit Blaulicht und Wechselklanghorn muss auch bei Lichtsignalen der Vortritt gelassen werden.",1,"Art. 16 Abs. 1"],
["синій маячок і сирену вмикають лише поки виїзд терміновий і правила не можна виконувати","Blaulicht und Wechselklanghorn dürfen nur gebraucht werden, solange die Dienstfahrt dringlich ist.",1,"Art. 16 Abs. 3"],
["перед пішохідним переходом без регулювання водій дає дорогу пішоходові, що вже на ньому чи чекає перед ним","Vor Fussgängerstreifen ohne Verkehrsregelung ist dem Fussgänger der Vortritt zu gewähren.",1,"Art. 6 Abs. 1"],
["якщо транспорт стоїть у заторі, не можна зупинятися на пішохідному переході чи на перехресті поперечного руху","Bei stockendem Verkehr darf nicht auf Fussgängerstreifen oder auf der Fahrbahn für den Querverkehr gehalten werden.",1,"Art. 12 Abs. 3"],
["рух по паралельних колонах дозволений за щільного руху, якщо права смуга достатньо широка","Parallele Kolonnen sind bei dichtem Verkehr gestattet.",1,"Art. 8 Abs. 2"],
["у населеному пункті не обов’язково їхати правою смугою на дорозі з кількома смугами","Innerorts gilt die Pflicht zum Rechtsfahren auf mehreren Fahrstreifen nicht.",1,"Art. 8 Abs. 1"],
["обганяти авто, яке саме обганяє, заборонено, окрім винятків","Man darf kein Fahrzeug überholen, das selbst gerade überholt.",1,"Art. 11 Abs. 2"],
["на трисмуговій дорозі без розділення крайню ліву смугу для обгону використовувати не можна","Auf nicht richtungsgetrennten Strassen mit drei Fahrstreifen darf der äusserste linke Streifen nicht zum Überholen benützt werden.",1,"Art. 11 Abs. 1"]]);
V('Зупинка і стоянка',[
["зупинка заборонена на перехрестях і ближче 5 м до перехрестя","Halten ist auf Verzweigungen und näher als 5 m davor und danach untersagt.",1,"Art. 18 Abs. 2 lit. d"],
["зупинка заборонена на пішохідному переході та ближче 5 м до нього, якщо немає лінії зупинки","Halten ist auf Fussgängerstreifen und näher als 5 m davor untersagt.",1,"Art. 18 Abs. 2 lit. e"],
["на залізничних переїздах і в підземних проїздах зупинка заборонена","Auf Bahnübergängen und in Unterführungen ist das Halten untersagt.",1,"Art. 18 Abs. 2 lit. f"],
["у небезпечних місцях, біля поворотів і підйомів зупинка заборонена","An unübersichtlichen Stellen ist das Halten untersagt.",1,"Art. 18 Abs. 2 lit. a"],
["біля суцільної лінії чи подвійної лінії зупинятися можна, лише якщо лишається вільний проїзд завширшки щонайменше 3 м","Neben Sicherheitslinien muss eine wenigstens 3 m breite Durchfahrt frei bleiben.",1,"Art. 18 Abs. 2 lit. c"],
["ближче 10 м до табличок зупинок громадського транспорту можна лише висаджувати й садити пасажирів","Näher als 10 m vor und nach Haltestellentafeln ist Halten nur zum Ein- und Aussteigen erlaubt.",1,"Art. 18 Abs. 3"],
["паркування — це не просто висадка пасажирів і не вантаження","Parkieren ist das Abstellen, das nicht bloss dem Ein- und Aussteigenlassen oder dem Güterumschlag dient.",1,"Art. 19 Abs. 1"],
["на головних дорогах поза населеним пунктом паркуватися заборонено","Auf Hauptstrassen ausserorts ist das Parkieren untersagt.",1,"Art. 19 Abs. 2 lit. b"],
["ближче ніж за 20 м до залізничних переїздів паркуватися заборонено","Näher als 20 m bei Bahnübergängen ist das Parkieren untersagt.",1,"Art. 19 Abs. 2 lit. e"],
["на мостах паркуватися заборонено","Auf Brücken ist das Parkieren untersagt.",1,"Art. 19 Abs. 2 lit. f"],
["паркуватися перед в’їздами на чужі ділянки заборонено","Vor Zufahrten zu fremden Grundstücken ist das Parkieren untersagt.",1,"Art. 19 Abs. 2 lit. g"],
["на велосмугах і поряд із ними паркуватися заборонено","Auf Radstreifen und daneben ist das Parkieren untersagt.",1,"Art. 19 Abs. 2 lit. d"],
["паркуватися слід заощаджуючи місце, не заважаючи від’їзду інших","Es ist platzsparend zu parkieren, ohne die Wegfahrt anderer zu behindern.",1,"Art. 19 Abs. 4"],
["авто без номерних знаків не можна ставити на публічних дорогах","Fahrzeuge ohne Kontrollschilder dürfen nicht auf öffentlichen Strassen abgestellt werden.",1,"Art. 20 Abs. 1"],
["залишаючи авто, водій вимикає двигун і убезпечує авто від скочування й користування стороннім","Beim Verlassen ist der Motor abzustellen und das Fahrzeug gegen Wegrollen und Benützung durch Unbefugte zu sichern.",1,"Art. 22 Abs. 1"],
["на схилі слід затягнути гальмо й додатково зафіксувати авто, напр. першою передачею","Im Gefälle ist die Bremse anzuziehen und eine weitere Sicherung zu treffen.",1,"Art. 22 Abs. 2"],
["у тунелі розвертатися й їхати заднім ходом заборонено, зупинятися можна лише в надзвичайних випадках","In Tunneln sind Rückwärtsfahren und Wenden untersagt; Halten nur in Notfällen.",1,"Art. 39 Abs. 1, 3"],
["у тунелі авто завжди має бути освітлене","In Tunneln müssen Fahrzeuge stets beleuchtet sein.",1,"Art. 39 Abs. 2"],
["заднім ходом дозволено їхати лише зі швидкістю кроку","Rückwärts darf nur im Schritttempo gefahren werden.",1,"Art. 17 Abs. 2"],
["їхати заднім ходом через залізничний переїзд і неоглядні перехрестя заборонено","Rückwärtsfahren über Bahnübergänge und unübersichtliche Verzweigungen ist untersagt.",1,"Art. 17 Abs. 2"],
["на дорогах з одностороннім рухом їхати заднім ходом заборонено, окрім паркування","Auf Einbahnstrassen darf nicht rückwärts gefahren werden, ausser beim Parkieren.",1,"Art. 37 Abs. 3"]]);
V('Світло і сигнали',[
["з початку присмерку, при поганій видимості й у тунелях їдуть із ближнім світлом","Von der Abenddämmerung bis zur Tageshelle, bei schlechter Sicht und in Tunneln sind Abblendlichter zu verwenden.",1,"Art. 30 Abs. 1"],
["удень моторні ТЗ їдуть із денними ходовими або ближніми фарами","Tagsüber sind Tagfahrlichter oder Abblendlichter zu verwenden.",1,"Art. 30 Abs. 2"],
["водій має приділяти увагу дорозі й не виконувати дій, що ускладнюють керування","Der Führer muss seine Aufmerksamkeit der Strasse und dem Verkehr zuwenden.",1,"Art. 3 Abs. 1"],
["слід стежити, щоб аудіосистеми й інфосистеми не відволікали","Man hat dafür zu sorgen, dass Tonwiedergabe- und Informationssysteme die Aufmerksamkeit nicht beeinträchtigen.",1,"Art. 3 Abs. 1"],
["водії та пасажири мають користуватися наявними ременями безпеки","Führer und Mitfahrende müssen vorhandene Sicherheitsgurten tragen.",1,"Art. 3a Abs. 1"],
["водій відповідає за те, щоб діти до 12 років були належно захищені","Der Führer stellt sicher, dass Kinder unter zwölf Jahren ordnungsgemäss gesichert sind.",1,"Art. 3a Abs. 1"],
["на дорозі не можна створювати зайвих забруднень, а у разі забруднення — попередити інших і швидко прибрати","Verschmutzung der Fahrbahn ist zu vermeiden; sonst sind andere zu warnen und zu reinigen.",1,"Art. 59"],
["двигун слід глушити навіть на коротких зупинках, якщо це не затримає рух","Der Motor ist auch bei kürzeren Halten abzustellen, wenn dies das Wegfahren nicht verzögert.",1,"Art. 34 Abs. 2"],
["велосипедисти можуть проїжджати праворуч від колони авто, якщо достатньо місця; їхати зигзагом заборонено","Radfahrer dürfen rechts neben einer Kolonne vorbeifahren; Slalomfahren ist untersagt.",1,"Art. 42 Abs. 3"],
["діти можуть їздити на велосипеді лише якщо дістають до педалей","Kinder dürfen ein Fahrrad nur benützen, wenn sie die Pedale treten können.",1,"Art. 42 Abs. 1"],
["пішоходи мають переходити проїзну частину ззаду й спереду стоячих авто обережно й без затримки","Fussgänger müssen behutsam auf die Fahrbahn treten und sie ungesäumt überschreiten.",1,"Art. 47 Abs. 1"],
["якщо в межах 50 м є пішохідний перехід, пішохід повинен ним користуватися","Fussgängerstreifen oder Unterführungen innerhalb 50 m sind zu benützen.",1,"Art. 47 Abs. 1"],
["у тунелі всі ТЗ мають їхати з увімкненим освітленням","Fahrzeuge müssen in Tunneln stets beleuchtet sein.",1,"Art. 39 Abs. 2"]]);
})();
