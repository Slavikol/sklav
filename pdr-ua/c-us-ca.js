// 1) прибираємо повтори за змістом із загального набору США; 2) пакет «США · Каліфорнія» = загальні + лише каліфорнійські норми.
// Норми Каліфорнії взято з California Driver's Handbook (dmv.ca.gov), прочитано в грудні 2026.
(()=>{const U=window.PACKS.us;
const drop=new Set(['What should you do at a flashing red light?','Who goes first at a four-way stop when cars arrive at different times?','What following distance is recommended in good conditions?','a two-second gap is too short in bad conditions.','What is the basic speed law?','What do double solid yellow lines mean?','you may slowly pass a school bus with flashing red lights.','An emergency vehicle with a siren is behind you. What should you do?','emergency vehicles using lights and sirens have priority.','You park downhill with no curb. Which way should the front wheels point?','if the rear skids, steer in the direction the rear is sliding.','Your car starts to skid on ice. What do you do first?','You and an oncoming car reach an intersection; you want to turn left, it goes straight. Who goes first?','The light is green but traffic is backed up across the intersection. What do you do?','A traffic officer waves you through a red light. What do you do?','All traffic lights are dark after a power failure. What do you do?','The traffic light turns yellow as you are about to enter. What should you do?','A pedestrian is still crossing when your light turns green. What do you do?','A person with a guide dog waits at the curb. What do you do?','You are turning right and a cyclist is going straight beside you. What do you do?','You miss your freeway exit. What do you do?','An oncoming driver leaves high beams on. What do you do?','you should use high beams in fog.','Your car stalls on a dark road. What do you turn on?','Your right wheels slip onto a soft shoulder. What do you do?','A vehicle is tailgating you. What is the safest response?','You are entering a sharp curve with an advisory sign of 25 mph. What do you do?','What happens to stopping distance when speed goes from 30 to 60 mph?','Which hand signal means a right turn from the left window?','A ball rolls into the street ahead. What should you expect?','Which place is legal to park?','Before opening the driver door into traffic, what should you do?','Water covers the road ahead and you cannot judge depth. What do you do?','You scraped a parked car and the owner is away. What must you do?','if another driver cuts you off, ease back and let them go.','Your phone rings while driving and you have no hands-free system. What do you do?','Police lights come on behind you. What do you do?','A tire blows out at highway speed. What first?','The brake pedal goes to the floor. What can help?','Children are waiting near a stopped ice cream truck. What do you do?','A work zone worker holds a STOP paddle. What do you do?','Rain begins after a long dry spell. What should you do?','You become very sleepy on a long drive. What is the right action?','A truck ahead is turning right from the middle lane. What do you do?','When is passing on a two-lane road allowed?','move over or slow down for a stopped tow truck with flashing amber lights.','increase following distance greatly on ice.','slow down on a wet road.','you may refuse to give your information after a crash.',
'in California, the limit in a business or residential district is 25 mph unless posted.','in California, the speed limit in an alley is 15 mph.','in California the school-zone limit is usually 25 mph when children are present.','in California the limit at a blind intersection is 15 mph.','in California you may not park within 20 feet of a marked or unmarked crosswalk.','in California, dim high beams within 500 feet of an oncoming vehicle.','in California, headlights are required from 30 minutes after sunset until 30 minutes before sunrise.','in California, drivers under 21 violate the law at 0.01% BAC.']);
U.questions=U.questions.filter(q=>!(q.loc&&drop.has(q.loc[0])&&!q.k));
const B=window.mkPack('usca',{name:'США · Каліфорнія',flag:'🇺🇸',lc:'en',lcLabel:'EN',nameLoc:'USA · California',
 cfg:Object.assign({},U.cfg),
 note:'Загальні правила США плюс норми Каліфорнії за посібником водія DMV. Кількість питань іспиту тут умовна; звіряйтесь із чинним посібником на dmv.ca.gov.',
 noteLoc:'General US rules plus California rules from the DMV Driver’s Handbook. The exam length here is approximate; check the current handbook at dmv.ca.gov. Unofficial study tool.',
 meta:U.meta,topicsLoc:Object.assign({},U.topicsLoc,{'Права та документи':'Permits, licenses and records'}),ui:Object.assign({},U.ui,{tag:'California DMV test practice'})});
B.questions=U.questions.slice();
const T=(t,l)=>B.TF(t,l.map(([e,v,u,x,y])=>[u,e,v,x||'За посібником водія Каліфорнії.',y||'Per the California Driver’s Handbook.']),{uk:['Вірно','Невірно'],loc:['True','False']});
T('Права та документи',[
["a driver under 18 must be at least 15½ to get an instruction permit.",1,"неповнолітній отримує навчальний дозвіл щонайменше з 15,5 років"],
["a minor may get an instruction permit without driver education.",0,"неповнолітній може отримати дозвіл без курсу теорії водіння","Курс driver education обов’язковий.","Driver education is required."],
["a minor’s permit application needs a parent or guardian signature.",1,"заяву неповнолітнього на дозвіл підписує батько чи опікун"],
["a minor may use the permit before behind-the-wheel training begins.",0,"неповнолітній може користуватися дозволом до початку практичних занять","Спершу інструктор має його підтвердити.","An instructor must validate it first."],
["an adult learner may practice with a California-licensed driver who is at least 18.",1,"дорослий учень може практикуватися з водієм Каліфорнії від 18 років"],
["a minor may practice with any licensed 18-year-old.",0,"неповнолітній може практикуватися з будь-яким 18-річним водієм","Потрібен водій від 25 років.","The supervisor must be at least 25."],
["a minor must be at least 16 to get a driver license.",1,"права неповнолітній отримує щонайменше з 16 років"],
["a minor must hold a permit at least 6 months before the drive test, unless already 18.",1,"неповнолітній має мати дозвіл щонайменше 6 місяців до іспиту з водіння"],
["a minor needs 50 hours of supervised practice, including 10 at night.",1,"неповнолітньому потрібні 50 годин практики, з них 10 вночі"],
["a minor needs only 20 practice hours.",0,"неповнолітньому досить 20 годин практики","Потрібно 50 годин.","Fifty hours are required."],
["a provisional driver may not drive between 11 p.m. and 5 a.m. during the first 12 months.",1,"provisional-водій у перші 12 місяців не їздить з 23:00 до 5:00"],
["a provisional driver may carry friends under 20 at any time during the first year.",0,"provisional-водій у перший рік може будь-коли возити друзів до 20 років","Потрібен батько, опікун або водій від 25 років.","A parent, guardian or licensed driver 25 or older must be present."],
["a provisional driver may not drive for pay.",1,"provisional-водієві не можна працювати водієм за плату"],
["a work exception to minor restrictions requires a note signed by the employer.",1,"для винятку через роботу потрібна записка від роботодавця"],
["a school exception requires only the student’s own note.",0,"для шкільного винятку досить записки самого учня","Підписує директор, декан або уповноважений.","A principal, dean or designee must sign."],
["a parent or guardian may cancel a teen’s license.",1,"батьки можуть скасувати права підлітка"],
["a minor with two at-fault collisions in the first year cannot drive for 30 days without an adult 25 or older.",1,"після двох аварій зі своєї вини неповнолітній 30 днів їздить лише з дорослим від 25 років"],
["a third at-fault collision or conviction brings a minor a 6-month suspension and 1 year of probation.",1,"третя аварія чи порушення неповнолітнього: 6 місяців позбавлення й рік випробування"],
["turning 18 erases a teen’s existing suspension or probation.",0,"18-річчя скасовує чинне позбавлення чи випробувальний термін","Вони продовжують діяти.","They remain in effect."],
["an adult license may be suspended for 4 points in 12 months.",1,"дорослого можуть позбавити прав за 4 бали за 12 місяців"],
["an adult needs 10 points in 12 months before any suspension.",0,"дорослому потрібно 10 балів за 12 місяців для позбавлення","Достатньо 4 балів за 12 місяців.","Four points in 12 months is enough."],
["6 points in 24 months can lead to suspension.",1,"6 балів за 24 місяці можуть призвести до позбавлення"],
["8 points in 36 months can lead to suspension.",1,"8 балів за 36 місяців можуть призвести до позбавлення"],
["traffic school may be used to mask a one-point violation once every 18 months.",1,"школу порушників для приховання однобального порушення можна раз на 18 місяців"],
["failing to appear in court on a ticket can suspend your driving privilege.",1,"неявка до суду за квитанцією може позбавити права керування"],
["after being served, you have 10 days to request a DMV administrative hearing.",1,"на запит адміністративного слухання в DMV є 10 днів після вручення"],
["a priority reexamination notice gives you 5 working days to contact DMV.",1,"після повідомлення про пріоритетний переогляд є 5 робочих днів, щоб звернутися в DMV"],
["DMV may reexamine a driver solely because of old age.",0,"DMV може переекзаменувати водія лише через вік","Вік сам по собі не підстава.","Age alone is not a basis."],
["physicians must report patients 14 or older with conditions such as lapses of consciousness.",1,"лікарі повідомляють DMV про пацієнтів від 14 років із втратами свідомості"],
["a hit-and-run with injury requires DMV to revoke driving privileges.",1,"за залишення місця ДТП з травмами DMV відкликає право керування"]]);
T('Загальні положення',[
["minimum liability insurance is $30,000 for one person injured or killed.",1,"мінімальна відповідальність: 30 000 $ за одну особу"],
["minimum liability for injury to more than one person is $60,000.",1,"мінімум за кількох постраждалих: 60 000 $"],
["minimum property damage liability is $5,000.",0,"мінімум за шкоду майну: 5 000 $","Мінімум 15 000 $.","The minimum is $15,000."],
["driving uninsured and having a collision can suspend your privilege for up to four years.",1,"аварія без страхування може позбавити права керування на термін до чотирьох років"],
["parents are financially responsible for drivers under 18.",1,"батьки фінансово відповідають за водіїв до 18 років"],
["a collision with over $1,000 in property damage must be reported to DMV within 10 days.",1,"ДТП зі шкодою понад 1000 $ повідомляють у DMV протягом 10 днів"],
["any injury collision must be reported to DMV on form SR 1, even if you were not at fault.",1,"про ДТП із травмами подають SR 1, навіть якщо ви не винні"],
["the police file your SR 1 report for you.",0,"поліція подає звіт SR 1 за вас","Кожен водій подає сам.","Each driver must file it."],
["an injury or death collision must be reported to law enforcement within 24 hours.",1,"про ДТП із постраждалими повідомляють поліцію протягом 24 годин"],
["you can be fined for smoking when a minor is in the vehicle.",1,"за куріння в машині з неповнолітнім штрафують"],
["wearing earplugs in both ears while driving is illegal.",1,"беруші в обох вухах за кермом заборонені"],
["a video monitor showing movies may face the driver.",0,"перед водієм може стояти монітор із фільмом","Дозволено лише навігацію та інформацію про авто тощо.","Only items such as navigation or vehicle information are allowed."],
["a toll transponder may be mounted in a 5-inch square at the upper center of the windshield.",1,"пристрій оплати доріг можна кріпити у квадраті 5 дюймів угорі по центру скла"],
["an altered or unreadable license plate is prohibited.",1,"змінений чи нечитабельний номерний знак заборонений"],
["if an unlicensed person drives your car, it can be impounded for 30 days.",1,"якщо вашим авто керує людина без прав, його можуть вилучити на 30 днів"],
["evading police in a vehicle is a minor infraction with no jail.",0,"втеча від поліції на авто — дрібне порушення без ув’язнення","Це щонайменше misdemeanor, до року в’язниці.","It is at least a misdemeanor with up to a year in jail."],
["abandoning an animal on a highway can bring a fine up to $1,000 and jail.",1,"покинути тварину на трасі: штраф до 1000 $ і можливе ув’язнення"],
["intentionally frightening horses or livestock is illegal.",1,"навмисно лякати коней чи худобу заборонено"],
["if you injure an animal, call a humane society or law enforcement.",1,"поранивши тварину, повідомте притулок або поліцію"],
["a child 6 or younger may be left alone in a car for a short errand.",0,"дитину до 6 років можна ненадовго лишити саму в машині","Заборонено.","It is illegal."],
["a young child may be left in a car in the care of someone at least 12.",1,"малу дитину можна лишити в машині під наглядом людини від 12 років"],
["state officers may ask about your immigration status during a traffic stop.",0,"поліція штату на зупинці може питати про імміграційний статус","Це дозволено лише федеральним офіцерам.","Only federal officers may ask."],
["you may decline a search of your vehicle but must not physically resist.",1,"можна відмовитися від огляду авто, але не чинити фізичного опору"],
["officers generally must state the reason for a stop before questioning you.",1,"офіцер зазвичай має назвати причину зупинки до запитань"]]);
T('Розмітка',[
["two sets of solid double yellow lines two or more feet apart are a barrier you may not cross.",1,"дві подвійні жовті на відстані від 2 футів — бар’єр, який не перетинають"],
["lane number 1 is the rightmost lane.",0,"смуга №1 — крайня права","Нумерація йде зліва.","Lanes are numbered from the left."],
["you may turn left across a single set of double yellow lines into a driveway.",1,"через одну подвійну жовту можна повернути ліворуч у проїзд"],
["you may drive up to 200 feet in a center left turn lane.",1,"центральною смугою повороту можна їхати до 200 футів"],
["you may drive half a mile in the center left turn lane to skip traffic.",0,"центральною смугою можна проїхати пів милі, оминаючи затор","Не більш як 200 футів.","The limit is 200 feet."],
["you may enter a bike lane within 200 feet before turning right.",1,"перед поворотом праворуч у велосмугу заїжджають у межах 200 футів"],
["you may cross a bus-only lane to make a right turn.",1,"автобусну смугу можна перетнути для повороту праворуч"],
["carpool lanes may be used by motorcycles.",1,"мотоциклам можна їхати смугою HOV"],
["you may cross double solid lines to leave a carpool lane if traffic is light.",0,"зі смуги HOV можна виїхати через подвійну суцільну, якщо вільно","Виїжджають лише в позначених місцях.","Use only designated exits."]]);
T('Маневрування',[
["you may not make a U-turn where you cannot see 200 feet in each direction.",1,"розворот заборонений, якщо не видно 200 футів в обидва боки"],
["a U-turn in front of a fire station is allowed.",0,"перед пожежною частиною можна розвертатися","Заборонено.","It is never allowed."],
["in a residential district you may U-turn if no vehicle is approaching within 200 feet.",1,"у житловій зоні розворот можливий, якщо немає авто ближче 200 футів"],
["U-turns are allowed on one-way streets.",0,"на односторонній вулиці можна розвертатися","Заборонено.","They are not allowed."],
["in a business district a U-turn is allowed only at an intersection or divided-highway opening.",1,"у діловій зоні розворот лише на перехресті чи в розриві розділювача"],
["you may turn left on red from a one-way street onto a one-way street after yielding, unless prohibited.",1,"ліворуч на червоний з односторонньої на односторонню можна, пропустивши інших"],
["you may turn right against a red arrow after stopping.",0,"на червону стрілку праворуч можна повернути після зупинки","Не можна.","Wait for green."],
["to exit a freeway, signal about 5 seconds (roughly 400 feet) before the exit.",1,"перед з’їздом сигналять приблизно за 5 секунд (400 футів)"],
["on city streets you need a gap of about 150 feet to enter or cross traffic.",1,"у місті для виїзду потрібен проміжок близько 150 футів"],
["on a highway a gap of about 50 feet is enough to pull out.",0,"на трасі для виїзду досить 50 футів","Потрібно близько 300 футів.","About 300 feet is needed."],
["when parallel parking, look for a space at least 3 feet longer than your car.",1,"для паралельного паркування шукайте місце на 3 фути довше за авто"],
["when parallel parking, back in at about a 45-degree angle.",1,"паралельно паркуючись, заїжджають під кутом близько 45°"],
["straight-line backing practice means staying within 3 feet of the curb.",1,"під час руху назад по прямій тримаються в межах 3 футів від бордюру"]]);
T('Обгін і роз’їзд',[
["you should pass only if a hill or curve ahead is at least one third of a mile away.",1,"обганяють, лише якщо до повороту чи вершини щонайменше третина милі"],
["you may not pass within 100 feet of a bridge, tunnel, intersection or railroad crossing.",1,"не можна обганяти за 100 футів до мосту, тунелю, перехрестя чи переїзду"],
["passing on the right is allowed on a one-way street.",1,"на односторонній вулиці можна обганяти праворуч"],
["you must use a turnout when you are slow and five or more vehicles follow you on a two-lane road.",1,"повільний водій з чергою з 5 авто на двосмуговій має з’їхати на turnout"],
["you only need a turnout when 15 vehicles are behind you.",0,"turnout потрібен лише коли позаду 15 авто","Досить п’яти.","Five is enough."],
["on a mountain road, a downhill vehicle should back up when two cannot pass.",1,"на гірській дорозі назад здає той, хто спускається"],
["sound your horn on narrow mountain roads if you cannot see 200 feet ahead.",1,"на вузькій гірській дорозі сигналять, якщо не видно на 200 футів"],
["you may pass a stopped trolley at a safety zone at no more than 10 mph.",1,"трамвай біля острівця безпеки обминають не швидше 10 миль/год"],
["you should pass a large truck on its right side.",0,"вантажівку обганяють праворуч","Завжди ліворуч.","Pass it on the left."]]);
T('Швидкість і дистанція',[
["the usual maximum on two-lane undivided highways is 55 mph unless posted otherwise.",1,"на двосмуговій без розділювача максимум зазвичай 55 миль/год"],
["vehicles towing trailers are generally limited to 55 mph.",1,"з причепом зазвичай не швидше 55 миль/год"],
["the usual maximum on most California highways is 80 mph.",0,"на більшості трас Каліфорнії максимум 80 миль/год","Зазвичай 65 миль/год.","It is usually 65 mph."],
["near an uncontrolled railroad crossing with poor visibility the limit is 15 mph within 100 feet.",1,"біля переїзду з поганим оглядом за 100 футів ліміт 15 миль/год"],
["in heavy rain with visibility under 100 feet, do not exceed 30 mph.",1,"при видимості менш як 100 футів не їдьте швидше 30 миль/год"],
["on ice you should drive no faster than about 5 mph.",1,"на льоду не швидше приблизно 5 миль/год"],
["neighborhood electric vehicles may not use roads with limits above 35 mph.",1,"малі електромобілі NEV не їздять дорогами з лімітом понад 35 миль/год"],
["a passenger car at 55 mph can stop in about 300 feet, a large truck may need up to 400.",1,"на 55 миль/год легковик стане за ~300 футів, вантажівка — до 400"],
["you should scan at least 10 seconds ahead.",1,"оглядайте дорогу щонайменше на 10 секунд уперед"],
["fines are doubled in construction zones when workers are present.",1,"у зоні робіт із робітниками штрафи подвоюються"],
["assaulting a highway worker can bring a fine up to $2,000 and a year in jail.",1,"напад на дорожнього робітника: до 2000 $ і року в’язниці"]]);
T('Зупинка і стоянка',[
["parking is forbidden within 15 feet of a fire hydrant.",1,"не паркуються за 15 футів від гідранта"],
["near a crosswalk with a curb extension the no-parking distance is 15 feet.",1,"біля переходу з виступом бордюру заборонена зона 15 футів"],
["you must not park within 3 feet of a disabled sidewalk ramp.",1,"не паркуються за 3 фути від пандуса"],
["at a yellow curb a private driver may leave the car and go shopping.",0,"біля жовтого бордюру приватний водій може піти за покупками","Зазвичай водій лишається біля авто.","The driver usually must stay with the vehicle."],
["you may park in the crosshatched area next to a disabled space for a short time.",0,"на заштрихованій ділянці біля місця для людей з інвалідністю можна ненадовго стати","Заборонено.","Never park there."],
["a gasoline car may park in a space marked for zero-emission vehicles.",0,"бензинове авто може стати на місце для електромобілів","Місце лише для zero-emission.","Only zero-emission vehicles may."],
["a vehicle left on a freeway for more than four hours may be removed.",1,"авто, залишене на фривеї понад 4 години, можуть прибрати"],
["parking between a safety zone and the curb is not allowed.",1,"між острівцем безпеки й бордюром не паркуються"]]);
T('Світло і сигнали',[
["headlights are required when it is too dark to see 1,000 feet ahead.",1,"фари потрібні, коли не видно на 1000 футів"],
["headlights are required on mountain roads and in tunnels even on sunny days.",1,"на гірських дорогах і в тунелях фари потрібні навіть удень"],
["you may use only fog lights in heavy fog.",0,"у густому тумані досить лише протитуманних","Увімкніть ближнє світло.","Use low-beam headlights."],
["tap the brake lightly three or four times to warn drivers behind.",1,"легке натискання гальма 3–4 рази попереджає тих, хто позаду"],
["if you turn just after an intersection, start signaling when you are almost through it.",1,"якщо повертаєте одразу за перехрестям, сигналіть, майже проїхавши його"]]);
T('Пішоходи і велосипедисти',[
["bicyclists under 18 must wear a helmet.",1,"велосипедисти до 18 років мають носити шолом"],
["bicyclists should ride facing oncoming traffic.",0,"велосипедист має їхати назустріч потоку","Їдуть у напрямку руху.","Ride in the same direction as traffic."],
["at night a bicycle needs a front white lamp visible from 300 feet.",1,"вночі велосипеду потрібен білий передній ліхтар, видимий за 300 футів"],
["a bicycle’s rear red reflector or light must be visible from 500 feet.",1,"задній червоний відбивач має бути видно за 500 футів"],
["bicycles are never allowed on any California freeway.",0,"велосипедам заборонені всі фривеї Каліфорнії","На окремих ділянках без альтернативи дозволено.","Some sections without an alternate route allow them."],
["lane splitting by motorcycles is legal in California.",1,"проїзд мотоцикла між смугами в Каліфорнії законний"],
["drivers must yield to pedestrians even while the Don’t Walk signal flashes.",1,"пішоходам поступаються навіть під час миготіння сигналу «не йти»"],
["a bicycle DUI at ages 13–20 can delay or suspend driving privileges for a year.",1,"їзда п’яним на велосипеді у 13–20 років може відстрочити права на рік"]]);
T('Залізничні переїзди',[
["when a train is signaled, stop at least 15 feet from the nearest track.",1,"перед поїздом зупиняються щонайменше за 15 футів від колії"],
["if the gate rises you may go even while red lights are still flashing.",0,"якщо шлагбаум піднявся, можна їхати попри миготіння","Чекайте, доки вогні згаснуть.","Wait until the lights stop."]]);
T('Обов’язки водія',[
["it is illegal to follow within 300 feet of an emergency vehicle with its siren on.",1,"не ближче 300 футів за спецавто з увімкненою сиреною"],
["you can be arrested for driving to the scene of a fire or disaster to look.",1,"за поїздку подивитися на пожежу чи катастрофу можуть заарештувати"],
["failing to stop for a school bus with red lights can cost up to $1,000 and a one-year suspension.",1,"проїзд повз шкільний автобус з червоними: до 1000 $ і рік без прав"],
["during a police stop you should move to the right shoulder even from a carpool lane.",1,"на вимогу поліції з’їжджають на праве узбіччя навіть зі смуги HOV"],
["during a CHP traffic break you may pass the patrol car if there is room.",0,"під час «traffic break» можна обігнати патруль","Не обганяйте патруль.","Do not pass the patrol vehicle."],
["cargo more than 4 feet past the rear bumper needs a 12-inch red or orange flag.",1,"вантаж понад 4 фути за бампером позначають прапорцем 12 дюймів"],
["cargo may stick out 2 feet beyond the left fender.",0,"вантаж може виступати на 2 фути за ліве крило","Нічого не має виступати зліва.","Nothing may extend past the left fender."],
["you may throw a lit cigarette from your car if the road is wet.",0,"на мокрій дорозі можна викинути недопалок","Заборонено.","It is illegal."],
["minors may not use a phone while driving except to call for emergency help.",1,"неповнолітнім не можна користуватися телефоном за кермом, крім екстрених викликів"],
["the Freeway Service Patrol will tow your car to a private repair shop for free.",0,"патруль допомоги безкоштовно відтягне авто до приватного СТО","До приватних майстерень не буксирує.","It does not tow to private shops."],
["call 511 for Freeway Service Patrol information.",1,"інформацію про патруль допомоги дає номер 511"]]);
T('Безпека руху і техніка водіння',[
["children under 2 must ride rear-facing unless they are 40 pounds or 3 feet 4 inches or more.",1,"діти до 2 років (менші за 40 фунтів і 3’4″) їдуть спиною вперед"],
["children under 8 and shorter than 4 feet 9 inches belong in a child restraint in the back seat.",1,"діти до 8 років і нижчі 4’9″ — у кріслі на задньому сидінні"],
["every 6-year-old may use an adult belt in the front seat.",0,"кожна 6-річна дитина може сидіти спереду з дорослим ременем","Потрібне дитяче крісло ззаду, крім винятків.","A restraint in the rear is required, with limited exceptions."],
["you can be ticketed if a passenger under 16 is not belted.",1,"водія штрафують за непристебнутого пасажира до 16 років"],
["do not use cruise control in high winds.",1,"при сильному вітрі не вмикайте круїз-контроль"]]);
T('Алкоголь і випробувальний термін',[
["a driver on DUI probation violates the law at 0.01% BAC.",1,"водій на DUI-випробуванні порушує вже при 0,01%"],
["a driver carrying passengers for hire is limited to 0.08%.",0,"для перевезення пасажирів за плату межа 0,08%","Межа 0,04%.","The limit is 0.04%."],
["refusing a chemical test brings a one-year suspension or revocation.",1,"відмова від тесту — рік без права керування"],
["after a DUI arrest you have 10 days to request a DMV hearing.",1,"після арешту за DUI є 10 днів на слухання в DMV"],
["a temporary license issued after a DUI arrest lasts 30 days.",1,"тимчасові права після арешту за DUI діють 30 днів"],
["a DUI conviction stays on your record for 10 years.",1,"засудження за DUI лишається в записі 10 років"],
["a DUI conviction can require an ignition interlock device.",1,"після DUI можуть вимагати алкозамок"],
["drivers under 21 may carry open beer if an adult friend drives with them.",0,"водій до 21 може везти відкрите пиво, якщо поруч дорослий","Лише повні запечатані ємності або в багажнику.","Containers must be sealed and unopened or in the trunk."],
["a preliminary screening of 0.05% or higher lets an officer require a breath or blood test.",1,"попередній тест від 0,05% дозволяє вимагати тест дихання чи крові"],
["an open alcohol container may be kept in the glove box.",0,"відкриту пляшку можна тримати в бардачку","Не можна.","It is not allowed."],
["passengers may eat cannabis products in a moving car because only the driver is restricted.",0,"пасажирам можна вживати канабіс у русі","Заборонено й пасажирам.","It is illegal for passengers too."],
["cannabis in a vehicle must be sealed or kept in the trunk or away from passengers.",1,"канабіс у авто має бути запечатаний або в багажнику"]]);
})();

// Один набір «США» без штатів: переносимо лише твердження, не прив'язані до норм конкретного штату; решту (цифри Каліфорнії) на сайт не виводимо.
(()=>{const U=window.PACKS.us,C=window.PACKS.usca;
const keep=new Set(['turning 18 erases a teen’s existing suspension or probation.','failing to appear in court on a ticket can suspend your driving privilege.','a hit-and-run with injury requires DMV to revoke driving privileges.','an altered or unreadable license plate is prohibited.','intentionally frightening horses or livestock is illegal.','if you injure an animal, call a humane society or law enforcement.','you may decline a search of your vehicle but must not physically resist.','a U-turn in front of a fire station is allowed.','when parallel parking, look for a space at least 3 feet longer than your car.','when parallel parking, back in at about a 45-degree angle.','passing on the right is allowed on a one-way street.','on a mountain road, a downhill vehicle should back up when two cannot pass.','you should pass a large truck on its right side.','at a yellow curb a private driver may leave the car and go shopping.','you may park in the crosshatched area next to a disabled space for a short time.','a gasoline car may park in a space marked for zero-emission vehicles.','parking between a safety zone and the curb is not allowed.','you may use only fog lights in heavy fog.','bicyclists should ride facing oncoming traffic.','if the gate rises you may go even while red lights are still flashing.','during a CHP traffic break you may pass the patrol car if there is room.','you may throw a lit cigarette from your car if the road is wet.','do not use cruise control in high winds.','a DUI conviction can require an ignition interlock device.','an open alcohol container may be kept in the glove box.','passengers may eat cannabis products in a moving car because only the driver is restricted.','you may turn left on red from a one-way street onto a one-way street after yielding, unless prohibited.','during a police stop you should move to the right shoulder even from a carpool lane.','drivers must yield to pedestrians even while the Don’t Walk signal flashes.','you may cross double solid lines to leave a carpool lane if traffic is light.']);
C.questions.filter(q=>q.loc&&keep.has(q.loc[0])).forEach(q=>{const x=Object.assign({},q,{loc:q.loc.slice()});x.loc[0]=x.loc[0].replace('a CHP traffic break','a police traffic break');
 if(/California Driver/.test(x.loc[2]))x.loc[2]=x.loc[1][0]==='True'?'This statement is correct.':'This statement is not correct.';
 if(/Каліфорнії/.test(x.e))x.e=x.loc[1][0]==='True'?'Твердження правильне.':'Твердження неправильне.';U.questions.push(x)});
delete window.PACKS.usca;})();
// без згадок конкретних штатів у поясненнях
(()=>{window.PACKS.us.questions.forEach(q=>{if(!q.loc)return;const re=/California|Каліфорні|New York|Utah|Юті|New Hampshire|Нью-/;
 if(re.test(q.loc[2]))q.loc[2]=(q.loc[2].split(/(?<=\.)\s+/).filter(s=>!re.test(s)).join(' '))||'Exact rules depend on local law.';
 if(re.test(q.e))q.e=(q.e.split(/(?<=\.)\s+/).filter(s=>!re.test(s)).join(' '))||'Точні норми залежать від місцевих правил.';});})();
