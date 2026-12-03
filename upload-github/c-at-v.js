// Австрія: ПЕРЕВІРЕНО за чинним текстом StVO 1960 (RIS OGD API, редакція BGBl. I Nr. 17/2026; data.bka.gv.at, завантажено 3 грудня 2026).
(()=>{
// прибираємо перенесені з німецького пакета питання з посиланнями на німецькі StVO/StVG
window.PACKS['at'].questions=window.PACKS['at'].questions.filter(q=>!(q.v&&q.loc&&/\((StVO|StVG|FeV|StVZO|StVO\/StVG\/FeV\/StVZO)\)$/.test(q.loc[2]||'')));
window.dropQ('at',/Kfz über 7,5 t dürfen bei Sichtweite|Zeichen 151 bzw\. 156|Radfahrende dürfen auf dem rechten Fahrstreifen|Warnzeichen in etwa 100 m/);
const V=window.mkVer('at',{uk:['Вірно','Невірно'],loc:['Richtig','Falsch']},'StVO 1960');
V('Загальні положення',[
["водій, що стає учасником ДТП, зобов’язаний негайно зупинитися","Wer an einem Verkehrsunfall beteiligt ist, muss sofort anhalten.",1,"§ 4 Abs. 1 lit. a"],
["у разі ДТП з пораненими учасники зобов’язані надати допомогу й повідомити найближчий відділ поліції","Bei Verletzten ist Hilfe zu leisten und die nächste Polizeidienststelle zu verständigen.",1,"§ 4 Abs. 2"],
["стан від 0,8 проміле або 0,4 мг/л повітря, що видихається, завжди вважається алкогольним сп’янінням","Ab 0,8 Promille bzw. 0,4 mg/l Atemluft gilt der Zustand jedenfalls als alkoholbeeinträchtigt.",1,"§ 5 Abs. 1"],
["водій має триматися якомога правіше, якщо це можливо без перешкод для інших","Der Lenker muss so weit rechts fahren, wie dies zumutbar und gefahrlos möglich ist.",1,"§ 7 Abs. 1"],
["у нерозбірливих поворотах і при зустрічному русі їдуть біля правого краю проїзної частини","In unübersichtlichen Kurven und bei Gegenverkehr ist am rechten Fahrbahnrand zu fahren.",1,"§ 7 Abs. 2"],
["суцільні лінії розмітки (Sperrlinien) перетинати заборонено","Sperrlinien dürfen nicht überfahren werden.",1,"§ 9 Abs. 1"],
["водій має дати пішоходу на пішохідному переході змогу безперешкодно його перетнути","Der Lenker muss Fußgängern auf dem Schutzweg das ungehinderte Überqueren ermöglichen.",1,"§ 9 Abs. 2"],
["змінювати напрям чи смугу можна лише переконавшись, що це не створить небезпеки","Fahrtrichtung oder Fahrstreifen darf man nur ändern, wenn niemand gefährdet oder behindert wird.",1,"§ 11 Abs. 1"],
["зміну напряму слід показувати вчасно й вимкнути покажчик після виконання маневру","Die Anzeige ist rechtzeitig zu geben und nach dem Manöver zu beenden.",1,"§ 11 Abs. 2"],
["розвертатися на автомагістралях і на дорогах з одностороннім рухом заборонено","Umkehren ist auf Einbahnstraßen und Richtungsfahrbahnen verboten.",1,"§ 14 Abs. 2 lit. e"],
["розворот у сильному русі й на вузьких ділянках заборонений","Umkehren ist bei starkem Verkehr und auf engen Straßenstellen verboten.",1,"§ 14 Abs. 2 lit. b, c"],
["якщо цього вимагає безпека, при русі заднім ходом водієві слід скористатися допомогою помічника","Wenn es die Verkehrssicherheit erfordert, muss man sich beim Rückwärtsfahren einweisen lassen.",1,"§ 14 Abs. 3"]]);
V('Обгін і роз’їзд',[
["обганяти слід ліворуч, якщо інше не передбачено","Überholt wird grundsätzlich links.",1,"§ 15 Abs. 1"],
["того, хто показав лівий поворот і зайняв ліву позицію, обганяють праворуч","Fahrzeuge, deren Lenker links einbiegen wollen und sich links eingeordnet haben, werden rechts überholt.",1,"§ 15 Abs. 2 lit. a"],
["транспорт дорожньої служби, що працює на лівій смузі, дозволено об’їхати праворуч, якщо зліва мало місця","Fahrzeuge des Straßendienstes dürfen unter Bedingungen rechts überholt werden.",1,"§ 15 Abs. 2a"],
["при обгоні велосипедиста авто в населеному пункті бічний інтервал — щонайменше 1,5 м","Beim Überholen von Radfahrern beträgt der Seitenabstand im Ortsgebiet mindestens 1,5 m.",1,"§ 15 Abs. 4"],
["поза населеним пунктом інтервал при обгоні велосипедиста — щонайменше 2 м","Außerhalb des Ortsgebietes beträgt der Seitenabstand mindestens 2 m.",1,"§ 15 Abs. 4"],
["обганяти перед пішохідним переходом без регулювання заборонено","Auf und unmittelbar vor Schutzwegen darf nicht überholt werden, sofern der Verkehr nicht geregelt ist.",1,"§ 16 Abs. 1 lit. d"],
["обганяти заборонено, якщо можна створити небезпеку зустрічному руху","Überholen ist verboten, wenn entgegenkommende Straßenbenützer gefährdet werden könnten.",1,"§ 16 Abs. 1 lit. a"],
["обганяти не можна, якщо не видно, що після обгону вдасться безпечно повернутися в ряд","Man darf nicht überholen, wenn man das Wiedereinordnen nicht einwandfrei erkennen kann.",1,"§ 16 Abs. 1 lit. c"],
["слід тримати таку дистанцію до авто попереду, щоб вчасно зупинитися навіть при різкому гальмуванні","Der Abstand muss das rechtzeitige Anhalten auch bei plötzlichem Bremsen ermöglichen.",1,"§ 18 Abs. 1"],
["до трамвая, який ви не збираєтесь обганяти, слід тримати дистанцію приблизно від 20 м","Von Schienenfahrzeugen ist ein Abstand von mindestens etwa 20 m zu halten.",1,"§ 18 Abs. 2"]]);
V('Перехрестя і пріоритет',[
["за відсутності знаків перевагу має транспорт, що наближається праворуч","Fahrzeuge von rechts haben den Vorrang.",1,"§ 19 Abs. 1"],
["трамвай має перевагу також тоді, коли їде зліва","Schienenfahrzeuge haben auch von links Vorrang.",1,"§ 19 Abs. 1"],
["автомобілі спецслужб завжди мають перевагу","Einsatzfahrzeuge haben immer den Vorrang.",1,"§ 19 Abs. 2"],
["той, хто їде по дорозі з пріоритетом, має перевагу над тими, що виїжджають з другорядної","Auf Vorrangstraßen hat man Vorrang gegenüber kreuzenden Straßen.",1,"§ 19 Abs. 3"],
["перед знаком «Дай дорогу» чи «Стоп» перевагу мають і ті, хто їде праворуч, і ті, хто зліва","Bei „Vorrang geben“ oder „Halt“ haben Fahrzeuge von rechts und links Vorrang.",1,"§ 19 Abs. 4"],
["перед знаком «Стоп» слід зупинитися","Beim Zeichen „Halt“ ist anzuhalten.",1,"§ 19 Abs. 4"],
["жовтий немиготливий сигнал світлофора означає «стоп» перед лінією зупинки","Gelbes nicht blinkendes Licht gilt als Zeichen für „Halt“.",1,"§ 38 Abs. 1"],
["автомобілі зі синім мигавкою й двотональною сиреною дозволено вмикати спецсигнали лише при нагальній небезпеці","Blaulicht und Folgetonhorn dürfen nur bei Gefahr im Verzug verwendet werden.",1,"§ 26 Abs. 1"],
["колони дітей із вихователями й похоронні процесії можна переривати лише спецтранспорту або за крайньої потреби поліції","Geschlossene Züge dürfen nur von Einsatzfahrzeugen oder bei dringender Notwendigkeit von Organen unterbrochen werden.",1,"§ 29 Abs. 1"]]);
V('Швидкість і дистанція',[
["у населеному пункті ліміт швидкості — 50 км/год","Im Ortsgebiet gilt 50 km/h.",1,"§ 20 Abs. 2"],
["на автомагістралі (Autobahn) ліміт — 130 км/год","Auf Autobahnen gilt 130 km/h.",1,"§ 20 Abs. 2"],
["на інших дорогах поза населеним пунктом ліміт — 100 км/год","Auf den übrigen Freilandstraßen gilt 100 km/h.",1,"§ 20 Abs. 2"],
["швидкість слід підбирати відповідно до видимості та стану дороги","Die Geschwindigkeit ist den Straßen-, Verkehrs- und Sichtverhältnissen anzupassen.",1,"§ 20 Abs. 1"],
["їхати без поважної причини так повільно, що це заважає іншим, заборонено","Man darf nicht ohne zwingenden Grund so langsam fahren, dass der übrige Verkehr behindert wird.",1,"§ 20 Abs. 1"],
["різко гальмувати без необхідності й без урахування тих, хто позаду, заборонено","Man darf nicht jäh und überraschend abbremsen, wenn andere gefährdet werden.",1,"§ 21 Abs. 1"],
["на автомагістралі можуть їхати лише ТЗ з конструкційною швидкістю щонайменше 60 км/год","Autobahnen dürfen nur Kfz mit Bauartgeschwindigkeit von mindestens 60 km/h benützen.",1,"§ 46 Abs. 1"],
["пішоходам і велосипедам на автомагістралі їздити заборонено","Fußgänger und Fahrräder sind auf der Autobahn verboten.",1,"§ 46 Abs. 1"],
["вантажівки понад 3,5 т при повороті праворуч у населеному пункті їдуть із кроковою швидкістю, якщо поруч є велотрафік","Kfz über 3,5 t müssen in Ortsgebiet beim Rechtsabbiegen bei Fahrradverkehr mit Schrittgeschwindigkeit fahren.",1,"§ 21 Abs. 3"]]);
V('Зупинка і стоянка',[
["зупинятися й паркуватися на пішохідному переході заборонено","Halten und Parken auf Schutzwegen ist verboten.",1,"§ 24 Abs. 1 lit. c"],
["перед нерегульованим переходом зупинка й стоянка заборонені на відстані 5 м","Vor einem ungeregelten Schutzweg ist Halten und Parken bis 5 m verboten.",1,"§ 24 Abs. 1 lit. c"],
["зупинятися й паркуватися ближче ніж за 5 м від перетину країв проїзних частин заборонено","Halten und Parken im Bereich von weniger als 5 m vom Schnittpunkt der Fahrbahnränder ist verboten.",1,"§ 24 Abs. 1 lit. d"],
["на мостах і в тунелях зупинка й стоянка заборонені","Halten und Parken sind auf Brücken, in Unterführungen und Straßentunnels verboten.",1,"§ 24 Abs. 1 lit. b"],
["на вузьких ділянках і поблизу вершин пагорбів і поворотів зупинка й стоянка заборонені","Halten und Parken sind auf engen Stellen, bei Fahrbahnkuppen und unübersichtlichen Kurven verboten.",1,"§ 24 Abs. 1 lit. b"],
["транспорт слід ставити так, щоб не блокувати проїзд інших","Das Fahrzeug ist so aufzustellen, dass kein Lenker am Vorbei- oder Wegfahren gehindert wird.",1,"§ 23 Abs. 1"],
["виступати частинами авто на пішохідну чи велосипедну зону не можна; на тротуарі має лишатися щонайменше 1,5 м","Auf Gehflächen muss ein freibleibender Querschnitt von mindestens 1,5 m bleiben.",1,"§ 23 Abs. 1"],
["сигнал клаксоном без потреби заборонений, особливо біля шкіл, церков і лікарень","Schallzeichen sind verboten, wenn es die Sicherheit nicht erfordert; besonders vor Kirchen, Schulen, Spitälern.",1,"§ 22 Abs. 2"],
["водій може подавати світловий сигнал фарами, якщо цього достатньо й не засліплює","Blinkzeichen dürfen gegeben werden, wenn sie ausreichen und nicht blenden.",1,"§ 22 Abs. 1"],
["завантаження на проїзній частині має починатися без затримки й не перешкоджати руху","Eine Ladetätigkeit darf die Verkehrssicherheit nicht beeinträchtigen und muss unverzüglich erfolgen.",1,"§ 62 Abs. 1, 3"]]);
})();
