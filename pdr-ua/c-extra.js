// Додаткові питання для DE і FR (до 500+).
(()=>{const D=window.PACKS.de,F=window.PACKS.fr;
const td=(t,l)=>D.TF(t,l,{uk:['Вірно','Невірно'],loc:['Richtig','Falsch']}),tf=(t,l)=>F.TF(t,l,{uk:['Вірно','Невірно'],loc:['Vrai','Faux']});
td('Загальні положення',[
["у Німеччині діє правостороння система руху з правилом «rechts vor links» на рівнозначних перехрестях","In Deutschland gilt Rechtsverkehr und an gleichrangigen Kreuzungen „rechts vor links“.",1,"Так.","Ja."],
["поліцейський може зупинити водія для перевірки без підстав","Die Polizei darf Fahrzeuge zu allgemeinen Verkehrskontrollen anhalten.",1,"Так.","Ja."],
["водій повинен виконувати вказівки регулювальника навіть якщо вони суперечать знакам","Weisungen der Polizei gehen Verkehrszeichen vor.",1,"Так.","Ja."],
["штрафні бали у Flensburg списуються автоматично після кількох років без порушень","Punkte in Flensburg verfallen nach Ablauf der Tilgungsfrist.",1,"Так.","Ja."],
["рух на автобані заднім ходом допустимий у разі помилки з’їзду","Rückwärtsfahren zur verpassten Ausfahrt ist erlaubt.",0,"Заборонено.","Verboten."],
["після зупинки на «Stop» слід їхати вперед, навіть якщо рух не видно","Nach dem Halt am Stoppschild darf man fahren, auch wenn die Sicht blockiert ist.",0,"Потрібно просуватись до видимості.","Man tastet sich bis zur Sicht vor."],
["автомобіль можна залишити з увімкненим двигуном біля школи на кілька хвилин","Man darf den Motor vor einer Schule minutenlang laufen lassen.",0,"Заборонено без потреби.","Unnötiger Lärm und Abgase sind verboten."],
["при русі в колоні потрібно залишати інтервал для автомобілів, що виїжджають","In der Kolonne lässt man Lücken für Ausfahrende, wenn es sicher ist.",1,"Так.","Ja."],
["водій має використовувати зовнішні дзеркала й дзеркало заднього виду перед кожним маневром","Vor jedem Fahrmanöver sind die Spiegel zu benutzen.",1,"Так.","Ja."],
["на автобані заборонено використовувати дальнє світло під час обгону","Auf der Autobahn darf man beim Überholen mit Fernlicht blenden.",0,"Не можна засліплювати.","Man darf nicht blenden."],
]);
td('Безпека руху і техніка водіння',[
["автомобіль із несправним стоп-сигналом можна використовувати, якщо їхати повільно","Mit defekten Bremsleuchten darf man weiterfahren, wenn man langsam ist.",0,"Ні.","Nein."],
["при русі в тунелі слід дотримуватись безпечної дистанції та не зупинятись","Im Tunnel hält man Abstand und hält nicht an.",1,"Так.","Ja."],
["зимові шини підвищують безпеку при температурі нижче +7 °C","Winterreifen erhöhen unter etwa 7 °C die Sicherheit.",1,"Так.","Ja."],
["літні шини краще зчіплюються при ожеледі","Sommerreifen haften bei Eis besser.",0,"Ні.","Nein."],
["різка зміна смуги без сигналу припустима","Spurwechsel ohne Blinker sind erlaubt.",0,"Ні.","Nein."],
["подушка безпеки спрацьовує лише разом із ременем безпеки ефективно","Der Airbag wirkt am besten zusammen mit dem Gurt.",1,"Так.","Ja."],
["перед гальмуванням на слизькій дорозі слід зменшити швидкість заздалегідь","Auf glatter Straße vermeidet man starkes Bremsen und passt die Geschwindigkeit früh an.",1,"Так.","Ja."],
["людям, що страждають на сонливість, краще їхати вночі","Wer müde ist, fährt besser nachts.",0,"Ні.","Nein."],
["вітер може збити авто з траєкторії, тому на мостах слід бути обережнішим","Seitenwind kann das Fahrzeug versetzen, besonders auf Brücken.",1,"Так.","Ja."],
["вантаж над кабіною не має впливу на стабільність","Dachlast beeinflusst die Fahrstabilität nicht.",0,"Впливає.","Sie wirkt sich aus."],
]);
td('Пішоходи і велосипедисти',[
["велосипедисти мають пропускати автомобілі зліва на перехресті з правилом «rechts vor links»","Radfahrer unterliegen ebenfalls der Regel „rechts vor links“.",1,"Так.","Ja."],
["пішохід може перейти на червоне, якщо поблизу немає авто","Fußgänger dürfen bei Rot gehen, wenn kein Auto kommt.",0,"Ні.","Nein."],
["водії мають пропускати пішоходів, що переходять дорогу на зелений при повороті","Abbieger müssen Fußgänger durchlassen.",1,"Так.","Ja."],
["діти до 8 років зобов’язані їздити тротуаром","Kinder bis 8 Jahre müssen den Gehweg benutzen.",1,"Так.","Ja."],
["на велодоріжці в обидва боки можна рухатись без обмежень","Auf Radwegen in beiden Richtungen fährt man nur, wenn es ausgeschildert ist.",1,"Так.","Ja."],
]);
tf('Загальні положення',[
["у Франції рух правосторонній із пріоритетом праворуч на перехрестях без знаків","en France, on roule à droite, avec priorité à droite sans signalisation.",1,"Так.","Oui."],
["поліція може перевіряти водіїв без причини","les forces de l’ordre peuvent contrôler les conducteurs sans motif.",1,"Так.","Oui."],
["правила діють однаково для водіїв легкових і вантажних авто","les règles du Code s’appliquent à tous les usagers.",1,"Так.","Oui."],
["водій може використовувати радар-детектор для уникнення штрафів","on peut utiliser un détecteur de radar.",0,"Заборонено.","Interdit."],
["перед поворотом слід включити покажчик заздалегідь","avant de tourner, on met son clignotant à l’avance.",1,"Так.","Oui."],
["на дорозі з трьома смугами в одному напрямку можна їхати по лівій без потреби","sur trois voies, on peut rouler à gauche sans nécessité.",0,"Тримайтесь правіше.","Garder la droite."],
["водії мають надавати перевагу автобусам, що виїжджають із зупинки в населеному пункті","en agglomération, on cède au bus qui quitte son arrêt.",1,"Так.","Oui."],
["ремінь безпеки повинен бути пристібнутий навіть на короткі поїздки","la ceinture se porte même pour un court trajet.",1,"Так.","Oui."],
["вказівник повороту потрібно вимикати після маневру","on coupe le clignotant après la manœuvre.",1,"Так.","Oui."],
["дозволено їхати по смузі автобусів, якщо немає автобусів","on peut rouler dans la voie de bus s’il n’y a pas de bus.",0,"Заборонено.","Interdit."],
]);
tf('Безпека руху і техніка водіння',[
["відстань безпеки на мокрій дорозі слід збільшити","sur route mouillée, on augmente la distance de sécurité.",1,"Так.","Oui."],
["езда з підвищеним тиском у шинах підвищує зчеплення","des pneus trop gonflés améliorent toujours l’adhérence.",0,"Ні.","Non."],
["вночі швидкість має дозволяти зупинитись у межах освітленої зони","la nuit, la vitesse doit permettre de s’arrêter dans la zone éclairée.",1,"Так.","Oui."],
["сліпа зона створюється стійками та дзеркалами","l’angle mort est créé par les montants et les rétroviseurs.",1,"Так.","Oui."],
["різке гальмування на слизькій дорозі безпечніше, ніж плавне","sur chaussée glissante, un freinage brusque est plus sûr.",0,"Ні.","Non."],
["подушка безпеки замінює ремінь","l’airbag peut remplacer la ceinture.",0,"Ні.","Non."],
["при заносі слід кермувати в бік заносу й скинути газ","en cas de dérapage, on corrige dans le sens du dérapage et on lève le pied.",1,"Так.","Oui."],
["швидкість слід підбирати відповідно до дорожніх умов, а не лише ліміту","on adapte la vitesse aux conditions, pas seulement à la limite.",1,"Так.","Oui."],
["при русі в тунелі не слід перестроюватись без потреби","dans un tunnel, on évite de changer de voie inutilement.",1,"Так.","Oui."],
["зловживання телефоном за кермом збільшує ризик ДТП у кілька разів","le téléphone au volant multiplie le risque d’accident.",1,"Так.","Oui."],
]);
tf('Обгін і роз’їзд',[
["не можна обганяти поблизу залізничного переїзду","il est interdit de dépasser à l’approche d’un passage à niveau.",1,"Так.","Oui."],
["на дорозі з розділювальною смугою обгін праворуч у деяких випадках допускається","sur route à plusieurs voies, certains dépassements à droite sont admis.",1,"Так.","Oui."],
["при обгоні потрібно скоротити дистанцію до обганяного авто до мінімуму","pour dépasser, il faut coller le véhicule à dépasser.",0,"Ні.","Non."],
["обганяти заборонено біля гребеня пагорба без видимості","il est interdit de dépasser avant un sommet de côte sans visibilité.",1,"Так.","Oui."],
]);
})();
