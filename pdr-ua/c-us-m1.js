// США, партія 1: загальні правила більшості штатів. Звіряти з посібником водія свого штату.
(()=>{const B=window.PACKS.us,T=(t,l)=>B.TF(t,l,{uk:['Вірно','Невірно'],loc:['True','False']}),M=(t,l)=>B.G(t,l.map(([uq,uo,ue,eq,eo,ee])=>[uq,uo,ue,null,[eq,eo,ee]]));
T('Перехрестя',[
["на нерегульованому перехресті без знаків дають дорогу тому, хто вже на перехресті","at an uncontrolled intersection, you yield to a vehicle already in the intersection.",1,"Хто вже проїжджає, той має перевагу.","A vehicle already in the intersection goes first."],
["на Т-подібному перехресті без знаків транспорт на дорозі, що закінчується, має перевагу","at an uncontrolled T-intersection, traffic on the road that ends has priority.",0,"Дає дорогу той, чия дорога закінчується.","Traffic on the ending road yields to through traffic."],
["якщо є стоп-лінія, зупинятися треба перед нею","if there is a stop line, you must stop before it.",1,"Не заїжджайте за лінію.","Do not cross the line."],
["без стоп-лінії зупиняються перед пішохідним переходом","with no stop line, you stop before the crosswalk.",1,"Перехід лишається вільним.","Keep the crosswalk clear."],
["перед поворотом ліворуч на зелену стрілку треба пропустити зустрічні машини","you must yield to oncoming traffic when turning on a green left arrow.",0,"Стрілка дає захищений поворот; усе одно дивіться на пішоходів.","A green arrow is a protected turn, but still watch for anyone in the way."],
["на кільці можна зупинятися, щоб пропустити тих, хто в’їжджає","you should stop inside a roundabout to let others enter.",0,"Не зупиняйтеся на колі.","Do not stop in the circle."],
["почувши сирену на кільці, треба виїхати з нього й тоді зупинитися","if an emergency vehicle approaches while you are in a roundabout, exit first and then pull over.",1,"Не блокуйте коло.","Do not block the circle."],
["повертаючи праворуч, треба дати дорогу пішоходам на переході","when turning right, you must yield to pedestrians in the crosswalk.",1,"Пішохід має перевагу.","Pedestrians have the right of way."],
["право проїзду можна вимагати, навіть якщо це спричинить зіткнення","you should insist on the right of way even if it may cause a crash.",0,"Перевагу віддають, а не беруть силою.","Right of way is something you give, not take."],
["виїжджаючи з провулка в місті, треба зупинитися перед тротуаром","when leaving an alley in a city, you should stop before the sidewalk.",1,"Пропустіть пішоходів.","Yield to pedestrians."],
["на розділеній дорозі з широким розділювачем перехрестя проїжджають у два етапи, якщо треба","when crossing a divided highway with a wide median, you may need to cross in two stages.",1,"Переконайтесь, що машина вміститься в проміжку.","Make sure your vehicle fits in the median."],
["похоронна процесія в багатьох штатах має особливі права проїзду","many states give funeral processions special right-of-way.",1,"Не вклинюйтеся в колону.","Do not cut into the procession."]]);
T('Світлофори і регулювальник',[
["зелений сигнал означає, що можна їхати, не дивлячись на боки","a green light means you may go without checking the intersection.",0,"Переконайтесь, що перехрестя вільне.","Make sure the intersection is clear."],
["червона стрілка означає, що в напрямку стрілки рухатися не можна","a red arrow means you may not move in the direction of the arrow.",1,"Чекайте зеленого; винятки залежать від штату.","Wait for green; exceptions depend on the state."],
["миготлива жовта стрілка дозволяє поворот після пропуску зустрічних","a flashing yellow arrow lets you turn after yielding to oncoming traffic and pedestrians.",1,"Поворот не захищений.","The turn is not protected."],
["стійка жовта стрілка попереджає, що захищений поворот закінчується","a steady yellow arrow warns that the turn signal is about to change.",1,"Готуйтеся зупинитися.","Prepare to stop."],
["сигнал «рука» для пішоходів означає не починати перехід","a steady hand signal tells pedestrians not to start crossing.",1,"Водії все одно мають пропустити тих, хто вже на переході.","Drivers still yield to those already crossing."],
["сигнали над смугою з червоним хрестом означають, що смуга закрита для вас","a red X over a lane means you may not use that lane.",1,"Негайно перешикуйтеся.","Move out of the lane safely."],
["зелена стрілка над смугою означає, що нею можна рухатися","a green arrow over a lane means you may drive in it.",1,"Це реверсивна або керована смуга.","It is an open, controlled lane."],
["на рампі світлофор (ramp meter) можна ігнорувати, якщо дорога вільна","you may ignore a ramp meter when the freeway is empty.",0,"Виконуйте його сигнали.","You must obey it."],
["камери на червоний сигнал діють у деяких містах","some cities use red-light cameras.",1,"Проїзд на червоний — порушення в будь-якому разі.","Running a red light is a violation either way."]]);
T('Швидкість і дистанція',[
["гальмівний шлях зростає зі швидкістю непропорційно: удвічі швидше — приблизно вчетверо довший","doubling your speed makes your braking distance about four times longer.",1,"Енергія руху росте з квадратом швидкості.","Kinetic energy grows with the square of speed."],
["повний шлях зупинки складається з шляху реакції та гальмівного шляху","total stopping distance includes reaction distance and braking distance.",1,"Спершу ви реагуєте, потім гальмуєте.","You react first, then brake."],
["круїз-контроль зручно використовувати на льоду","cruise control is a good idea on icy roads.",0,"Він заважає контролювати зчеплення.","It reduces your control on slippery surfaces."],
["за вантажівкою чи мотоциклом дистанцію варто збільшити","you should increase following distance behind a large truck or a motorcycle.",1,"Краща видимість і запас часу.","It improves your view and reaction time."],
["якщо хтось їде впритул позаду, треба різко загальмувати, щоб його провчити","if someone tailgates you, you should brake sharply to warn them.",0,"Плавно пропустіть його.","Let the driver pass safely."],
["у зоні дорожніх робіт штрафи часто подвоюють","fines are often doubled in work zones.",1,"Знижуйте швидкість.","Slow down there."],
["ліміт швидкості на фривеї однаковий у всіх штатах","freeway speed limits are the same in every state.",0,"Кожен штат установлює свої.","Each state sets its own."],
["уночі швидкість має дозволяти зупинитися в межах освітленої ділянки","at night you should be able to stop within the distance your headlights show.",1,"Не «обганяйте» власні фари.","Do not overdrive your headlights."],
["на гравійній дорозі гальмівний шлях коротший, ніж на асфальті","stopping distance is shorter on gravel than on pavement.",0,"Зчеплення гірше, шлях довший.","There is less grip, so it is longer."],
["на повороті треба сповільнитися до входу в нього","you should slow down before entering a curve, not in the middle of it.",1,"Гальмування в повороті може спричинити занос.","Braking mid-curve can cause a skid."]]);
T('Розташування на дорозі і сигнали',[
["сигнал рукою «ліва рука витягнута прямо» означає поворот ліворуч","an arm extended straight out the window signals a left turn.",1,"Так сигналять водії й велосипедисти.","Drivers and cyclists use it."],
["ліва рука зігнута вгору означає поворот праворуч","a left arm bent upward signals a right turn.",1,"Лікоть під прямим кутом, долоня вгору.","The forearm points up."],
["ліва рука зігнута вниз означає сповільнення або зупинку","a left arm bent downward signals slowing or stopping.",1,"Долоня назад.","The palm faces back."],
["на кількасмуговій дорозі повільніший транспорт тримається правіше","slower traffic should keep to the right on multilane roads.",1,"Ліва смуга — для обгону.","The left lanes are for passing."],
["повертаючи праворуч, заїжджають із крайньої правої смуги в крайню праву","a right turn is normally made from the rightmost lane into the rightmost lane.",1,"Не робіть широку дугу.","Do not swing wide."],
["повертаючи ліворуч з односторонньої на односторонню, стають крайньою лівою смугою","turning left from a one-way onto a one-way street, you use the far left lane.",1,"І в’їжджають у крайню ліву.","Turn into the far left lane."],
["смугу HOV можна використовувати будь-кому в годину пік","anyone may use an HOV lane during rush hour.",0,"Потрібна мінімальна кількість пасажирів або дозвіл.","A minimum number of occupants or a permit is required."],
["білу ромбоподібну розмітку наносять на спеціальні смуги","a white diamond marking identifies a restricted or special-use lane.",1,"Наприклад, HOV або автобусну.","For example HOV or bus lanes."],
["перетинати суцільну білу лінію між смугами не рекомендується або заборонено","crossing a solid white lane line is discouraged or prohibited.",1,"Перешиковуйтеся, де лінія переривчаста.","Change lanes where the line is broken."],
["шеврони на дорозі (gore area) можна використовувати для перешикування","you may drive across the striped gore area to change lanes.",0,"Це зона розділення потоків.","It separates traffic and must not be crossed."]]);
T('Обгін і роз’їзд',[
["перед обгоном треба переконатися, що встигнете повернутися до зустрічного транспорту","before passing, make sure you can return to your lane well before oncoming traffic.",1,"Інакше не обганяйте.","If unsure, do not pass."],
["повертатися в смугу можна, коли бачите обігнану машину у внутрішньому дзеркалі","return to your lane after passing when you can see the passed car in your rearview mirror.",1,"Це означає достатню відстань.","That shows you have enough room."],
["обганяти біля перехрестя чи залізничного переїзду заборонено в багатьох місцях","passing near an intersection or railroad crossing is prohibited in many places.",1,"Часто в межах 100 футів.","Often within 100 feet."],
["обганяти праворуч по узбіччю дозволено","you may pass on the right by driving on the shoulder.",0,"Узбіччя не є смугою руху.","The shoulder is not a travel lane."],
["обганяючи, дозволено перевищити швидкість","you may exceed the speed limit while passing.",0,"Ліміт діє й під час обгону (є рідкісні винятки).","The limit still applies, with rare state exceptions."],
["на вузькій гірській дорозі машина, що спускається, зазвичай дає дорогу тій, що піднімається","on a narrow mountain road, the downhill driver usually yields to the uphill driver.",1,"Тому, хто їде вгору, важче рушати.","It is harder to restart going uphill."],
["на смузі для повільних машин повільний транспорт повинен нею користуватися","slow vehicles should use turnouts or slow-vehicle lanes to let others pass.",1,"У деяких штатах це обов’язково за черги з 5 машин.","Some states require it when five vehicles are queued."]]);
T('Пішоходи і велосипедисти',[
["на житлових вулицях треба бути готовим, що дитина вибіжить між припаркованими машинами","in residential areas, expect children to run out from between parked cars.",1,"Знизьте швидкість.","Slow down."],
["пішоходу, що переходить поза переходом, можна не давати дороги, навіть ризикуючи наїхати","you may hit a jaywalking pedestrian if you have the right of way.",0,"Водій зобов’язаний уникати наїзду.","Drivers must always try to avoid hitting anyone."],
["перед відчиненням дверей треба перевірити, чи не їде велосипедист","before opening your door, check for approaching cyclists.",1,"Щоб не «відчинити двері» в людину.","This prevents dooring."],
["велосипедисти можуть займати смугу, коли вона надто вузька для двох","a cyclist may take the full lane when it is too narrow to share.",1,"Обганяйте лише коли безпечно.","Pass only when safe."],
["у велосмузі можна їхати машиною, щоб оминути затор","you may drive in a bike lane to get around traffic.",0,"Заїжджати можна лише для повороту чи паркування, де дозволено.","Enter only to turn or park where allowed."],
["мотоцикл має право на всю ширину смуги","a motorcycle is entitled to the full width of its lane.",1,"Не ділять смугу з ним.","Do not squeeze into its lane."],
["мотоцикли легко «зникають» у сліпій зоні","motorcycles are easy to miss in blind spots.",1,"Дивіться через плече.","Look over your shoulder."]]);
T('Маневрування',[
["перед рухом заднім ходом треба подивитися назад через заднє скло","before backing up, turn and look through the rear window.",1,"Камери недостатньо.","A camera alone is not enough."],
["розворот дозволено на повороті чи вершині підйому","you may make a U-turn on a curve or near the crest of a hill.",0,"Вас не видно іншим.","Others cannot see you in time."],
["під час паралельного паркування колеса мають бути близько до бордюру","when parallel parking, your wheels should be close to the curb.",1,"Часто в межах 12–18 дюймів.","Often within 12 to 18 inches."],
["перешиковуватися через кілька смуг треба по одній","change multiple lanes one lane at a time.",1,"Кожного разу сигнал і огляд.","Signal and check each time."],
["з’їжджаючи з фривею, гальмувати треба в основному потоці","when exiting a freeway, slow down in the travel lane before the ramp.",0,"Спершу перейдіть на смугу гальмування.","Move into the deceleration lane, then slow."],
["зупинятися на смузі розгону без потреби небезпечно","stopping on an acceleration lane without need is dangerous.",1,"Потік позаду не очікує зупинки.","Drivers behind do not expect it."]]);
T('Зупинка і стоянка',[
["паркуватися на пішохідному переході не можна","parking in a crosswalk is not allowed.",1,"Це блокує пішоходів.","It blocks pedestrians."],
["паркуватися на тротуарі дозволено, якщо лишається місце пішоходам","you may park on the sidewalk if people can still walk by.",0,"Зазвичай заборонено.","It is generally prohibited."],
["червоний бордюр у багатьох місцях означає заборону зупинки","a red curb usually means no stopping or parking.",1,"Кольори встановлює місцева влада.","Curb colors are set locally."],
["паркуючись униз чи вгору без бордюру, колеса повертають праворуч","when parking on a hill with no curb, turn the wheels toward the edge of the road.",1,"Машина покотиться геть від дороги.","The car would roll away from traffic."],
["перед виходом з машини треба вмикати стоянкове гальмо на схилі","set the parking brake when you park on a hill.",1,"І передачу «P».","Also shift into park."],
["залишати дитину саму в машині безпечно, якщо відчинене вікно","it is safe to leave a child alone in a car if a window is open.",0,"Салон швидко перегрівається.","Cars heat up very quickly."],
["зупинятися на фривеї можна, щоб відповісти на дзвінок","you may stop on a freeway shoulder to take a phone call.",0,"Узбіччя лише для аварійних випадків.","The shoulder is for emergencies."]]);
T('Світло і сигнали',[
["фари слід вмикати від заходу до сходу сонця","headlights should be on from sunset to sunrise.",1,"Правило часто формулюють із запасом пів години.","Many states say half an hour after sunset to half an hour before sunrise."],
["у багатьох штатах фари обов’язкові, коли працюють двірники","many states require headlights when windshield wipers are in use.",1,"Щоб вас було видно.","It makes you visible."],
["їдучи за іншою машиною, дальнє світло треба перемикати на ближнє","dim your high beams when following another vehicle closely.",1,"Часто в межах 200–300 футів.","Often within 200 to 300 feet."],
["стоянкові вогні замінюють фари під час руху вночі","parking lights are enough for driving at night.",0,"Потрібні фари.","Use headlights."],
["клаксоном можна користуватися, щоб привітатися","use your horn to greet friends.",0,"Лише щоб попередити небезпеку.","The horn is for warnings."],
["якщо зустрічний сліпить дальнім, дивіться на правий край дороги","if oncoming high beams dazzle you, look toward the right edge of the road.",1,"Не дивіться прямо на фари.","Do not stare into the lights."]]);
T('Автомагістраль і особливі умови',[
["у сильному тумані треба сповільнитися й увімкнути ближнє світло","in heavy fog, slow down and use low beams.",1,"За дуже поганої видимості з’їдьте з дороги.","If you cannot see, leave the road safely."],
["на снігу кермувати й гальмувати треба плавно","on snow, steer and brake gently.",1,"Різкі рухи спричиняють занос.","Sudden inputs cause skids."],
["перші хвилини дощу особливо слизькі","roads are especially slippery when rain first begins.",1,"Вода піднімає оливу й пил.","Water mixes with oil and dust."],
["через затоплену ділянку безпечно їхати, якщо інші проїхали","it is safe to drive through floodwater if others did.",0,"Глибину й течію не видно. Не їдьте.","Turn around, do not drown."],
["на довгому спуску треба користуватися лише гальмами","on a long downhill, rely only on your brakes.",0,"Перейдіть на нижчу передачу.","Use a lower gear to avoid overheating."],
["за сильного бічного вітру треба міцно тримати кермо й сповільнитися","in strong crosswinds, hold the wheel firmly and slow down.",1,"Особливо для високих машин.","Especially with tall vehicles."],
["гіпноз дороги виникає під час довгої монотонної їзди","highway hypnosis can set in on long monotonous drives.",1,"Робіть перерви.","Take breaks."],
["на фривеї заборонено рух проти потоку й розворот через розділювач","you may cross the median to turn around on a freeway.",0,"Користуйтесь з’їздами.","Use exits to turn around."]]);
T('Обов’язки водія',[
["під час зупинки поліцією треба з’їхати праворуч і тримати руки на кермі","when stopped by police, pull over to the right and keep your hands visible.",1,"Чекайте вказівок.","Wait for instructions."],
["водійські права й реєстрацію треба мати з собою","you must carry your license and registration while driving.",1,"Часто також доказ страхування.","Proof of insurance is usually required too."],
["страхування відповідальності обов’язкове майже в усіх штатах","almost every state requires liability insurance or proof of financial responsibility.",1,"Нью-Гемпшир має особливості.","New Hampshire is a notable exception."],
["діти мають їхати в кріслі відповідно до віку й зросту","children must ride in a car seat or booster suited to their size.",1,"Вимоги різняться за штатами.","Exact rules vary by state."],
["дитяче крісло спиною вперед можна ставити перед увімкненою подушкою","a rear-facing child seat may be placed in front of an active airbag.",0,"Це смертельно небезпечно.","This can be fatal."],
["якщо спите за кермом, допоможе гучна музика","loud music cures drowsy driving.",0,"Зупиніться й поспіть.","Stop and sleep."],
["після пошкодження припаркованої машини треба залишити записку з даними","if you hit a parked car and cannot find the owner, you must leave your contact information.",1,"І повідомити поліцію, якщо вимагає закон.","Report it if your state requires."],
["водій-новачок за градуйованою ліцензією може мати нічні обмеження","graduated licenses often restrict night driving for new drivers.",1,"Також кількість пасажирів.","Passenger limits are common too."],
["дорожню агресію краще не підтримувати","do not respond to an aggressive driver; give them space.",1,"Не дивіться в очі, не жестикулюйте.","Avoid eye contact and gestures."]]);
T('Алкоголь і випробувальний термін',[
["алкоголь погіршує реакцію ще до досягнення законної межі","alcohol affects driving even below the legal limit.",1,"Безпечна доза — нуль.","The safest amount is none."],
["пиво п’янить менше, ніж еквівалентна порція міцного","a standard beer has less alcohol than a standard shot of liquor.",0,"Стандартні порції містять приблизно однаково.","Standard drinks contain about the same alcohol."],
["відкритий алкоголь у салоні заборонений у більшості штатів","open alcohol containers in the passenger area are illegal in most states.",1,"Перевозьте в багажнику.","Keep it in the trunk."],
["марихуана безпечна для водіння, якщо вона легальна в штаті","marijuana is safe for driving where it is legal.",0,"Керування під впливом заборонене всюди.","Driving impaired is illegal everywhere."],
["поєднання ліків з алкоголем посилює дію","mixing medicine with alcohol can increase impairment.",1,"Читайте попередження.","Read warning labels."],
["DUI може призвести до арешту, штрафу й позбавлення прав","a DUI can lead to arrest, fines and license suspension.",1,"Покарання залежать від штату.","Penalties vary by state."]]);
T('Технічний стан і документи',[
["зношені шини підвищують ризик аквапланування","worn tires increase the risk of hydroplaning.",1,"Протектор відводить воду.","Tread channels water away."],
["тиск у шинах перевіряють на холодних шинах","tire pressure should be checked when tires are cold.",1,"Норму вказано на стійці дверей.","The figure is on the door-jamb label."],
["тиск, вказаний на боковині шини, є рекомендованим для машини","the pressure on the tire sidewall is the recommended pressure for your car.",0,"Це максимум; дивіться табличку авто.","It is the maximum; use the vehicle label."],
["лампа тиску оливи на панелі потребує негайної уваги","an oil pressure warning light needs immediate attention.",1,"Зупиніться й заглушіть двигун.","Stop and shut off the engine."],
["перегрітий двигун треба одразу відкрити за кришку радіатора","if the engine overheats, open the radiator cap right away.",0,"Можна отримати опіки.","Hot coolant can burn you."],
["чорний вихлоп чи запах газів у салоні може означати небезпеку чадного газу","exhaust fumes inside the car can mean a carbon monoxide hazard.",1,"Відчиніть вікна й перевірте систему.","Open windows and get it checked."]]);
T('ДТП і перша допомога',[
["потерпілого не переміщують без потреби","do not move an injured person unless there is immediate danger.",1,"Можна нашкодити хребту.","You could worsen a spine injury."],
["сильну кровотечу зупиняють прямим тиском","apply direct pressure to control heavy bleeding.",1,"Використайте чисту тканину.","Use a clean cloth."],
["після ДТП машину, що може їхати, за легких пошкоджень часто треба прибрати з потоку","after a minor crash, move drivable vehicles out of traffic if state law allows.",1,"Щоб не створити нової аварії.","This prevents another crash."],
["про ДТП із травмами повідомляти поліцію не обов’язково","you need not report a crash with injuries.",0,"Повідомляти обов’язково.","It must be reported."]]);
M('Швидкість і дистанція',[
["Яку дистанцію в секундах радять за гарних умов?",["Щонайменше 3","1","Пів секунди","Дистанція не потрібна"],"3–4 секунди дають час на реакцію.","What following distance is recommended in good conditions?",["At least 3 seconds","1 second","Half a second","No gap is needed"],"Three to four seconds gives time to react."],
["Що таке «basic speed law»?",["Не швидше, ніж безпечно за умов","Завжди їхати на ліміті","Не повільніше за ліміт","Швидкість визначає водій попереду"],"Ліміт — це максимум для добрих умов.","What is the basic speed law?",["Never drive faster than is safe for conditions","Always drive at the limit","Never drive below the limit","Match the car ahead"],"The posted limit is for good conditions."]]);
M('Перехрестя',[
["Хто їде першим на чотиристоронньому «Стоп», якщо всі прибули в різний час?",["Той, хто зупинився першим","Найбільша машина","Той, хто повертає","Той, хто праворуч"],"Черговість за прибуттям.","Who goes first at a four-way stop when cars arrive at different times?",["The first to stop","The largest vehicle","The turning vehicle","The vehicle on the right"],"Vehicles go in order of arrival."],
["Що робити на миготливий червоний?",["Зупинитися й дати дорогу","Проїхати не зупиняючись","Прискоритися","Чекати зеленого"],"Як знак «Стоп».","What should you do at a flashing red light?",["Stop and yield","Drive through","Speed up","Wait for green"],"Treat it like a stop sign."]]);
M('Обгін і роз’їзд',[
["Що означають подвійні суцільні жовті лінії?",["Обгін заборонений в обох напрямках","Обгін дозволений","Одностороння дорога","Смуга для паркування"],"Вони розділяють зустрічні потоки.","What do double solid yellow lines mean?",["No passing in either direction","Passing is allowed","One-way road","Parking lane"],"They divide opposing traffic."],
["Шкільний автобус зупинився з червоними мигавками на двосмуговій дорозі. Ваші дії?",["Зупинитися, поки мигавки не вимкнуть","Повільно об’їхати","Посигналити","Проїхати, якщо дітей не видно"],"Діти можуть переходити дорогу.","A school bus stops with red lights flashing on a two-lane road. What do you do?",["Stop until the lights go off","Pass slowly","Sound the horn","Go if you see no children"],"Children may be crossing."]]);
M('Обов’язки водія',[
["Позаду машина з сиреною. Що робити?",["З’їхати праворуч і зупинитися","Прискоритися","Зупинитися посеред смуги","Їхати далі"],"Звільніть дорогу безпечно.","An emergency vehicle with a siren is behind you. What should you do?",["Pull to the right and stop","Speed up","Stop in the middle of the lane","Keep driving"],"Clear the way safely."]]);
})();
