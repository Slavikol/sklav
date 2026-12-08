// США: загальні правила, спільні для більшості штатів (правосторонній рух, милі). Потрібна перевірка людиною за посібником конкретного штату.
(()=>{const B=window.mkPack('us',{name:'США',flag:'🇺🇸',lc:'en',lcLabel:'EN',nameLoc:'United States',
 cfg:{EXAM_QUESTIONS:25,EXAM_MINUTES:30,EXAM_MAX_ERRORS:5},
 note:'У США правила й іспит (knowledge / permit test) відрізняються в кожному штаті. Тут загальні правила; перед іспитом прочитайте посібник водія свого штату (DMV).',
 noteLoc:'Rules and the knowledge (permit) test differ by state. These are general rules; always study your own state’s driver handbook (DMV).',
 meta:{'Алкоголь і випробувальний термін':['🍺','#b45309']},
 topicsLoc:Object.assign({},window.PACKS.gb&&window.PACKS.gb.topicsLoc,{'Алкоголь і випробувальний термін':'Alcohol and drugs','Перехрестя':'Intersections','Швидкість і дистанція':'Speed and following distance'}),
 ui:Object.assign({},window.PACKS.gb&&window.PACKS.gb.ui,{logo:'Permit Test',tag:'DMV knowledge test practice'})});
const T=(t,l)=>B.TF(t,l,{uk:['Вірно','Невірно'],loc:['True','False']});
T('Перехрестя',[
["на перехресті зі знаками «Стоп» з усіх боків першим їде той, хто зупинився першим","at a four-way stop, the driver who stops first goes first.",1,"Так: черговість за порядком прибуття.","Yes. Vehicles go in the order they arrive."],
["якщо дві машини під’їхали до чотиристороннього «Стоп» одночасно, лівий дає дорогу правому","if two cars reach a four-way stop at the same time, the driver on the left yields to the driver on the right.",1,"Так: пріоритет у того, хто праворуч.","Yes. Yield to the vehicle on your right."],
["перед знаком «Стоп» достатньо лише сповільнитися, якщо дорога порожня","at a stop sign it is enough to slow down if the road is empty.",0,"Потрібна повна зупинка.","You must come to a complete stop."],
["повертаючи ліворуч на зелений круглий сигнал, треба пропустити зустрічний транспорт","when turning left on a solid green light, you must yield to oncoming traffic.",1,"Так, без зеленої стрілки поворот не захищений.","Yes. Without a green arrow the turn is not protected."],
["виїжджаючи з приватного проїзду на дорогу, ви маєте перевагу","when entering a road from a driveway, you have the right of way.",0,"Треба дати дорогу транспорту й пішоходам.","You must yield to traffic and pedestrians."],
["заїжджати на перехрестя, якщо за ним затор і ви зупинитесь посередині, заборонено","you should not enter an intersection if traffic would leave you stopped in the middle of it.",1,"Не блокуйте перехрестя.","Do not block the intersection."],
["на кільці перевагу має транспорт, який уже рухається по колу","at a roundabout, traffic already in the circle has the right of way.",1,"Заїжджаючи, дайте дорогу.","Yield when entering."],
["по кільцю в США рухаються проти годинникової стрілки","traffic moves counterclockwise around a roundabout in the United States.",1,"Так, при правосторонньому русі.","Yes, with right-hand traffic."]]);
T('Світлофори і регулювальник',[
["у більшості місць праворуч на червоний можна повернути після повної зупинки, якщо немає забороняючого знака","in most places you may turn right on red after a full stop unless a sign prohibits it.",1,"Спершу зупиніться й пропустіть усіх. У деяких містах це заборонено.","Stop first and yield. Some cities, such as New York City, generally forbid it."],
["миготливий червоний означає те саме, що знак «Стоп»","a flashing red light means the same as a stop sign.",1,"Повна зупинка, потім дати дорогу.","Come to a full stop, then yield."],
["миготливий жовтий означає, що треба обов’язково зупинитися","a flashing yellow light means you must always stop.",0,"Рухайтеся обережно.","Proceed with caution."],
["якщо світлофор не працює, перехрестя проїжджають як із «Стоп» з усіх боків","if a traffic signal is out, treat the intersection as an all-way stop.",1,"Так у більшості штатів.","Yes, in most states."],
["сигнали поліцейського мають перевагу над світлофором","a police officer’s signals override traffic lights.",1,"Виконуйте вказівки поліцейського.","Always follow the officer."],
["на жовтий слід прискоритися, щоб устигнути","you should speed up when the light turns yellow.",0,"Зупиніться, якщо це можна зробити безпечно.","Stop if you can do so safely."]]);
T('Швидкість і дистанція',[
["їхати слід не швидше, ніж безпечно за поточних умов, навіть якщо ліміт вищий","you must not drive faster than is safe for conditions, even if the limit is higher.",1,"Це базове правило швидкості.","This is the basic speed rule."],
["за гарної погоди рекомендована дистанція щонайменше 3 секунди","in good weather you should keep at least a three-second following distance.",1,"Багато штатів радять 3–4 секунди.","Many states recommend three to four seconds."],
["на мокрій чи слизькій дорозі дистанцію треба збільшити","on wet or slippery roads you should increase your following distance.",1,"Гальмівний шлях більший.","Stopping distances are longer."],
["у шкільній зоні діє знижений ліміт швидкості, коли це вказано знаком","school zones have lower posted speed limits.",1,"Стежте за знаками й мигавками.","Watch the signs and flashing beacons."],
["їхати дуже повільно ніколи не є порушенням","driving very slowly is never a violation.",0,"Не можна перешкоджати нормальному руху.","You must not impede normal traffic."],
["аквапланування можливе, коли шини втрачають контакт з дорогою через воду","hydroplaning happens when tires lose contact with the road on a film of water.",1,"Плавно зніміть ногу з газу, не гальмуйте різко.","Ease off the gas; do not brake hard."]]);
T('Пішоходи і велосипедисти',[
["водії мають давати дорогу пішоходам на переході","drivers must yield to pedestrians in a crosswalk.",1,"Це стосується й нерозмічених переходів на перехрестях.","This includes unmarked crosswalks at intersections."],
["можна об’їхати машину, яка зупинилась перед переходом, щоб пропустити пішохода","you may pass a vehicle stopped at a crosswalk to let a pedestrian cross.",0,"Пішохода може бути не видно.","The pedestrian may be hidden from view."],
["людині з білою тростиною або собакою-поводирем треба дати дорогу","you must yield to a person with a white cane or a guide dog.",1,"Зупиніться й чекайте.","Stop and wait."],
["велосипедисти на дорозі мають ті самі права й обов’язки, що й водії","bicyclists on the road generally have the same rights and duties as drivers.",1,"Так у всіх штатах із деякими особливостями.","Yes, with some state-specific rules."],
["обганяючи велосипедиста, треба залишити щонайменше близько 3 футів","when passing a cyclist you should leave at least about three feet.",1,"Багато штатів вимагають щонайменше 3 фути.","Many states require at least three feet."],
["перед поворотом праворуч треба перевірити, чи немає велосипедиста праворуч","before turning right, check for cyclists on your right.",1,"Перевірте дзеркало й сліпу зону.","Check mirrors and your blind spot."]]);
T('Обгін і роз’їзд',[
["суцільна жовта лінія з вашого боку означає, що обганяти не можна","a solid yellow line on your side means you may not pass.",1,"Переривчаста з вашого боку дозволяє обгін, коли безпечно.","A broken line on your side allows passing when safe."],
["подвійну суцільну жовту можна перетнути для обгону","you may cross double solid yellow lines to pass.",0,"Обгін заборонено.","Passing is prohibited."],
["обганяти на підйомі чи повороті з поганою видимістю небезпечно й заборонено","passing on a hill or curve with limited sight distance is prohibited.",1,"Ви не бачите зустрічний транспорт.","You cannot see oncoming traffic."],
["коли вас обганяють, не слід прискорюватися","you should not speed up when another driver is passing you.",1,"Тримайте швидкість і смугу.","Keep your speed and lane."],
["жовта розмітка відокремлює зустрічні напрямки руху","yellow lines separate traffic moving in opposite directions.",1,"Біла відокремлює смуги одного напрямку.","White lines separate lanes going the same way."],
["обганяти шкільний автобус із увімкненими червоними мигавками дозволено повільно","you may slowly pass a school bus with flashing red lights.",0,"Треба зупинитися; правило для розділених доріг різниться за штатами.","You must stop. Rules for divided highways vary by state."]]);
T('Маневрування',[
["сигнал повороту слід вмикати заздалегідь, часто щонайменше за 100 футів","you should signal before turning, often at least 100 feet ahead.",1,"Відстань залежить від штату.","The exact distance depends on the state."],
["для перевірки сліпої зони досить дзеркал","mirrors alone are enough to check your blind spot.",0,"Потрібно повернути голову й подивитися.","Look over your shoulder."],
["на смугу для повороту ліворуч у центрі (center turn lane) можна заїжджати для обгону","you may use the center left-turn lane for passing.",0,"Вона лише для поворотів ліворуч з обох напрямків.","It is only for left turns from either direction."],
["під час в’їзду на фривей треба набрати швидкість на смузі розгону й дати дорогу","when entering a freeway, speed up in the acceleration lane and yield to traffic.",1,"Зливайтеся в безпечний проміжок.","Merge into a safe gap."],
["якщо пропустили з’їзд, можна здати назад по узбіччю","if you miss your exit, you may back up on the shoulder.",0,"Їдьте до наступного з’їзду.","Continue to the next exit."]]);
T('Зупинка і стоянка',[
["біля пожежного гідранта паркуватися не можна","you must not park next to a fire hydrant.",1,"Відстань (часто 15 футів) залежить від штату.","The required distance, often 15 feet, varies by state."],
["паркуючись униз під ухил біля бордюру, колеса повертають до бордюру","when parking downhill next to a curb, turn your wheels toward the curb.",1,"Машина впреться в бордюр.","The curb will stop a rolling car."],
["паркуючись угору біля бордюру, колеса повертають від бордюру","when parking uphill with a curb, turn your wheels away from the curb.",1,"Задня частина колеса впреться в бордюр.","The back of the tire will rest against the curb."],
["на місці для людей з інвалідністю можна зупинитися на кілька хвилин без дозволу","you may use an accessible parking space for a few minutes without a permit.",0,"Потрібен дозвіл.","A permit is required."],
["подвійне паркування дозволене, якщо водій лишається в машині","double parking is allowed if the driver stays in the car.",0,"Подвійне паркування зазвичай заборонене.","Double parking is generally illegal."]]);
T('Залізничні переїзди',[
["не можна об’їжджати опущений шлагбаум","you must never drive around a lowered crossing gate.",1,"Це смертельно небезпечно й незаконно.","It is deadly and illegal."],
["на переїзд заїжджають лише коли за ним є місце для всієї машини","do not enter a railroad crossing unless there is room to clear it completely.",1,"Не зупиняйтеся на коліях.","Never stop on the tracks."],
["якщо машина заглухла на коліях і йде поїзд, треба негайно вийти й відійти","if your car stalls on the tracks and a train is coming, get out and move away at once.",1,"Тікайте під кутом у бік, звідки йде поїзд.","Move away at an angle toward the direction the train is coming from."]]);
T('Світло і сигнали',[
["дальнє світло треба перемикати на ближнє перед зустрічною машиною","you should dim high beams for oncoming vehicles.",1,"Часто вимагають за 500 футів.","Many states require this within 500 feet."],
["у тумані краще їхати з дальнім світлом","you should use high beams in fog.",0,"Дальнє світло відбивається від туману.","High beams reflect off fog."],
["аварійну сигналізацію використовують, щоб попередити про небезпеку","hazard flashers warn others of a hazard or a disabled vehicle.",1,"Не їздіть з нею без потреби.","Do not use them without a reason."]]);
T('Обов’язки водія',[
["почувши сирену, треба по змозі зміститися праворуч і зупинитися","when you hear a siren, pull to the right and stop if it is safe.",1,"Не зупиняйтеся на перехресті.","Do not stop in an intersection."],
["за законом «move over» біля службової машини з мигавками треба перешикуватися або сповільнитися","move-over laws require you to change lanes or slow down near stopped emergency vehicles.",1,"Такі закони є в усіх штатах.","All states have such laws."],
["ремінь безпеки потрібен лише на швидкісних дорогах","seat belts are only needed on highways.",0,"Пристібайтесь завжди.","Always buckle up."],
["писати повідомлення за кермом безпечно на світлофорі й під час повільного руху","texting is safe in slow traffic.",0,"Це відволікає; у більшості штатів заборонено.","It is distracting and banned in most states."],
["після ДТП треба зупинитися й обмінятися даними","after a crash you must stop and exchange information.",1,"Якщо є потерпілі, телефонуйте 911.","Call 911 if anyone is hurt."],
["пожежна, поліцейська чи швидка з увімкненими сигналами має пріоритет","emergency vehicles using lights and sirens have priority.",1,"Звільніть дорогу.","Clear the way."]]);
T('Алкоголь і випробувальний термін',[
["для водіїв від 21 року у більшості штатів межа алкоголю в крові 0,08%","for drivers 21 and over, the legal limit in most states is 0.08% BAC.",1,"У Юті 0,05%.","Utah uses 0.05%."],
["для водіїв молодше 21 року діє майже нульова толерантність","drivers under 21 face zero-tolerance laws.",1,"Межі дуже низькі або нульові.","The allowed limit is zero or very low."],
["кава швидко протверезить водія","coffee will quickly sober up a driver.",0,"Допомагає лише час.","Only time sobers you up."],
["відмова від тесту на алкоголь може призвести до позбавлення прав","refusing a chemical test can lead to license suspension.",1,"Це принцип «implied consent».","This is the implied consent rule."],
["ліки з аптеки ніколи не впливають на керування","over-the-counter medicines never affect driving.",0,"Деякі викликають сонливість.","Some cause drowsiness."]]);
T('Безпека руху і техніка водіння',[
["якщо права колеса з’їхали з асфальту, треба різко крутнути кермо назад","if your right wheels drop off the pavement, you should jerk the steering wheel back.",0,"Сповільніться й плавно поверніться.","Slow down and steer back gently."],
["у разі заносу кермо спрямовують туди, куди хочуть їхати","in a skid, steer in the direction you want to go.",1,"Не гальмуйте різко.","Avoid hard braking."],
["з ABS під час екстреного гальмування педаль тримають натиснутою","with anti-lock brakes, press the pedal firmly and keep it down in an emergency.",1,"Не «качайте» педаль.","Do not pump the pedal."],
["мости замерзають раніше, ніж звичайна дорога","bridges freeze before the rest of the road.",1,"Під мостом є холодне повітря.","Cold air reaches them from below."],
["поряд з вантажівкою є великі сліпі зони","large trucks have big blind spots.",1,"Якщо не бачите дзеркал водія, він не бачить вас.","If you cannot see the driver’s mirrors, the driver cannot see you."]]);
window.addSigns('us','What does this sign mean?',[
['us_stop','Stop','Come to a complete stop, then yield.'],['us_yield','Yield','Slow down and give way; stop if needed.'],['us_crossbuck','Railroad crossing','Yield to trains; stop when one is coming.'],
['us_speed','Speed limit 65 mph','The maximum speed in good conditions.'],['us_dne','Do not enter','Do not drive in this direction.'],['us_wrong','Wrong way','You are going against traffic.'],['us_nouturn','No U-turn','U-turns are not allowed.'],['us_noleft','No left turn','Left turns are not allowed.'],['us_noright','No right turn','Right turns are not allowed.'],['us_nopass','No passing zone','Passing is not allowed here.'],
['us_oneway','One way','Traffic flows only in the arrow’s direction.'],['us_keepright','Keep right','Pass to the right of the divider or obstacle.'],
['us_curveR','Curve to the right','Slow down for a right curve.'],['us_curveL','Curve to the left','Slow down for a left curve.'],['us_winding','Winding road','Several curves ahead.'],['us_stopAhead','Stop sign ahead','Be ready to stop.'],['us_yieldAhead','Yield sign ahead','Be ready to yield.'],['us_signal','Traffic signal ahead','A signal-controlled intersection is ahead.'],['us_ped','Pedestrian crossing','Be ready to yield to pedestrians.'],['us_school','School zone','Slow down and watch for children.'],
['us_merge','Merging traffic','Lanes merge ahead.'],['us_laneEnds','Lane ends','Move over early.'],['us_twoway','Two-way traffic','Oncoming traffic ahead.'],['us_divided','Divided highway begins','Keep to the right of the median.'],['us_slippery','Slippery when wet','Slow down on wet pavement.'],['us_hill','Steep hill','Use a lower gear on the way down.'],['us_deer','Deer crossing','Animals may enter the road.'],['us_bike','Bicycle crossing','Watch for cyclists.'],['us_narrowBridge','Narrow bridge','The bridge is narrower than the road.'],['us_shoulder','Soft shoulder','The shoulder is soft.'],['us_clearance','Low clearance','Check your vehicle height.'],['us_rrAhead','Railroad crossing ahead','Slow down, look and listen.'],['us_work','Road work ahead','Orange marks a work zone.'],['us_flagger','Flagger ahead','Follow the flagger’s signals.'],
['us_detour','Detour','Temporary alternate route.'],['us_hospital','Hospital','A hospital is nearby.'],['us_rest','Rest area','A rest area is ahead.'],['us_exit','Exit number','Marks a freeway exit.'],['us_handicap','Accessible parking','A permit is required to park here.']]);
})();
