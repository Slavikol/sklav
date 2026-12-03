// Німеччина, додаткові питання: знаки, твердження «Richtig/Falsch» (StVO/FeV/StVZO). Потрібна перевірка людиною.
(()=>{const D=window.PACKS.de,LB={uk:['Вірно','Невірно'],loc:['Richtig','Falsch']},T=(t,l)=>D.TF(t,l,LB);
Object.assign(D.topicsLoc,{'Перехрестя і пріоритет':'Vorfahrt und Kreuzungen','Світлофори і регулювальник':'Ampeln und Zeichen der Polizei','Знаки: попереджувальні':'Gefahrzeichen','Знаки: пріоритет і заборони':'Vorfahrt- und Verbotszeichen','Знаки: наказові та інформаційні':'Gebots- und Hinweiszeichen','Розмітка':'Fahrbahnmarkierungen','Ризик і поведінка':'Risiko und Verhalten','Довкілля і економне водіння':'Umwelt und sparsames Fahren'});
D.meta['Довкілля і економне водіння']=['🌱','#16a34a'];
window.addSigns('de','Was bedeutet dieses Verkehrszeichen?',[
['warn','Gefahrstelle','Warnt vor einer Gefahr, die andere Zeichen nicht abdecken.'],['curveR','Kurve (rechts)','Warnt vor einer Rechtskurve.'],['curveL','Kurve (links)','Warnt vor einer Linkskurve.'],['curves','Doppelkurve','Warnt vor aufeinanderfolgenden Kurven.'],
['down','Gefälle','Warnt vor einem starken Gefälle.'],['up','Steigung','Warnt vor einer starken Steigung.'],['slippery','Schleudergefahr bei Nässe oder Schmutz','Warnt vor glatter Fahrbahn.'],['bumps','Unebene Fahrbahn','Warnt vor Bodenwellen oder Unebenheiten.'],
['narrow','Verengte Fahrbahn','Warnt vor einer Fahrbahnverengung.'],['children','Kinder','Warnt vor Kindern auf oder an der Fahrbahn.'],['works','Baustelle','Warnt vor Bauarbeiten.'],['pedWarn','Fußgängerüberweg (Warnung)','Warnt vor einem Fußgängerüberweg.'],
['tlight','Lichtzeichenanlage','Warnt vor einer Ampel.'],['rwBar','Bahnübergang mit Schranken','Warnt vor einem beschrankten Bahnübergang.'],['twoway','Gegenverkehr','Warnt vor Gegenverkehr.'],['cross','Kreuzung oder Einmündung mit Vorfahrt von rechts','Hier gilt „rechts vor links“.'],
['stop','Halt! Vorfahrt gewähren (Stoppschild)','Man muss anhalten und Vorfahrt gewähren.'],['yield','Vorfahrt gewähren','Man muss die Vorfahrt des anderen Verkehrs beachten.'],['main','Vorfahrtstraße','Man hat an Kreuzungen Vorfahrt.'],['endmain','Ende der Vorfahrtstraße','Die Vorfahrt endet.'],
['noentry','Verbot der Einfahrt','Einfahrt verboten.'],['novehicles','Verbot für Fahrzeuge aller Art','Kein Fahrzeug darf hier fahren.'],['nostop','Absolutes Haltverbot','Halten und Parken verboten.'],['noparking','Eingeschränktes Haltverbot','Parken verboten; Halten bis 3 Minuten erlaubt.'],
['noovertake','Überholverbot für Kraftfahrzeuge aller Art','Überholen mehrspuriger Kfz verboten.'],['endnoovertake','Ende des Überholverbots','Überholen wieder erlaubt.'],['nouturn','Wenden verboten','Wenden ist hier verboten.'],['noped','Verbot für Fußgänger','Fußgänger dürfen hier nicht gehen.'],
['nobike','Verbot für Radverkehr','Radfahrer dürfen hier nicht fahren.'],['endall','Ende aller Streckenverbote','Alle vorherigen Verbote enden.'],['speed:30','Zulässige Höchstgeschwindigkeit 30 km/h','Nicht schneller als 30 km/h.'],['speed:50','Zulässige Höchstgeschwindigkeit 50 km/h','Nicht schneller als 50 km/h.'],
['speed:70','Zulässige Höchstgeschwindigkeit 70 km/h','Nicht schneller als 70 km/h.'],['minspeed:30','Vorgeschriebene Mindestgeschwindigkeit 30 km/h','Nicht langsamer als 30 km/h.'],
['straight','Vorgeschriebene Fahrtrichtung: geradeaus','Nur geradeaus fahren.'],['right','Vorgeschriebene Fahrtrichtung: rechts','Nur rechts abbiegen.'],['left','Vorgeschriebene Fahrtrichtung: links','Nur links abbiegen.'],['straightRight','Vorgeschriebene Fahrtrichtung: geradeaus oder rechts','Geradeaus oder rechts.'],['straightLeft','Vorgeschriebene Fahrtrichtung: geradeaus oder links','Geradeaus oder links.'],
['roundabout','Kreisverkehr','Man fährt im Kreis in der angegebenen Richtung.'],['bikePath','Radweg','Für Radfahrer vorgeschrieben.'],['pedPath','Gehweg','Für Fußgänger vorgeschrieben.'],['parking','Parkplatz','Hier darf man parken.'],['motorway','Autobahn','Beginn der Autobahn.'],['fuel','Tankstelle','Hier gibt es eine Tankstelle.']]);
T('Перехрестя і пріоритет',[
["у зоні «Tempo 30» діє правило «rechts vor links»","in einer Tempo-30-Zone gilt in der Regel „rechts vor links“.",1,"Зазвичай так, якщо немає знаків пріоритету.","In der Regel ja, wenn keine Vorfahrtzeichen stehen."],
["трамвай, що їде по рейках на проїзній частині, зазвичай має перевагу","Schienenfahrzeuge haben im Regelfall Vorrang.",1,"Трамвай не може об’їхати перешкоду.","Straßenbahnen können nicht ausweichen."],
["на кільці без знака «Vorfahrt gewähren» при в’їзді діє «rechts vor links»","In einem Kreisverkehr ohne Zeichen „Vorfahrt gewähren“ gilt „rechts vor links“.",1,"Тоді кільце не має пріоритету.","Dann hat der Kreis keine Vorfahrt."],
["той, хто виїжджає з зони «verkehrsberuhigter Bereich» на іншу дорогу, має дати перевагу тим, хто на дорозі","Wer aus einem verkehrsberuhigten Bereich herausfährt, muss Vorfahrt gewähren.",1,"Так, як і з приватної території.","Wie beim Ausfahren aus einem Grundstück."],
["у «verkehrsberuhigter Bereich» пішоходи можуть займати всю ширину дороги","Im verkehrsberuhigten Bereich dürfen Fußgänger die Straße in ganzer Breite benutzen.",1,"Вони мають перевагу.","Sie haben Vorrang."],
["велосипедист, що їде (не веде) через «зебру», має перевагу, як і пішохід","Ein Radfahrer, der über den Zebrastreifen fährt, hat wie ein Fußgänger Vorrang.",0,"Лише пішоходи (і ті, хто веде велосипед).","Nur Fußgänger (und Radfahrer, die schieben)."],
["зелена стрілка-табличка дозволяє повернути праворуч на червоне без зупинки","Der grüne Pfeil erlaubt das Rechtsabbiegen bei Rot ohne anzuhalten.",0,"Спершу потрібно зупинитись.","Zuerst muss man anhalten."],
["якщо світлофор не працює, діють знаки або правило «rechts vor links»","Bei ausgefallener Ampel gelten die Verkehrszeichen oder „rechts vor links“.",1,"Світлофор вимкнений.","Die Ampel ist außer Betrieb."],
["водій, що повертає ліворуч, має займати місце ближче до осьової лінії","Wer links abbiegen will, ordnet sich zur Mitte hin ein.",1,"Перебудовуйтесь заздалегідь.","Rechtzeitig einordnen."],
["перед поворотом на велосипедну смугу слід виконати погляд через плече","Vor dem Abbiegen über einen Radweg ist ein Schulterblick nötig.",1,"Щоб не збити велосипедиста.","Um Radfahrer nicht zu gefährden."],
["водій з правом переваги може вимагати її за будь-яку ціну","Wer Vorfahrt hat, darf sie in jedem Fall erzwingen.",0,"Треба уникати небезпеки.","Gefahr muss vermieden werden."],
["під час зміни смуги потрібно подати сигнал і подивитись через плече","Beim Fahrstreifenwechsel blinkt man und wirft einen Schulterblick.",1,"Перевірка «мертвої зони».","Toter Winkel kontrollieren."],
["автомобіль, що наближається з боку праворуч, обов’язково пропускають навіть на головній дорозі зі знаком","Auf einer Vorfahrtstraße muss man Fahrzeuge von rechts durchlassen.",0,"На Vorfahrtstraße ви маєте перевагу.","Auf der Vorfahrtstraße hat man Vorfahrt."],
["знак «Vorfahrt gewähren» зобов’язує зупинитись, якщо потрібно, щоб не заважати","Bei „Vorfahrt gewähren“ muss man warten, wenn man sonst den bevorrechtigten Verkehr behindern würde.",1,"Зупинка за потреби.","Halten nur wenn nötig."],
["водій, що обганяє, не має переваги перед тими, хто повертає ліворуч попереду","Wer überholt, hat Vorrang vor einem vorausfahrenden Linksabbieger.",0,"Той, хто повертає, має перевагу, якщо подав сигнал.","Der Linksabbieger hat Vorrang, wenn er angezeigt hat."],
]);
T('Світлофори і регулювальник',[
["жовтий сигнал сигналізує, що зараз ввімкнеться червоний","Gelb zeigt an, dass gleich Rot folgt.",1,"Зупиняйтесь, якщо це безпечно.","Anhalten, wenn möglich."],
["червоний і жовтий разом означають, що можна їхати","Rot und Gelb zusammen erlauben die Weiterfahrt.",0,"Це підготовка до зеленого.","Es kündigt Grün an."],
["сигнали регулювальника мають перевагу над світлофором","Zeichen der Polizei gehen den Ampeln vor.",1,"Так.","So ist es."],
["миготливе жовте світло світлофора означає «Achtung» і не регулює рух","Gelb blinkend warnt und regelt den Verkehr nicht.",1,"Діють правила пріоритету.","Vorfahrtsregeln gelten."],
["стоп-лінія перед світлофором розміщена, щоб авто зупинялись за нею","Die Haltlinie vor der Ampel zeigt, wo man bei Rot anhalten muss.",1,"Зупиняйтесь перед лінією.","Vor der Linie anhalten."],
["зелений сигнал для пішоходів гарантує безпечний перехід у кожній ситуації","Grün für Fußgänger garantiert immer einen gefahrlosen Übergang.",0,"Слід перевіряти й авто, що повертають.","Auch auf abbiegende Fahrzeuge achten."],
["при червоному на переході водії мають зупинитись, навіть якщо пішохід ще не вступив на дорогу","Bei Rot muss man auch dann halten, wenn noch kein Fußgänger auf der Fahrbahn ist.",1,"Правило діє завжди.","Gilt immer."],
]);
T('Знаки: пріоритет і заборони',[
["трикутні знаки з червоною облямівкою — знаки небезпеки","Dreieckige Zeichen mit rotem Rand sind Gefahrzeichen.",1,"Це Gefahrzeichen.","Das sind Gefahrzeichen."],
["круглі знаки з червоною облямівкою означають заборону або обмеження","Runde Zeichen mit rotem Rand sind Verbots- oder Beschränkungszeichen.",1,"Vorschriftzeichen.","Verbotszeichen."],
["блакитні круглі знаки означають приписи (Gebote)","Runde blaue Zeichen sind Gebotszeichen.",1,"Обов’язково виконати.","Müssen befolgt werden."],
["знак «Eingeschränktes Haltverbot» дозволяє зупинку до 3 хвилин","Beim eingeschränkten Haltverbot ist Halten bis 3 Minuten erlaubt.",1,"Без права паркуватись.","Parken ist verboten."],
["знак «Absolutes Haltverbot» забороняє і зупинку, і стоянку","Das absolute Haltverbot untersagt Halten und Parken.",1,"Ні зупинка, ні стоянка.","Weder Halten noch Parken."],
["знак перекреслений ромб означає кінець головної дороги","Der durchgestrichene gelbe Rhombus bedeutet das Ende der Vorfahrtstraße.",1,"Після нього діє «rechts vor links» або знаки.","Dann gilt „rechts vor links“ oder Zeichen."],
["знаки обмеження швидкості діють до наступного знака, що їх скасовує","Geschwindigkeitsbeschränkungen gelten bis zum Aufhebungszeichen.",1,"Або до кінця зони.","Oder bis zum Zonenende."],
["знак «Überholverbot» стосується тільки вантажівок","Das Überholverbot gilt nur für Lkw.",0,"Для всіх багатодоріжкових Kfz.","Für alle mehrspurigen Kfz."],
["додаткова табличка з тривалістю під знаком уточнює обсяг дії","Ein Zusatzzeichen kann Geltungsbereich oder -zeit einschränken.",1,"Читайте таблички.","Zusatzzeichen beachten."],
["знак «Vorfahrt gewähren» може стояти з додатковою табличкою «300 м», яка вказує відстань до перехрестя","Ein Zusatzzeichen „300 m“ gibt die Entfernung bis zur Kreuzung an.",1,"Попередження.","Vorankündigung."],
["знак «Wenden verboten» не діє на автобані","Das Wendeverbot gilt auf Autobahnen nicht.",0,"На автобані розвертатись заборонено завжди.","Auf Autobahnen ist Wenden stets verboten."],
]);
T('Знаки: попереджувальні',[
["знак «Schleudergefahr» вимагає плавного гальмування й зниження швидкості","Bei Schleudergefahr muss man die Geschwindigkeit senken und sanft bremsen.",1,"Підвищена ймовірність заносу.","Erhöhte Rutschgefahr."],
["знак «Kinder» вказує на можливу присутність дітей і вимагає знизити швидкість","Das Zeichen „Kinder“ verlangt Vorsicht und geringere Geschwindigkeit.",1,"Бути готовим гальмувати.","Bremsbereit sein."],
["знак «Baustelle» не вимагає особливої уваги, якщо ремонтників не видно","Bei „Baustelle“ muss man nur vorsichtig sein, wenn man Arbeiter sieht.",0,"Попереджає про потенційну небезпеку завжди.","Warnt immer."],
["знак «Gefahrstelle» (знак оклику) попереджає про небезпеку, не вказану іншими знаками","Das Zeichen „Gefahrstelle“ warnt vor einer Gefahr, die ein anderes Zeichen nicht benennt.",1,"Зазвичай разом із табличкою.","Meist mit Zusatzzeichen."],
["перед залізничним переїздом без шлагбаума треба зупинитись при червоному світлі","Vor dem Bahnübergang mit rotem Blinklicht muss man warten.",1,"Рух заборонено.","Weiterfahrt verboten."],
["знак «Andreaskreuz» (Андріївський хрест) означає, що рейковий транспорт має перевагу","Das Andreaskreuz zeigt, dass Schienenfahrzeuge Vorrang haben.",1,"Так.","Ja."],
["після проїзду одного поїзда переїзд можна перетинати без перевірки","Nach einem Zug darf man den Bahnübergang ohne Vorsicht überqueren.",0,"Може наближатись другий поїзд.","Ein zweiter Zug kann kommen."],
]);
T('Розмітка',[
["суцільна лінія по осі дороги не можна перетинати","Eine durchgezogene Mittellinie darf nicht überfahren werden.",1,"Так.","Ja."],
["переривчаста лінія розділяє смуги й дозволяє перетин за правилами","Eine unterbrochene Linie darf unter Beachtung der Regeln überfahren werden.",1,"Лише безпечно.","Nur gefahrlos."],
["лінія з довгими штрихами та короткими проміжками попереджає про небезпеку","Eine Warnlinie (lange Striche, kurze Lücken) warnt vor Gefahr.",1,"Попереджувальна лінія.","Sie warnt vor Gefahr."],
["заштрихована зона (Sperrfläche) дозволяє їхати, якщо дорога вільна","Die schraffierte Sperrfläche darf befahren werden, wenn die Straße frei ist.",0,"Вона не призначена для руху.","Sie darf nicht befahren werden."],
["біла стоп-лінія вказує місце зупинки","Die Haltlinie zeigt, wo man anhalten muss.",1,"Перед лінією.","Vor der Linie."],
["жовта зигзагоподібна лінія біля тротуару вказує на заборону зупинки в зоні зупинки транспорту","Eine gelbe Zickzacklinie am Fahrbahnrand kennzeichnet einen Haltestellenbereich mit Halteverbot.",1,"Для громадського транспорту.","Für den ÖPNV."],
["стрілки на смугах показують дозволені напрямки руху для цієї смуги","Pfeile auf den Fahrstreifen zeigen die erlaubten Fahrtrichtungen.",1,"Дотримуйтесь стрілок.","Pfeile beachten."],
]);
T('Світло і сигнали',[
["вдень рекомендується їхати з увімкненим ближнім світлом","Auch am Tag wird Abblendlicht empfohlen.",1,"Але це не обов’язково.","Nicht Pflicht."],
["аварійну сигналізацію можна вмикати, щоб паркуватись у забороненому місці","Mit Warnblinker darf man im Halteverbot parken.",0,"Вона не дає права.","Er gibt kein Recht dazu."],
["при поганій видимості потрібно вмикати світло навіть удень","Bei schlechter Sicht muss auch tagsüber Licht eingeschaltet werden.",1,"Туман, дощ, сніг.","Nebel, Regen, Schnee."],
["світло фар слід перемикати, коли ви наближаєтесь до зустрічного авто","Bei Gegenverkehr ist auf Abblendlicht umzuschalten.",1,"Щоб не засліпити.","Um nicht zu blenden."],
["вмикати Fernlicht дозволено при тумані","Bei Nebel ist Fernlicht empfehlenswert.",0,"Воно відбивається.","Es wird reflektiert."],
]);
T('Алкоголь і випробувальний термін',[
["у випробувальний термін алкоголь заборонений повністю","In der Probezeit gilt Alkoholverbot (0,0 ‰).",1,"Так.","Ja."],
["після 21 року у водія без Probezeit гранична норма 0,5 ‰","Fahrer ohne Probezeit über 21 haben die Grenze 0,5 ‰.",1,"Так.","Ja."],
["при 1,1 ‰ і більше водій несе кримінальну відповідальність незалежно від поведінки","Ab 1,1 ‰ ist man absolut fahruntüchtig und macht sich strafbar.",1,"Так.","Ja."],
["відмовитись від перевірки на алкоголь без наслідків можна","Man kann die Atemalkoholprobe folgenlos verweigern.",0,"Може бути узята кров примусово.","Es kann eine Blutprobe angeordnet werden."],
["енергетичні напої знижують ефект алкоголю","Energy-Drinks senken die Wirkung von Alkohol.",0,"Вони лише маскують втому.","Sie überdecken nur die Müdigkeit."],
["наркотики й деякі ліки можуть бути причиною позбавлення права","Drogen und manche Medikamente können zum Führerscheinentzug führen.",1,"Так.","Ja."],
]);
T('Права та документи',[
["водій зобов’язаний мати при собі посвідчення та Zulassungsbescheinigung Teil I","Fahrer müssen Führerschein und Zulassungsbescheinigung Teil I mitführen.",1,"Так.","Ja."],
["Fahrzeugbrief (Zulassungsbescheinigung Teil II) слід завжди возити в автомобілі","Teil II sollte stets im Auto liegen.",0,"Краще зберігати вдома.","Besser zu Hause aufbewahren."],
["перед виїздом потрібно перевірити справність шин і освітлення","Vor der Fahrt prüft man Reifen und Beleuchtung.",1,"Так.","Ja."],
["водій відповідає за те, що автомобіль придатний до руху","Der Fahrer ist für die Verkehrssicherheit des Fahrzeugs verantwortlich.",1,"Так.","Ja."],
["HU без наліпки дозволена, якщо власник повідомив TÜV","Fahren ohne gültige HU ist erlaubt, wenn man den TÜV informiert hat.",0,"Потрібна дійсна наліпка.","Eine gültige HU-Plakette ist nötig."],
["категорія B дозволяє тягнути причіп до 750 кг","Mit Klasse B darf man Anhänger bis 750 kg ziehen.",1,"Так (більше — BE/B96).","Ja (mehr: BE/B96)."],
["Fahrerlaubnis на пробний термін можна повернути після порушень лише в особливих випадках","Eine entzogene Fahrerlaubnis kann nach Verstößen nur unter Bedingungen neu erteilt werden.",1,"Часто потрібна MPU.","Oft ist eine MPU nötig."],
]);
T('Зупинка і стоянка',[
["парковка в зоні «Parkverbot» довше 3 хв порушує правила","Wer länger als 3 Minuten im eingeschränkten Haltverbot steht, parkt unerlaubt.",1,"Так.","Ja."],
["стоянка на узбіччі автобану дозволена на 10 хв","Auf dem Seitenstreifen der Autobahn darf man 10 Minuten parken.",0,"Лише в аварії.","Nur bei Panne."],
["заборонено паркуватись на пішохідному переході","Auf Fußgängerüberwegen ist Parken verboten.",1,"Так.","Ja."],
["авто на тротуарі припустиме, якщо воно не заважає пішоходам","Parken auf dem Gehweg ist erlaubt, wenn man Fußgänger nicht stört.",0,"Лише зі знаком.","Nur mit Zeichen."],
["за допомогою диска можна парувати довше за вказаний у таблиці час","Mit der Parkscheibe darf man länger als erlaubt stehen.",0,"Ні.","Nein."],
]);
T('Автомагістраль і особливі умови',[
["на автобані вантажівки понад 3,5 т не можуть обганяти при великому русі, якщо діє заборона","Für Lkw über 3,5 t kann ein Überholverbot gelten.",1,"Знак «Überholverbot für Lkw».","Mit Verkehrszeichen."],
["на автобані треба тримати дистанцію приблизно половину швидкості в метрах","Auf der Autobahn gilt als Faustregel der halbe Tachowert als Abstand in Metern.",1,"Так.","Ja."],
["при руху по автобані в дощ швидкість треба зменшити","Bei Regen auf der Autobahn muss man die Geschwindigkeit verringern.",1,"Так.","Ja."],
["після зіткнення на автобані краще залишитись у машині на смузі руху","Nach einem Unfall auf der Autobahn bleibt man am besten im Auto auf der Fahrbahn.",0,"Відійти за відбійник.","Hinter die Leitplanke gehen."],
["на автобані рух заднім ходом припустимий, якщо ви проїхали з’їзд","Rückwärtsfahren auf der Autobahn ist erlaubt, wenn man die Ausfahrt verpasst hat.",0,"Заборонено.","Verboten."],
["правий ряд — основний для руху","Man fährt auf der Autobahn grundsätzlich rechts.",1,"Так.","Ja."],
["слід надати місце транспорту, що з’їжджає або в’їжджає, якщо це безпечно","Man sollte Einfädelnden Platz machen, wenn es sicher möglich ist.",1,"Так.","Ja."],
]);
T('Пішоходи і велосипедисти',[
["велосипедисти зобов’язані їздити на велодоріжці, якщо є знак «Radweg»","Radfahrer müssen den Radweg benutzen, wenn er beschildert ist.",1,"Так.","Ja."],
["велосипедист може їхати по тротуару, якщо поспішає","Radfahrer dürfen auf dem Gehweg fahren, wenn sie es eilig haben.",0,"Ні.","Nein."],
["водій має бути особливо обережним біля дитячого майданчика","Vor Spielplätzen ist besondere Vorsicht geboten.",1,"Діти непередбачувані.","Kinder sind unberechenbar."],
["пішохід має переходити дорогу, дивлячись на обидві сторони","Fußgänger sollen sich beim Überqueren nach beiden Seiten umsehen.",1,"Так.","Ja."],
["водій має знизити швидкість, якщо бачить пішохода з білою тростиною","Bei Blinden mit weißem Stock muss man besonders vorsichtig sein.",1,"Пропустіть.","Durchlassen."],
["вночі велосипед має бути обладнаний світлом і світловідбивачами","Nachts muss ein Fahrrad Licht und Rückstrahler haben.",1,"Так.","Ja."],
["велосипедисти можуть їхати поруч на будь-якій дорозі","Radfahrer dürfen auf jeder Straße nebeneinander fahren.",0,"Лише якщо не заважають.","Nur wenn niemand behindert wird."],
]);
T('ДТП і перша допомога',[
["перша допомога — це обов’язок кожного учасника руху","Erste Hilfe ist für jeden Verkehrsteilnehmer Pflicht.",1,"Так.","Ja."],
["кровотечу з кінцівки зупиняють пов’язкою й підняттям кінцівки","Eine Blutung an der Gliedmaße stillt man mit Druck und ggf. Hochlagern.",1,"Так.","Ja."],
["непритомного кладуть у стабільне бокове положення, якщо він не дихає","Eine nicht atmende Person legt man in die stabile Seitenlage.",0,"Тоді потрібна реанімація.","Dann ist Wiederbelebung nötig."],
["при зупинці серця натискання виконують із частотою 100–120 на хвилину","Bei Herzstillstand drückt man 100–120-mal pro Minute.",1,"Так.","Ja."],
["глибина натискань при реанімації дорослого — близько 5–6 см","Die Drucktiefe beim Erwachsenen beträgt etwa 5–6 cm.",1,"Так.","Ja."],
["при опіку слід одразу мазати рану олією","Bei Verbrennungen sollte man sofort Öl auftragen.",0,"Охолоджуйте водою.","Mit Wasser kühlen."],
["автоматичний дефібрилятор (AED) можуть використовувати й непрофесіонали","Ein AED darf auch von Laien eingesetzt werden.",1,"Так.","Ja."],
["після ДТП потрібно виставити знак аварійної зупинки","Nach einem Unfall stellt man das Warndreieck auf.",1,"Так.","Ja."],
["можна залишити постраждалого, якщо ви поспішаєте","Man darf einen Verletzten allein lassen, wenn man es eilig hat.",0,"Ні.","Nein."],
["викликати швидку допомогу 112 можна безкоштовно з будь-якого телефону","Der Notruf 112 ist von jedem Telefon aus kostenlos.",1,"Так.","Ja."],
]);
T('Безпека руху і техніка водіння',[
["ремінь безпеки захищає лише водія","Der Sicherheitsgurt schützt nur den Fahrer.",0,"Всіх пасажирів.","Alle Insassen."],
["дитину до 12 років і менше 150 см потрібно пристібати в дитячому кріслі","Kinder unter 12 Jahren und unter 150 cm brauchen einen Kindersitz.",1,"Так.","Ja."],
["подушка безпеки заміняє ремінь","Der Airbag ersetzt den Sicherheitsgurt.",0,"Лише доповнює.","Er ergänzt ihn nur."],
["при втомі краще випити кави й їхати далі","Bei Müdigkeit hilft Kaffee, um weiterzufahren.",0,"Потрібно відпочити.","Man muss Pause machen."],
["обидві руки на кермі краще для контролю над авто","Beide Hände am Lenkrad verbessern die Kontrolle.",1,"Так.","Ja."],
["заторможування двигуном допомагає на крутих спусках","Motorbremse hilft bei steilen Gefällen.",1,"Так.","Ja."],
["у слизькому повороті краще різко гальмувати","In einer rutschigen Kurve sollte man scharf bremsen.",0,"Гальмуйте до повороту.","Vor der Kurve bremsen."],
["дистанція до авто попереду має зростати зі швидкістю","Der Abstand zum Vordermann muss mit der Geschwindigkeit wachsen.",1,"Так.","Ja."],
["телефон за кермом без handsfree заборонений","Das Telefonieren ohne Freisprecheinrichtung am Steuer ist verboten.",1,"Так.","Ja."],
["без ABS у екстреній ситуації слід гальмувати переривчасто","Ohne ABS bremst man in der Not stotternd.",1,"Щоб не заблокувати колеса.","Damit die Räder nicht blockieren."],
["сліпа зона — це зона, яку водій не бачить у дзеркалах","Der tote Winkel ist ein Bereich, den man in den Spiegeln nicht sieht.",1,"Підгляньте через плече.","Schulterblick."],
["на швидкості 50 км/год авто проїжджає приблизно 14 метрів за секунду","Bei 50 km/h legt ein Auto etwa 14 m pro Sekunde zurück.",1,"Так.","Ja."],
["при аквапланінгу слід різко повернути кермо","Bei Aquaplaning muss man das Lenkrad scharf einschlagen.",0,"Ні.","Nein."],
["на мокрій дорозі потрібно збільшити дистанцію","Bei Nässe vergrößert man den Abstand.",1,"Так.","Ja."],
["вантаж слід закріпити так, щоб він не зміщувався","Ladung muss gegen Verrutschen gesichert werden.",1,"Так.","Ja."],
]);
T('Технічний стан і документи',[
["у Німеччині літні й зимові шини можна змішувати на одній осі","Sommer- und Winterreifen dürfen auf einer Achse gemischt werden.",0,"Ні.","Nein."],
["глибина протектора менше 1,6 мм — це порушення","Unter 1,6 mm Profiltiefe ist verboten.",1,"Так.","Ja."],
["справне світло і стоп-сигнали не важливі для безпеки","Funktionierende Beleuchtung ist für die Sicherheit unwichtig.",0,"Дуже важливі.","Sehr wichtig."],
["несправні амортизатори збільшують гальмівний шлях","Defekte Stoßdämpfer verlängern den Bremsweg.",1,"Так.","Ja."],
["рівень масла слід перевіряти на холодному двигуні","Den Ölstand prüft man am besten bei kaltem Motor.",1,"Так.","Ja."],
["страхування відповідальності (Haftpflicht) обов’язкове для кожного авто","Die Haftpflichtversicherung ist für jedes Kfz Pflicht.",1,"Так.","Ja."],
]);
T('Ризик і поведінка',[
["водій має пристосовувати швидкість до умов, а не лише до ліміту","Man muss die Geschwindigkeit den Verhältnissen anpassen, nicht nur dem Limit.",1,"Так.","Ja."],
["агресивна їзда збільшує ризик ДТП","Aggressives Fahren erhöht das Unfallrisiko.",1,"Так.","Ja."],
["у складній ситуації потрібно зберігати спокій","In schwierigen Situationen bewahrt man Ruhe.",1,"Так.","Ja."],
["правила руху потрібні для безпеки всіх учасників","Verkehrsregeln dienen der Sicherheit aller.",1,"Так.","Ja."],
["упевненість водія важливіша за правила","Selbstvertrauen ist wichtiger als die Regeln.",0,"Ні.","Nein."],
["заборонено блокувати рух без поважної причини","Es ist verboten, den Verkehr ohne triftigen Grund zu behindern.",1,"Так.","Ja."],
["водій відповідає за свої дії навіть при незнанні правил","Unwissenheit schützt vor Strafe nicht.",1,"Так.","Ja."],
]);
T('Довкілля і економне водіння',[
["економне водіння зменшує витрату пального й викиди","Sparsames Fahren senkt Verbrauch und Emissionen.",1,"Так.","Ja."],
["різке прискорення збільшує витрату пального","Starkes Beschleunigen erhöht den Verbrauch.",1,"Так.","Ja."],
["при тривалій зупинці двигун краще вимкнути","Bei längerem Halt sollte man den Motor abstellen.",1,"Так.","Ja."],
["зайвий вантаж на даху підвищує витрату пального","Zusätzliche Dachlast erhöht den Verbrauch.",1,"Так.","Ja."],
["недостатній тиск у шинах зменшує витрату пального","Zu geringer Reifendruck senkt den Verbrauch.",0,"Збільшує.","Er erhöht ihn."],
["зелена екологічна наліпка дозволяє в’їзд до зон з обмеженнями","Die grüne Plakette erlaubt die Einfahrt in Umweltzonen.",1,"Так.","Ja."],
["рух на високій передачі за низьких обертів зменшує шум і витрату","Früh hochschalten spart Kraftstoff und senkt Lärm.",1,"Так.","Ja."],
]);
})();
