// США: питання «що робити біля цього знака» + форми й кольори знаків.
(()=>{const B=window.PACKS.us,S=window.SIGNS;
const A=[ // знак, дія (en), дія (uk), хибна1 en/uk, хибна2 en/uk
['stop','Stop completely, then go when it is clear','Повністю зупинитися, потім їхати, коли вільно','Slow down and roll through','Сповільнитися й прокотитися','Stop only if police are present','Зупинятися лише за поліції'],
['yield','Slow down and give way to others','Сповільнитися й дати дорогу','Go first, others must wait','Їхати першим','Speed up to merge ahead','Прискоритися'],
['speed','Drive no faster than 65 mph','Не перевищувати 65 миль/год','Drive at least 65 mph in any weather','Їхати щонайменше 65 за будь-якої погоди','Treat 65 as a suggestion','Вважати це порадою'],
['dne','Do not enter that road','Не в’їжджати на цю дорогу','Enter slowly','В’їхати повільно','Enter if no one is coming','В’їхати, якщо нікого немає'],
['wrong','Stop safely and turn around when you can','Безпечно зупинитися й розвернутися','Keep going to the next exit','Їхати далі до з’їзду','Flash lights and continue','Блимнути фарами й їхати'],
['oneway','Travel only in the arrow’s direction','Рухатися лише за стрілкою','Drive either way carefully','Їхати в обох напрямках','Back up against the arrow','Здавати назад проти стрілки'],
['nouturn','Do not make a U-turn here','Не розвертатися тут','Turn around if the road is empty','Розвернутися, якщо порожньо','Make the U-turn slowly','Розвернутися повільно'],
['noleft','Do not turn left','Не повертати ліворуч','Turn left after signaling','Повернути після сигналу','Turn left only at night','Повертати лише вночі'],
['noright','Do not turn right','Не повертати праворуч','Turn right after a stop','Повернути після зупинки','Turn right if clear','Повернути, якщо вільно'],
['keepright','Pass to the right of the obstacle','Об’їхати праворуч','Pass on the left','Об’їхати ліворуч','Stop before the sign','Зупинитися перед знаком'],
['nopass','Do not pass other vehicles','Не обганяти','Pass quickly','Обігнати швидко','Pass if the other car is slow','Обганяти повільні авто'],
['curveR','Slow down before the right curve','Сповільнитися перед поворотом праворуч','Brake hard inside the curve','Різко гальмувати в повороті','Turn right at once','Негайно повернути'],
['curveL','Slow down before the left curve','Сповільнитися перед поворотом ліворуч','Speed up into the curve','Прискоритися','Move into the oncoming lane','Виїхати на зустрічну'],
['winding','Reduce speed for several curves','Знизити швидкість перед поворотами','Pass slower cars','Обганяти повільних','Keep full highway speed','Тримати повну швидкість'],
['stopAhead','Prepare to stop','Готуватися зупинитися','Stop right at this sign','Зупинитися біля цього знака','Speed up to get through','Прискоритися'],
['yieldAhead','Prepare to give way','Готуватися поступитися','Take the right of way','Брати перевагу','Stop here no matter what','Зупинитися тут обов’язково'],
['signal','Be ready to stop at a traffic light','Бути готовим зупинитися на світлофорі','Run the light if it turns yellow','Проскочити на жовтий','Treat it as a stop sign here','Вважати це «Стоп»'],
['ped','Watch for people and be ready to yield','Стежити за пішоходами й пропускати','Honk so people hurry','Сигналити пішоходам','Pass cars stopped at the crosswalk','Об’їжджати машини біля переходу'],
['school','Slow down and watch for children','Сповільнитися, стежити за дітьми','Keep normal speed','Не змінювати швидкість','Pass the school bus','Обігнати шкільний автобус'],
['merge','Adjust speed and space to merge safely','Узгодити швидкість і проміжок','Stop at the end of the lane every time','Завжди зупинятися в кінці смуги','Block merging cars','Не пускати інших'],
['laneEnds','Signal and change lanes early','Завчасно перешикуватися','Drive onto the shoulder','Їхати узбіччям','Wait until the last foot','Чекати до останнього'],
['twoway','Keep right; expect oncoming traffic','Триматися праворуч, чекати зустрічних','Use both lanes','Їхати обома смугами','Pass in the left lane freely','Вільно обганяти'],
['divided','Keep to the right of the median','Триматися праворуч від розділювача','Drive left of the median','Їхати ліворуч від нього','Stop on the median','Зупинитися на ньому'],
['slippery','Slow down when the road is wet','Сповільнюватися на мокрій дорозі','Brake sharply to test grip','Різко гальмувати для перевірки','Use cruise control','Увімкнути круїз-контроль'],
['hill','Check speed and use a lower gear','Контролювати швидкість, нижча передача','Coast in neutral','Їхати накатом на нейтралі','Ride the brakes all the way','Тримати гальмо весь спуск'],
['deer','Slow down and scan the roadside','Сповільнитися й оглядати узбіччя','Swerve hard at any animal','Різко звертати','Honk continuously and speed up','Сигналити й прискорюватися'],
['bike','Watch for cyclists and give space','Стежити за велосипедистами','Squeeze past closely','Протискатися поруч','Drive in the bike lane','Їхати велосмугою'],
['narrowBridge','Slow down; the bridge is tight','Сповільнитися перед вузьким мостом','Pass on the bridge','Обганяти на мосту','Stop on the bridge','Зупинитися на мосту'],
['shoulder','Stay off the shoulder unless necessary','Не виїжджати на узбіччя без потреби','Use the shoulder to pass','Обганяти узбіччям','Park there anytime','Паркуватися там будь-коли'],
['clearance','Check that your vehicle fits underneath','Переконатися, що пройдете за висотою','Drive under at full speed','Проїхати на повній','Ignore it in any truck','Ігнорувати'],
['rrAhead','Slow down, look and listen for trains','Сповільнитися, дивитися й слухати','Stop on the tracks to look','Зупинитися на коліях','Pass the car ahead','Обігнати машину попереду'],
['crossbuck','Yield to any approaching train','Дати дорогу поїзду','Race the train','Проскочити перед поїздом','Stop on the rails and wait','Чекати на рейках'],
['work','Slow down and be alert for workers','Сповільнитися, стежити за робітниками','Keep the usual speed','Не сповільнюватися','Drive between the cones','Їхати між конусами'],
['flagger','Obey the flagger’s signals','Виконувати сигнали регулювальника','Ignore the flagger if the light is green','Ігнорувати, якщо зелене','Honk and drive through','Посигналити й проїхати'],
['detour','Follow the temporary route','Їхати маршрутом об’їзду','Drive through the closed road','Їхати закритою дорогою','Turn back home','Повернутися додому']];
const rows=A.map(([k,e,u,w1,w1u,w2,w2u])=>['Що треба робити, побачивши цей знак?',[u,w1u,w2u],u+'.','us_'+k,['What should you do when you see this sign?',[e,w1,w2],e+'.']]);
B.G('Знаки: пріоритет і заборони',rows.slice(0,11));B.G('Знаки: попереджувальні',rows.slice(11));
// форма й колір
const M=(l)=>B.G('Знаки: наказові та інформаційні',l.map(([uq,uo,eq,eo,eu,ee])=>[uq,uo,eu,null,[eq,eo,ee]]));
M([
["Яку форму має знак «Стоп»?",["Восьмикутник","Трикутник","Коло","Ромб"],"What shape is a stop sign?",["Octagon","Triangle","Circle","Diamond"],"Лише «Стоп» восьмикутний.","Only stop signs are octagons."],
["Яку форму має знак «Дати дорогу»?",["Трикутник вершиною вниз","Восьмикутник","П’ятикутник","Квадрат"],"What shape is a yield sign?",["Downward-pointing triangle","Octagon","Pentagon","Square"],"Перевернутий трикутник.","An inverted triangle."],
["Що зазвичай означає жовтий ромб?",["Попередження","Заборона","Послуги","Напрямок до міста"],"What does a yellow diamond usually indicate?",["A warning","A prohibition","Services","A city direction"],"Жовтий — застереження.","Yellow warns of hazards."],
["Що означає помаранчевий колір знака?",["Дорожні роботи","Лікарня","Парк","Платна дорога"],"What does an orange sign indicate?",["Construction or maintenance","Hospital","Park","Toll road"],"Тимчасові зони робіт.","Temporary work zones."],
["Що означають сині знаки?",["Послуги для водіїв","Небезпеку","Заборону","Роботи"],"What do blue signs show?",["Motorist services","Danger","Prohibition","Construction"],"Лікарні, пальне, харчування.","Hospitals, gas, food."],
["Що означають зелені знаки?",["Напрямки та відстані","Обмеження","Попередження","Школу"],"What do green signs provide?",["Directions and distances","Restrictions","Warnings","School zones"],"Інформація про маршрут.","Route guidance."],
["Що означають коричневі знаки?",["Місця відпочинку й культурні пам’ятки","Роботи","Обмеження швидкості","Переїзд"],"What do brown signs point to?",["Recreation and cultural sites","Construction","Speed limits","Railroad crossings"],"Парки, пам’ятки.","Parks and historic sites."],
["Що означає форма п’ятикутника?",["Шкільна зона або перехід","Залізничний переїзд","Обгін заборонено","Лікарня"],"What does a pentagon-shaped sign mean?",["School zone or school crossing","Railroad crossing","No passing","Hospital"],"П’ятикутник — школа.","Pentagons mark school areas."],
["Яку форму має попередній знак залізничного переїзду?",["Круглу","Квадратну","Трикутну","Восьмикутну"],"What shape is the advance railroad warning sign?",["Round","Square","Triangular","Octagonal"],"Круглий жовтий.","It is a round yellow sign."],
["Яку форму має знак зони без обгону?",["Видовжений трикутник (вимпел)","Коло","Ромб","Прямокутник угорі"],"What shape marks a no-passing zone?",["Pennant","Circle","Diamond","Vertical rectangle"],"Його ставлять ліворуч.","It is placed on the left side."],
["Що означають білі прямокутні знаки з чорним текстом?",["Правила, яких треба дотримуватись","Лише рекламу","Маршрут об’їзду","Лікарню"],"What do white rectangular signs with black text usually show?",["Regulations you must obey","Advertising","Detours","Hospitals"],"Це регулювальні знаки.","They are regulatory signs."],
["Червоне коло з перекресленою стрілкою означає:",["Маневр заборонений","Маневр обов’язковий","Маневр рекомендований","Кінець заборони"],"A red circle with a slash over an arrow means:",["That movement is prohibited","That movement is required","That movement is advised","The restriction ended"],"Червоний перекреслений круг — заборона.","The red slash prohibits."]]);
})();
