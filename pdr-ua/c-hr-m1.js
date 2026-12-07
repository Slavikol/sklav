// Хорватія, додаткові питання (частина 1): ZSPC та загальні правила безпеки. Потрібна перевірка людиною.
(()=>{const R=window.PACKS.hr,LB={uk:['Вірно','Невірно'],loc:['Točno','Netočno']},T=(t,l)=>R.TF(t,l,LB);
T('Швидкість і дистанція',[
["якщо швидкість збільшити вдвічі, гальмівний шлях зростає приблизно вчетверо","Ako se brzina udvostruči, put kočenja poraste otprilike četiri puta.",1,"Гальмівний шлях залежить від квадрата швидкості.","Put kočenja ovisi o kvadratu brzine."],
["дистанцію у два секунди достатньо тримати лише на сухій дорозі, на мокрій можна коротшу","Razmak od dvije sekunde potreban je samo na suhom, a na mokrom može biti kraći.",0,"На мокрій дорозі дистанцію треба збільшувати.","Na mokrom kolniku razmak treba povećati."],
["навантажене авто потребує довшого гальмівного шляху, ніж порожнє","Opterećeno vozilo treba dulji put kočenja nego prazno.",1,"Більша маса означає довше гальмування.","Veća masa znači dulje kočenje."],
["знак обмеження швидкості діє до наступного знака, що змінює або скасовує обмеження","Znak ograničenja brzine vrijedi do sljedećeg znaka koji ga mijenja ili ukida.",1,"Обмеження діє на ділянці, яку позначає знак.","Ograničenje vrijedi na dionici koju znak označava."],
["у разі сильного бокового вітру на мосту слід збільшити швидкість, щоб авто було стійкішим","Pri jakom bočnom vjetru na mostu treba povećati brzinu da vozilo bude stabilnije.",0,"Швидкість слід знизити й міцніше тримати кермо.","Brzinu treba smanjiti i čvršće držati volan."],
["у темну пору року на неосвітленій дорозі швидкість обирають так, щоб встигнути зупинитись у зоні дії фар","U mraku na neosvijetljenoj cesti brzina se bira tako da se može stati u dometu svjetala.",1,"Інакше перешкоду побачиш запізно.","Inače se prepreka vidi prekasno."],
["на гравійному покритті гальмівний шлях коротший, ніж на асфальті","Na šljunčanoj podlozi put kočenja kraći je nego na asfaltu.",0,"Зчеплення на гравії гірше, шлях довший.","Prianjanje na šljunku je lošije, put je dulji."],
]);
T('Загальні положення',[
["Хорватія — країна з правостороннім рухом","U Hrvatskoj se vozi desnom stranom ceste.",1,"Транспорт рухається правою стороною.","Promet se odvija desnom stranom."],
["водій відповідає за стан свого ТЗ і перед виїздом має переконатись у його справності","Vozač je odgovoran za ispravnost svojeg vozila i mora to provjeriti prije vožnje.",1,"Відповідальність лежить на водієві.","Odgovornost je na vozaču."],
["сигнали поліцейського мають перевагу над світлофором і знаками","Znakovi policijskog službenika imaju prednost pred semaforom i prometnim znakovima.",1,"Вказівки уповноваженої особи старші.","Naredbe ovlaštene osobe imaju prednost."],
["рухаючись заднім ходом, водій несе відповідальність за безпеку, навіть якщо хтось допомагає","Pri vožnji unatrag vozač je odgovoran za sigurnost i kad mu netko pomaže.",1,"Відповідальність залишається за водієм.","Odgovornost ostaje na vozaču."],
["у населеному пункті розворот на перехресті дозволений завжди, незалежно від знаків","U naselju je okretanje na raskrižju uvijek dopušteno, bez obzira na znakove.",0,"Знаки можуть забороняти розворот.","Znakovi mogu zabraniti okretanje."],
["водій має безпечно виконувати маневр, не створюючи небезпеки й не обмежуючи інших","Vozač mora radnju izvesti tako da ne ugrozi i ne ometa druge sudionike.",1,"Основний принцип безпеки.","Temeljno načelo sigurnosti."],
]);
T('Алкоголь і випробувальний термін',[
["для водіїв-початківців алкоголь у крові має бути 0,0 ‰ до 24 років","Mladi vozači do 24 godine ne smiju imati alkohola u krvi.",1,"Для молодих водіїв діє нульовий ліміт.","Za mlade vozače vrijedi nulta granica."],
["кава й холодний душ швидко приводять у норму рівень алкоголю в крові","Kava i hladan tuš brzo smanjuju alkohol u krvi.",0,"Алкоголь виводиться лише з часом.","Alkohol se razgrađuje samo s vremenom."],
["відмова пройти перевірку на алкоголь є порушенням","Odbijanje alkotesta je prekršaj.",1,"Перевірку на вимогу поліції проходять обов’язково.","Test na zahtjev policije je obvezan."],
["алкоголь погіршує реакцію й сприйняття відстані","Alkohol usporava reakciju i narušava procjenu udaljenosti.",1,"Навіть малі дози впливають на водіння.","Čak i male količine utječu na vožnju."],
["вживання наркотиків за кермом заборонене незалежно від кількості","Vožnja pod utjecajem opojnih droga zabranjena je bez obzira na količinu.",1,"Дозволеного рівня наркотиків немає.","Dopuštene razine droge nema."],
["після кількох пива можна їхати, якщо почуваєшся добре","Nakon nekoliko piva smije se voziti ako se osjećamo dobro.",0,"Самопочуття не показує реального рівня алкоголю.","Osjećaj ne pokazuje stvarnu razinu alkohola."],
]);
T('Права та документи',[
["водій має мати при собі посвідчення водія й реєстраційні документи на авто","Vozač mora imati sa sobom vozačku dozvolu i dokumente o vozilu.",1,"Документи показують на вимогу поліції.","Dokumenti se pokazuju na zahtjev policije."],
["водій зобов’язаний показати документи на вимогу уповноваженої особи","Vozač je dužan na zahtjev ovlaštene osobe predočiti dokumente.",1,"Це обов’язок водія.","To je obveza vozača."],
["посвідчення водія категорії B дає право керувати мотоциклом","Vozačka dozvola B kategorije daje pravo upravljanja motociklom.",0,"Для мотоцикла потрібна категорія A.","Za motocikl je potrebna A kategorija."],
["водій, що втратив посвідчення, має повідомити про це й отримати дублікат","Vozač koji izgubi dozvolu mora to prijaviti i zatražiti duplikat.",1,"Керувати без посвідчення не можна.","Bez dozvole se ne smije voziti."],
["під час навчальної їзди поруч із кандидатом обов’язково має бути інструктор","Tijekom vožnje na obuci uz kandidata mora biti instruktor vožnje.",1,"Без інструктора навчальна їзда заборонена.","Bez instruktora obuka nije dopuštena."],
["посвідчення водія дійсне безстроково й не потребує заміни","Vozačka dozvola vrijedi neograničeno i nikad se ne mijenja.",0,"Посвідчення має термін дії.","Dozvola ima rok valjanosti."],
["водій із вадами зору має їздити в окулярах чи лінзах, якщо це записано в посвідченні","Vozač koji ima ograničenje vida mora voziti s naočalama ili lećama ako je to u dozvoli.",1,"Умова з посвідчення обов’язкова.","Uvjet iz dozvole je obvezan."],
["керування авто без посвідчення відповідної категорії є порушенням","Vožnja bez dozvole odgovarajuće kategorije je prekršaj.",1,"Потрібна категорія саме для цього ТЗ.","Potrebna je kategorija za to vozilo."],
]);
T('Зупинка і стоянка',[
["паркування на пішохідному переході заборонене","Parkiranje na pješačkom prijelazu je zabranjeno.",1,"Це створює небезпеку для пішоходів.","To ugrožava pješake."],
["парковка перед в’їздом у чужий двір, що блокує виїзд, дозволена на короткий час","Parkiranje ispred tuđeg dvorišta, kojim se blokira izlaz, dopušteno je kratko.",0,"Блокувати виїзд не можна.","Blokiranje izlaza nije dopušteno."],
["зупинка на узбіччі автомагістралі без нагальної потреби заборонена","Zaustavljanje na rubu autoceste bez nužnosti je zabranjeno.",1,"Лише у разі вимушеної зупинки.","Samo u slučaju nužnog zaustavljanja."],
["при залишанні авто на схилі колеса слід повернути так, щоб воно не покотилось на дорогу","Pri parkiranju na nagibu kotače treba okrenuti da vozilo ne otkotrlja na cestu.",1,"Додатково вмикають стоянкове гальмо.","Dodatno se uključuje ručna kočnica."],
["перед виходом із авто на дорозі слід переконатись, що ззаду немає транспорту чи велосипедистів","Prije izlaska iz vozila treba provjeriti dolazi li s leđa promet ili biciklisti.",1,"Небезпека від відкритих дверей.","Opasnost od otvaranja vrata."],
["двигун і ключі можна залишити в авто, якщо відійти ненадовго","Motor i ključ smiju se ostaviti u vozilu ako se odlazi nakratko.",0,"Авто слід вимкнути й убезпечити від крадіжки.","Vozilo treba ugasiti i osigurati."],
["парковка на тротуарі заборонена, якщо залишається замало місця для пішоходів","Parkiranje na nogostupu zabranjeno je ako ostane premalo mjesta za pješake.",1,"Пішоходи мають проходити вільно.","Pješaci moraju slobodno proći."],
]);
T('Обгін і роз’їзд',[
["перед обгоном слід переконатись, що дорога вільна на достатній відстані","Prije pretjecanja treba se uvjeriti da je cesta slobodna na dovoljnoj udaljenosti.",1,"Обгін починають лише за безпечних умов.","Pretječe se samo u sigurnim uvjetima."],
["обганяти можна на вершині підйому, якщо є бажання поспішати","Pretjecati se smije na vrhu uspona ako se žuri.",0,"На вершині підйому видимість обмежена.","Na vrhu uspona vidljivost je ograničena."],
["під час обгону слід вмикати покажчик повороту","Pri pretjecanju treba uključiti pokazivač smjera.",1,"Це попереджає інших учасників.","To upozorava druge sudionike."],
["під час розминання на вузькій дорозі водій, що має перешкоду на своїй стороні, пропускає зустрічного","Pri mimoilaženju vozač koji ima prepreku na svojoj strani propušta suprotni smjer.",1,"Той, хто біля перешкоди, чекає.","Tko je uz prepreku, čeka."],
["водій, якого обганяють, може збільшити швидкість, щоб не дозволити обгін","Vozač kojeg pretječu smije povećati brzinu da spriječi pretjecanje.",0,"Збільшувати швидкість забороняється.","Povećanje brzine nije dopušteno."],
["обгін поруч із переходом, де зупинилось авто, що пропускає пішохода, заборонений","Pretjecanje vozila koje je stalo ispred pješačkog prijelaza zbog pješaka je zabranjeno.",1,"Пішохода може бути не видно.","Pješak možda nije vidljiv."],
["після обгону слід повернутись на свою смугу так, щоб не заважати обгнаному","Nakon pretjecanja treba se vratiti u svoju traku bez ometanja pretečenog.",1,"Не підрізайте обгнане авто.","Ne prerezujte pretečeno vozilo."],
]);
T('Світло і сигнали',[
["дальнє світло слід перемикати на ближнє при зустрічному транспорті","Dugo svjetlo treba prebaciti na kratko kad se približava vozilo iz suprotnog smjera.",1,"Щоб не засліпити інших.","Da se drugi ne zaslijepe."],
["протитуманні фари доречно вмикати при ясній погоді вночі","Svjetla za maglu uključuju se po vedrom vremenu noću.",0,"Їх вмикають лише при поганій видимості.","Uključuju se samo pri smanjenoj vidljivosti."],
["аварійну сигналізацію вмикають, коли авто створює небезпеку для інших","Pokazivači opasnosti uključuju se kad vozilo predstavlja opasnost za druge.",1,"Наприклад, при вимушеній зупинці.","Primjerice pri prisilnom zaustavljanju."],
["при буксируванні несправного авто вмикають аварійну сигналізацію","Pri vuči neispravnog vozila uključuju se pokazivači opasnosti.",1,"Це попереджає інших водіїв.","Time se upozoravaju drugi vozači."],
["покажчик повороту вмикають за мить до самого маневру, коли руль уже повернуто","Pokazivač smjera uključuje se tek kad je volan već okrenut.",0,"Сигнал подають заздалегідь.","Signal se daje unaprijed."],
["вночі за містом у разі зустрічі авто дальнє світло залишають увімкненим","Noću izvan naselja pri susretu s vozilom dugo svjetlo ostavlja se uključeno.",0,"Треба перемкнути на ближнє.","Treba prebaciti na kratko svjetlo."],
["габаритні вогні можна використовувати замість фар у тумані","U magli se smiju koristiti samo pozicijska svjetla umjesto kratkih.",0,"У тумані потрібні ближні або протитуманні фари.","U magli su potrebna kratka svjetla ili svjetla za maglu."],
["задні протитуманні ліхтарі вмикають лише в умовах дуже поганої видимості","Stražnja svjetla za maglu uključuju se samo pri vrlo slaboj vidljivosti.",1,"Інакше вони засліплюють інших.","Inače zasljepljuju druge."],
]);
T('Автомагістраль і особливі умови',[
["на автомагістралі мінімальна швидкість руху — 60 км/год","Na autocesti najmanja dopuštena brzina je 60 km/h.",1,"Повільніші ТЗ не повинні їздити автомагістраллю.","Sporija vozila ne smiju na autocestu."],
["на автомагістралі пішоходам дозволено ходити узбіччям","Pješacima je dopušteno hodati rubom autoceste.",0,"Пішоходам вхід на автомагістраль заборонений.","Pješacima je pristup zabranjen."],
["у разі поломки на автомагістралі водій має відвести авто якомога далі від смуги та діяти безпечно","Pri kvaru na autocesti vozilo treba maknuti što dalje od prometne trake i postupiti sigurno.",1,"Пасажирам краще вийти за огорожу.","Putnici trebaju izaći iza ograde."],
["на смугах розгону слід збільшити швидкість, щоб вливатись у потік","Na traci za ubrzavanje treba ubrzati kako bi se uključilo u promet.",1,"Вливання відбувається на швидкості потоку.","Uključivanje je brzinom prometa."],
["пропускати транспорт, що їде магістраллю, не потрібно, якщо ви на смузі розгону","Na traci za ubrzavanje ne treba propuštati promet na autocesti.",0,"Потік на магістралі має перевагу.","Promet na autocesti ima prednost."],
["під час руху автомагістраллю слід робити перерви на відпочинок","Pri vožnji autocestom treba praviti stanke za odmor.",1,"Монотонність знижує увагу.","Monotonija smanjuje pozornost."],
]);
T('Пішоходи і велосипедисти',[
["водій має пропустити пішохода, який уже ступив на пішохідний перехід","Vozač mora propustiti pješaka koji je stupio na pješački prijelaz.",1,"Пішохід на переході має перевагу.","Pješak na prijelazu ima prednost."],
["водій може обігнати авто, що зупинилось перед переходом, якщо не бачить пішоходів","Vozač smije preteći vozilo koje je stalo ispred prijelaza ako ne vidi pješake.",0,"Обганяти такий транспорт заборонено.","Pretjecanje takvog vozila je zabranjeno."],
["велосипедист має подавати сигнал рукою перед поворотом","Biciklist mora dati znak rukom prije skretanja.",1,"Так інші знатимуть про маневр.","Tako drugi znaju za radnju."],
["вночі велосипед повинен мати передні й задні світловідбивачі або світло","Noću bicikl mora imati prednje i stražnje svjetlo ili odbljesak.",1,"Видимість — основа безпеки.","Vidljivost je temelj sigurnosti."],
["велосипедисти можуть їхати по тротуару, якщо пішоходів немає","Biciklisti smiju voziti nogostupom ako nema pješaka.",0,"Їхати слід дорогою чи велосипедною доріжкою.","Treba voziti kolnikom ili biciklističkom stazom."],
["водій має залишати збоку від велосипедиста достатній інтервал під час обгону","Vozač pri pretjecanju biciklista mora ostaviti dovoljan bočni razmak.",1,"Не заїжджати впритул.","Ne voziti preblizu."],
["поблизу шкіл і дитячих садків слід їхати з особливою обережністю","U blizini škola i vrtića treba voziti s osobitim oprezom.",1,"Діти можуть вибігти на дорогу.","Djeca mogu istrčati na cestu."],
["сліпі пішоходи з білою тростиною на переході мають таке саме право проходу, як і інші","Slijepi pješaci s bijelim štapom na prijelazu imaju isto pravo prolaska kao i drugi.",1,"Їм слід дати більше часу й місця.","Treba im dati više vremena i prostora."],
["пішохід на дорозі без тротуару при русі вночі має бути помітним","Pješak na cesti bez nogostupa noću treba biti uočljiv.",1,"Світловідбивні елементи підвищують безпеку.","Reflektirajući elementi povećavaju sigurnost."],
]);
T('ДТП і перша допомога',[
["номер служби порятунку 112 діє безкоштовно по всій Хорватії","Broj hitnih službi 112 je besplatan u cijeloj Hrvatskoj.",1,"Єдиний номер екстреної допомоги.","Jedinstveni broj za hitne slučajeve."],
["номер швидкої допомоги в Хорватії — 194","Broj hitne medicinske pomoći u Hrvatskoj je 194.",1,"Також працює 112.","Radi i 112."],
["номер поліції в Хорватії — 192","Broj policije u Hrvatskoj je 192.",1,"Для ДТП із постраждалими викликають і швидку.","Za nesreće s ozlijeđenima zove se i hitna."],
["номер пожежної служби в Хорватії — 193","Broj vatrogasaca u Hrvatskoj je 193.",1,"Також 112.","Također 112."],
["перша дія на місці ДТП — переміщувати всіх постраждалих якнайшвидше","Prva radnja na mjestu nesreće je što prije premjestiti sve ozlijeđene.",0,"Спочатку убезпечити місце, а постраждалих без потреби не рухати.","Prvo osigurati mjesto, a ozlijeđene ne pomicati bez potrebe."],
["якщо постраждалий не дихає, слід розпочати серцево-легеневу реанімацію до приїзду швидкої","Ako ozlijeđeni ne diše, treba započeti reanimaciju do dolaska hitne.",1,"Ритм — близько 100–120 натискань за хвилину.","Ritam je oko 100-120 pritisaka u minuti."],
["сильну кровотечу зупиняють притисканням і тиснучою пов’язкою","Jako krvarenje zaustavlja se pritiskom i tlačnim zavojem.",1,"Рану не промивають під час сильної кровотечі.","Ranu se ne ispire pri jakom krvarenju."],
["шолом мотоцикліста при ДТП слід негайно зняти","Kacigu motociklista nakon nesreće treba odmah skinuti.",0,"Без потреби не знімають, щоб не пошкодити хребет.","Ne skida se bez potrebe radi kralježnice."],
["при опіках слід охолодити уражене місце прохолодною водою","Opekline treba hladiti hladnom vodom.",1,"Лід не прикладають безпосередньо.","Led se ne stavlja izravno."],
["свідок ДТП має надати допомогу в межах своїх можливостей","Svjedok nesreće dužan je pružiti pomoć u okviru svojih mogućnosti.",1,"Ігнорувати постраждалих не можна.","Ne smije se ignorirati ozlijeđene."],
]);
T('Безпека руху і техніка водіння',[
["перед виїздом слід налаштувати підголівник так, щоб його верх був на рівні верху голови","Prije vožnje naslon za glavu podesi se da mu je vrh u razini vrha glave.",1,"Це зменшує ризик травми шиї.","Time se smanjuje rizik ozljede vrata."],
["під час гальмування слід тримати двигун увімкнутим, а зчеплення вичавлювати лише перед зупинкою","Pri kočenju spojku treba pritisnuti tek pred zaustavljanje.",1,"Так зберігається гальмування двигуном.","Tako se zadržava kočenje motorom."],
["на слизькій дорозі слід різко натискати гальмо без ABS","Na skliskoj cesti bez ABS-a treba naglo pritisnuti kočnicu.",0,"Слід гальмувати плавно.","Kočiti treba postupno."],
["у поворот краще входити на безпечній швидкості, а не гальмувати посеред нього","U zavoj treba ući sigurnom brzinom, a ne kočiti usred zavoja.",1,"Гальмування в повороті може спричинити занос.","Kočenje u zavoju može izazvati zanošenje."],
["сидіти слід так, щоб ноги мали вільний хід педалей і лікті були трохи зігнуті","Sjediti treba tako da noge slobodno dosežu pedale i laktovi budu blago savijeni.",1,"Правильна посадка — основа керування.","Pravilno sjedenje je temelj upravljanja."],
["при засліпленні зустрічними фарами слід дивитись прямо на фари","Pri zasljepljivanju svjetlima iz suprotnog smjera treba gledati ravno u svjetla.",0,"Дивитись слід на правий край дороги.","Gledati treba prema desnom rubu ceste."],
["тиск у шинах слід перевіряти на холодних шинах","Tlak u gumama treba provjeravati na hladnim gumama.",1,"Після їзди тиск вищий.","Nakon vožnje je viši."],
["рухаючись у колоні, водій має зберігати дистанцію й не гальмувати без потреби","U koloni vozač treba držati razmak i ne kočiti bez potrebe.",1,"Різке гальмування створює ефект ланцюга.","Naglo kočenje izaziva lančanu reakciju."],
]);
T('Технічний стан і документи',[
["автомобіль має проходити технічний огляд у встановлені строки","Vozilo mora na tehnički pregled u propisanim rokovima.",1,"Без огляду їздити заборонено.","Bez pregleda se ne smije voziti."],
["обов’язкове страхування цивільної відповідальності власників ТЗ існує в Хорватії","U Hrvatskoj postoji obvezno osiguranje od autoodgovornosti.",1,"Страховка покриває шкоду третім особам.","Osiguranje pokriva štetu trećim osobama."],
["мінімальна глибина протектора для легкових шин — 1,6 мм","Najmanja dubina profila guma za osobna vozila je 1,6 mm.",1,"Нижче цього шини вважаються зношеними.","Ispod toga su gume istrošene."],
["зимові шини мають мати протектор не менше 4 мм","Zimske gume moraju imati profil najmanje 4 mm.",1,"Хорватські правила для зимових шин.","Hrvatska pravila za zimske gume."],
["на одній осі можна ставити шини різних типів, якщо розміри збігаються","Na istoj osi smiju se koristiti gume različitih vrsta ako su dimenzije iste.",0,"На осі мають бути однакові шини.","Na osi trebaju biti iste gume."],
["несправне освітлення — підстава для заборони руху авто","Neispravna rasvjeta može biti razlog zabrane vožnje vozila.",1,"Освітлення впливає на безпеку.","Rasvjeta utječe na sigurnost."],
["склоочисники й омивач вважаються важливими елементами безпеки","Brisači i perači stakla važni su za sigurnost.",1,"Видимість — основа безпеки.","Vidljivost je temelj sigurnosti."],
["вихлопна система має бути герметичною, щоб не потрапляли гази в салон","Ispušni sustav mora biti nepropustan da plinovi ne uđu u kabinu.",1,"Чадний газ небезпечний для життя.","Ugljikov monoksid je opasan po život."],
["запасне колесо чи ремонтний комплект можуть бути відсутні в авто","Rezervni kotač ili komplet za popravak ne moraju biti u vozilu.",0,"Одне з двох має бути.","Jedno od to dvoje treba postojati."],
["аптечка в авто має бути з придатним терміном","Komplet prve pomoći u vozilu treba imati važeći rok.",1,"Прострочені матеріали неефективні.","Istekli materijal je neučinkovit."],
]);
T('Перехрестя і пріоритет',[
["на перехресті рівнозначних доріг діє правило правої руки, якщо знаки не вказують інакше","Na raskrižju jednakovrijednih cesta vrijedi pravilo desne strane ako znakovi ne određuju drugačije.",1,"Пропускають того, хто справа.","Propušta se vozilo s desne strane."],
["знак «Дай дорогу» зобов’язує зупинятись завжди","Znak „Ustupanje prednosti“ obvezuje na zaustavljanje uvijek.",0,"Зупинка лише за потреби; STOP — завжди.","Zaustavljanje samo ako je potrebno; STOP uvijek."],
["перед знаком STOP водій зупиняється перед лінією зупинки","Pred znakom STOP vozač staje ispred crte zaustavljanja.",1,"Якщо лінії немає — перед перехрестям.","Ako crte nema, ispred raskrižja."],
["на кільцевому перехресті із знаком «Дай дорогу» перевагу мають ТЗ у кільці","Na kružnom toku sa znakom ustupanja prednosti prednost imaju vozila u kružnom toku.",1,"Вїжджаючий пропускає.","Onaj koji ulazi, propušta."],
["вїжджаючи на кільце, слід вмикати лівий покажчик","Pri ulasku u kružni tok treba uključiti lijevi pokazivač.",0,"Праворуч — при виїзді.","Desni se uključuje pri izlasku."],
["на перехресті не слід рушати, поки не переконаєшся у вільному проїзді","Na raskrižju se ne kreće dok se ne provjeri da je prolaz slobodan.",1,"Не загороджуй перехрестя.","Ne blokiraj raskrižje."],
["трамвай має перевагу перед авто при рівнозначності доріг, якщо не діють інші знаки","Tramvaj ima prednost pred vozilima na jednakovrijednoj cesti.",1,"Трамвай, як правило, пропускають.","Tramvaj se u pravilu propušta."],
]);
T('Світлофори і регулювальник',[
["червоне світло світлофора означає, що слід зупинитись перед стоп-лінією","Crveno svjetlo semafora znači da treba stati ispred crte zaustavljanja.",1,"Якщо лінії немає — перед світлофором.","Ako crte nema, ispred semafora."],
["жовте світло дозволяє проїхати за будь-яких умов","Žuto svjetlo dopušta prolazak u svim uvjetima.",0,"Слід зупинитись, якщо це безпечно.","Treba stati ako je to sigurno."],
["зелений сигнал означає, що можна їхати, пропустивши тих, хто вже на перехресті","Zeleno svjetlo znači da se smije voziti, uz propuštanje onih koji su već na raskrižju.",1,"Спочатку переконайтесь у безпеці.","Prvo se uvjerite u sigurnost."],
["миготливе жовте світло означає, що слід їхати обережно, дотримуючись знаків","Trepereće žuto svjetlo znači oprez uz poštovanje znakova.",1,"Світлофор не регулює рух.","Semafor ne regulira promet."],
["стрілка зеленого кольору дозволяє поворот у вказаному напрямку","Zelena strelica dopušta skretanje u označenom smjeru.",1,"Пропустіть пішоходів на переході.","Propustite pješake na prijelazu."],
["регулювальник із піднятою рукою означає, що всі напрями можуть їхати","Policajac s podignutom rukom znači da svi smjerovi smiju voziti.",0,"Піднята рука — зупинитись.","Podignuta ruka znači zaustaviti se."],
["сигнали регулювальника скасовують дію світлофора","Znakovi policijskog službenika poništavaju semafor.",1,"Вказівки регулювальника старші.","Naredbe službenika su starije."],
["червоний сигнал для пішоходів не дозволяє переходити дорогу","Crveni signal za pješake ne dopušta prelazak ceste.",1,"Слід чекати зеленого.","Treba čekati zeleno."],
["коли світлофор не працює, діють знаки пріоритету","Kad semafor ne radi, vrijede znakovi prednosti.",1,"Якщо знаків немає — правило правої руки.","Ako ih nema, pravilo desne strane."],
["червоне світло світлофора на переїзді дозволяє проїхати, якщо шлагбаум піднятий","Crveno svjetlo na prijelazu preko pruge dopušta prolaz ako je branik podignut.",0,"Червоне світло — зупинка.","Crveno svjetlo znači stati."],
]);
T('Розмітка',[
["суцільна лінія розмітки посеред дороги не дозволяє її перетинати","Neisprekidana crta na sredini ceste ne smije se prelaziti.",1,"Перетин заборонений.","Prelazak nije dopušten."],
["переривчаста лінія означає, що її можна перетинати за безпечних умов","Isprekidana crta smije se prijeći kad je to sigurno.",1,"Інших заборон не має бути.","Ako nema drugih zabrana."],
["подвійна суцільна лінія дозволяє обгін, якщо дорога вільна","Dvostruka neisprekidana crta dopušta pretjecanje ako je cesta slobodna.",0,"Обгін із перетином лінії заборонений.","Pretjecanje uz prelazak crte zabranjeno je."],
["пішохідний перехід позначають білими смугами","Pješački prijelaz označava se bijelim prugama.",1,"«Зебра».","Tzv. zebra."],
["стоп-лінія вказує місце, де слід зупинитись","Crta zaustavljanja označava mjesto gdje treba stati.",1,"Перед світлофором чи знаком STOP.","Ispred semafora ili znaka STOP."],
["стрілки на смугах показують дозволені напрямки руху","Strelice na trakama pokazuju dopuštene smjerove vožnje.",1,"Дотримуйтесь смуги за напрямом.","Držite se trake prema smjeru."],
["краєва лінія дороги позначає межу проїзної частини","Rubna crta označava rub kolnika.",1,"Допомагає вночі й у тумані.","Pomaže noću i u magli."],
["жовті лінії на краю дороги позначають заборону зупинки чи стоянки","Žute crte uz rub ceste označavaju zabranu zaustavljanja ili parkiranja.",1,"Жовта розмітка — обмеження стоянки.","Žute oznake su ograničenje parkiranja."],
]);
T('Ризик і поведінка',[
["водій, що відчуває сонливість, має зупинитись і відпочити","Vozač koji je pospan treba stati i odmoriti se.",1,"Сон за кермом дуже небезпечний.","Mikrospavanje je vrlo opasno."],
["ввімкнена гучна музика допомагає не заснути й не знижує безпеку","Glasna glazba pomaže ostati budan i ne smanjuje sigurnost.",0,"Вона заважає чути сигнали.","Ometa čuti signale."],
["агресивний водій створює небезпеку не лише для себе, а й для інших","Agresivan vozač ugrožava ne samo sebe nego i druge.",1,"Агресія підвищує ризик ДТП.","Agresivnost povećava rizik od nesreće."],
["ліки, що викликають сонливість, не поєднуються з керуванням","Lijekovi koji uzrokuju pospanost ne spajaju se s vožnjom.",1,"Читайте інструкцію до ліків.","Čitajte uputu o lijeku."],
["під час руху можна писати повідомлення, якщо дорога прямо","Tijekom vožnje smije se pisati poruke ako je cesta ravna.",0,"Телефон відволікає.","Telefon odvlači pozornost."],
["перед поїздкою слід спланувати маршрут і перерви","Prije puta treba isplanirati rutu i stanke.",1,"Планування знижує стрес.","Planiranje smanjuje stres."],
["у разі конфлікту з іншим водієм слід зберігати спокій і не відповідати агресією","U sukobu s drugim vozačem treba ostati miran i ne odgovarati agresijom.",1,"Спокій — безпека.","Mirnoća je sigurnost."],
]);
T('Довкілля і економне водіння',[
["плавне прискорення й гальмування зменшують витрату пального","Mirno ubrzavanje i kočenje smanjuju potrošnju goriva.",1,"Економне водіння — це й безпека.","Ekonomična vožnja je i sigurnija."],
["кондиціонер ніколи не впливає на витрату пального","Klima uređaj nikad ne utječe na potrošnju goriva.",0,"Він збільшує витрату.","Povećava potrošnju."],
["прогрівати двигун на місці довго — економно й корисно","Dugo zagrijavanje motora u mjestu je ekonomično i korisno.",0,"Краще їхати плавно.","Bolje je voziti mirno."],
["відпрацьовані мастила й акумулятори слід здавати у спеціальні пункти","Otpadna ulja i akumulatori predaju se na posebna mjesta.",1,"Їх не викидають у природу.","Ne bacaju se u prirodu."],
["їзда на високих передачах за низьких обертів зазвичай економніша","Vožnja u višim stupnjevima prijenosa pri nižem broju okretaja obično je ekonomičnija.",1,"Але без перевантаження двигуна.","Bez preopterećenja motora."],
["відкриті вікна на великій швидкості збільшують опір повітря й витрату","Otvoreni prozori pri velikoj brzini povećavaju otpor zraka i potrošnju.",1,"Аеродинаміка погіршується.","Aerodinamika se pogoršava."],
["усі непотрібні речі слід залишити вдома, щоб зменшити масу авто","Nepotrebne stvari treba izvaditi iz vozila radi manje mase.",1,"Менша маса — менша витрата.","Manja masa, manja potrošnja."],
["шум авто не залежить від технічного стану й стилю їзди","Buka vozila ne ovisi o stanju vozila ni stilu vožnje.",0,"Зношені деталі й різка їзда збільшують шум.","Istrošeni dijelovi i nagla vožnja povećavaju buku."],
]);
})();
