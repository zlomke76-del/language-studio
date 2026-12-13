const line = (ar,reading,en,ru,tk) => ({ar,reading,meaning:{en,ru,tk}});
const choice = (line,next,cost,minutes,result,effect={}) => ({line,next,cost,minutes,result,effect});
const scene = (title,place,art,body,prompt,choices) => ({title,place,art,body,prompt,choices});
const airport = ['airport','Illustration of the Riyadh airport arrivals curb'];
const taxi = ['taxi','Illustration of Riyadh through the windshield of a taxi'];
const dining = ['dining','Illustrated Saudi dishes including a shared lamb and rice platter, jareesh, and matazeez'];
const market = ['market','Illustration inspired by Souq Al Zal in old Riyadh'];
const diriyah = ['diriyah','Illustration inspired by the mudbrick buildings of At-Turaif in Diriyah'];
const museum = ['museum','Imagined Saudi history gallery with artifacts displayed in glass cases'];
const tea = ['tea-shop','Illustrated Riyadh tea counter with two glasses of karak'];
const cafe = ['cafe','Illustration of an evening café in Riyadh'];
const helicopter = ['helicopter','Imagined aerial view of the Riyadh skyline from a helicopter'];
const escarpment = ['escarpment','Illustration of the Tuwaiq escarpment and a vehicle parked well back from the cliffs'];
const falcon = ['falcon','Illustration of a falcon perched on its handler’s glove'];
const desert = ['desert','Illustration of a camel and suitcase in the desert outside Riyadh'];
const suite = ['suite','Fictional illustration of a luxury suite overlooking Riyadh'];
const home = ['home','Illustration of a Riyadh guest room'];

export const weekend = {
  arrivals:scene('Which ride are you taking?','King Khalid International Airport',airport,
    'You have your suitcase, a hotel district in mind, and a phone at 24%. The attendant asks how you want to get into the city.',
    line('تِبْغِين تَاكْسِي وَلَّا الْمِتْرُو؟','tibghīn tāksī walla al-mitrū?','Do you want a taxi or the metro?','Вы хотите такси или метро?','Taksi isleýärsiňizmi ýa metro?'),
    [
      choice(line('أَبْغَى تَاكْسِي','abghā tāksī','I’d like a taxi.','Мне такси.','Taksi isleýärin.'),'taxi',110,35,'You take a taxi and have time to spare.',{battery:-3}),
      choice(line('وَيْن الْمِتْرُو؟','wayn al-mitrū?','Where’s the metro?','Где метро?','Metro nirede?'),'connection',12,45,'You take the Yellow Line toward KAFD before making an onward connection.',{battery:-7})
    ]),
  taxi:scene('Two entrances, one hotel','On the way into Riyadh',taxi,
    'The driver reaches a busy block and asks which entrance you want. You can go straight to reception or detour for a welcome coffee.',
    line('الْمَدْخَل الرَّئِيسِي؟','al-madkhal ar-raʾīsī?','The main entrance?','Главный вход?','Esasy girelgemi?'),
    [
      choice(line('إِي، الْمَدْخَل الرَّئِيسِي','ī, al-madkhal ar-raʾīsī','Yes, the main entrance.','Да, главный вход.','Hawa, esasy girelge.'),'stay',0,5,'The driver drops you at reception.'),
      choice(line('وَقِّف عِنْد الْمَقْهَى لَوْ سَمَحْت','waggif ʿind al-maqhā law samaḥt','Stop at the café, please.','Остановитесь у кафе, пожалуйста.','Kafeniň ýanynda duruň, haýyş.'),'stay',22,25,'You stop for coffee and use the café outlet.',{battery:30})
    ]),
  connection:scene('The last stretch','Central Riyadh',taxi,
    'You’ve transferred onward from the airport line. From here, take a city bus or walk the short final stretch toward the guesthouse district.',
    line('تِبْغِين الْبَاص وَلَّا تِمْشِين؟','tibghīn al-bāṣ walla timshīn?','Bus or on foot?','На автобусе или пешком?','Awtobus bilenmi ýa pyýadamy?'),
    [
      choice(line('بِالْبَاص، لَوْ سَمَحْت','bil-bāṣ, law samaḥt','By bus, please.','На автобусе, пожалуйста.','Awtobus bilen, haýyş.'),'stay',8,20,'A rider tells you about a baker who works after dark in Al Dirah.',{contact:'baker',battery:-4}),
      choice(line('بَمْشِي','bamshī','I’ll walk.','Я пойду пешком.','Pyýada giderin.'),'stay',0,35,'You save the fare and spot a courtyard on the way. Your phone is almost flat.',{battery:-13})
    ]),
  stay:scene('Find somewhere to sleep','A fictional lodging desk',home,
    'Choose where you’ll sleep. A hostel charges for the bed, a host may have a spare couch, and the card opens Riyadh’s specialty suites.',
    line('وَيْن تِبْغِين تِسْكُنِين؟','wayn tibghīn tiskunīn?','Where would you like to stay?','Где вы хотите остановиться?','Nirede galmak isleýärsiňiz?'),
    [
      choice(line('أَبْغَى غُرْفَة بَسِيطَة','abghā ghurfa basīṭa','I’d like a basic room.','Мне простой номер.','Ýönekeý otag isleýärin.'),'dinner',125,20,'The guesthouse host circles the old market on a paper map.',{battery:12}),
      choice(line('أَبْغَى غُرْفَة مَع فُطُور','abghā ghurfa maʿ fuṭūr','I’d like a room with breakfast.','Мне номер с завтраком.','Ertirlikli otag isleýärin.'),'dinner',205,15,'Breakfast is included, and there’s a charger at reception.',{battery:50}),
      choice(line('أَبْغَى جَنَاح','abghā janāḥ','I’d like a suite.','Мне люкс.','Lýuks otag isleýärin.'),'dinner',720,10,'The concierge recommends a fictional desert outing and charges your phone.',{contact:'guide',battery:76,legacy:true}),
      choice(line('فِيه سَرِير فِي النُّزُل؟','fīh sarīr fī an-nuzul?','Is there a bed at the hostel?','Есть место в хостеле?','Hostelde boş ýer barmy?'),'hostel',85,25,'You pay for a hostel bed. The clerk hands you a key and points to the storage lockers.',{side:'heads',label:'Hostel bed',description:'Shared room. Choose storage or charge your phone after check-in.'}),
      choice(line('مُمْكِن أَنَام عَلَى الْكَنَبَة؟','mumkin anām ʿala al-kanaba?','Could I sleep on the couch?','Можно переночевать на диване?','Diwanda ýatyp bilerinmi?'),'host',0,15,'Your friend may have space. You still need to confirm before you head over.',{side:'heads',label:'Ask a friend about a couch',description:'The stay is free if it works out. Battery and arrival time can affect the plan.'}),
      choice(line('أَبْغَى جَنَاح الْمَمْلَكَة','abghā janāḥ al-mamlaka','I’d like the Kingdom Suite.','Мне нужен люкс Kingdom.','Kingdom lýuks otagyny isleýärin.'),'suite',18500,10,'Upstairs, the skyline fills the windows. In this story, the concierge has a desert guide’s number.',{side:'tails',label:'Four Seasons · Kingdom Suite',description:'Two-storey specialty suite with sweeping city views.',source:'https://www.fourseasons.com/riyadh/accommodations/specialty-suites/kingdom-suite/',contact:'guide',battery:76}),
      choice(line('أَبْغَى الْجَنَاح الْمَلَكِي','abghā al-janāḥ al-malakī','I’d like the Royal Suite.','Мне нужен королевский люкс.','Royal lýuks otagyny isleýärin.'),'suite',12800,12,'The suite attendant gives you a tour. The front desk can arrange a fictional desert outing.',{side:'tails',label:'The Ritz-Carlton · Royal Suite',description:'Palace-style setting and formal interiors.',source:'https://www.ritzcarlton.com/en/hotels/ruhrz-the-ritz-carlton-riyadh/rooms/',contact:'guide',battery:70}),
      choice(line('أَبْغَى الْجَنَاح الْمَلَكِي بِالْفَيْصَلِيَّة','abghā al-janāḥ al-malakī bil-fayṣaliyya','I’d like the Royal Suite at Al Faisaliah.','Мне нужен королевский люкс в Al Faisaliah.','Al Faisaliah-daky Royal lýuks otagyny isleýärin.'),'suite',9600,12,'You step out onto the balcony. Your fictional host suggests a table in the dining room or a walk through Al Dirah.',{side:'tails',label:'Mandarin Oriental Al Faisaliah · Royal Suite',description:'Multiple balconies, a private dining room, and a massage room.',source:'https://www.mandarinoriental.com/en/riyadh/olaya/stay/royal-suite',battery:76})
    ]),
  host:scene('The couch text','A friend’s apartment · fictional',home,
    'Your friend Noor can check whether the couch is free. Her guest has the spare key. If your phone is low, ask to charge it at the desk or take the hostel bed while it’s still available.',
    line('مَعَك شَحْن تِكَلِّمِين نُور؟','maʿak shaḥn tikallimīn Nūr?','Do you have enough charge to call Noor?','Хватит заряда, чтобы позвонить Нур?','Nura jaň etmek üçin telefonyňyzyň zarýady ýeterlikmi?'),
    [
      choice(line('إِي، بَكَلِّمْهَا الْحِين','ī, bakallimhā al-ḥīn','Yes, I’ll call her now.','Да, звоню ей сейчас.','Hawa, häzir oňa jaň ederin.'),'couch',0,12,'Noor confirms the couch. She texts a door code and asks you to knock quietly.',{minimumBattery:18,before:108,battery:-8}),
      choice(line('مُمْكِن أَشْحَن جَوَّالِي؟','mumkin ashḥan jawwālī?','Can I charge my phone?','Можно зарядить телефон?','Telefonymy zarýadlap bilerinmi?'),'host-late',0,25,'The desk lets you charge your phone. Noor’s guest has already turned in.',{battery:42}),
      choice(line('أَبْغَى سَرِير فِي النُّزُل','abghā sarīr fī an-nuzul','I’d like a hostel bed.','Мне место в хостеле.','Hostelde ýer isleýärin.'),'hostel',85,20,'You book the hostel instead. The bed is charged once.',{label:'Hostel bed'})
    ]),
  'host-late':scene('The key is inside','Outside Noor’s building · fictional',home,
    'Noor is on her way back. A café is still open while you wait, or you can take the hostel bed now.',
    line('تِقْدَرِين تِنْتَظِرِين شْوَيّ؟','tigdarīn tintathirīn shwayy?','Can you wait a little?','Можете немного подождать?','Biraz garaşyp bilersiňizmi?'),
    [
      choice(line('إِي، بِنْتَظِر فِي الْمَقْهَى','ī, bintathir fī al-maqhā','Yes, I’ll wait at the café.','Да, подожду в кафе.','Hawa, kafede garaşaryn.'),'couch',18,25,'You wait over tea. Noor arrives with the spare key.',{label:'Tea while waiting'}),
      choice(line('بَارُوح لِلنُّزُل','bārūḥ lin-nuzul','I’ll go to the hostel.','Я пойду в хостел.','Hostele giderin.'),'hostel',85,20,'You pay for a hostel bed and let Noor know she can head straight home.',{label:'Hostel bed'})
    ]),
  couch:scene('A couch and a welcome','Noor’s living room · fictional',home,
    'Noor has put out a blanket. You can arrive with dates from the corner shop or spend a little time helping her set up breakfast. The fictional host knows someone from the old market.',
    line('تِحِبِّين شَاي؟','tiḥibbīn shāy?','Would you like tea?','Хотите чаю?','Çaý isleýärsiňizmi?'),
    [
      choice(line('إِي، وَجِبْت لَك تَمْر','ī, w-jibt lak tamr','Yes, and I brought you dates.','Да, и я принесла финики.','Hawa, size hurma getirdim.'),'dinner',16,15,'The dates cost 16 SAR. Noor sends you to a baker who just put a fresh batch in.',{label:'Dates for Noor',contact:'baker'}),
      choice(line('إِي، خَلِّينِي أَسَاعْدِك','ī, khallīnī asāʿdik','Yes, let me help you.','Да, дай я помогу.','Hawa, size kömek edeýin.'),'dinner',0,30,'You help set the table while your phone charges. Noor writes down a route through Al Dirah.',{battery:48})
    ]),
  hostel:scene('A bunk, a locker, and a clue','Fictional Riyadh hostel',home,
    'The bed is already paid for. A locker costs extra. A traveler in the common room knows where to find late-night bread, if you have time to ask.',
    line('تِبْغِين خِزَانَة لِلشَّنْطَة؟','tibghīn khizāna lish-shanṭa?','Do you want a locker for the bag?','Нужен шкафчик для сумки?','Sumka üçin gulply şkaf gerekmi?'),
    [
      choice(line('إِي، أَبْغَى خِزَانَة','ī, abghā khizāna','Yes, I’d like a locker.','Да, мне нужен шкафчик.','Hawa, gulply şkaf isleýärin.'),'dinner',15,8,'Your suitcase is locked away. The locker is a separate charge.',{label:'Hostel locker'}),
      choice(line('لَا، بَجْلِس هِنَا شْوَيّ','lā, bajlis hinā shwayy','No, I’ll sit here for a bit.','Нет, я немного посижу здесь.','Ýok, biraz şu ýerde oturaýyn.'),'dinner',0,25,'You charge your phone and meet a traveler who knows the baker.',{contact:'baker',battery:35})
    ]),
  suite:scene('The suite is yours','Imagined Riyadh luxury suite',suite,
    'The room charge is on the card. Head out now, or order coffee upstairs and watch the lights come on over Riyadh.',
    line('تِبْغِين قَهْوَة فِي الْجَنَاح؟','tibghīn gahwa fī al-janāḥ?','Would you like coffee in the suite?','Хотите кофе в люкс?','Lýuks otaga kofe isleýärsiňizmi?'),
    [
      choice(line('إِي، لَوْ سَمَحْت','ī, law samaḥt','Yes, please.','Да, пожалуйста.','Hawa, haýyş.'),'dinner',145,25,'Room service brings coffee. The card tabs it separately from the suite.',{label:'Suite room service'}),
      choice(line('لَا، بِنْزِل الْحِين','lā, binzil al-ḥīn','No, I’ll go down now.','Нет, я сейчас спущусь.','Ýok, häzir aşak düşerin.'),'dinner',0,5,'You skip the coffee and have more time for the city.')
    ]),
  dinner:scene('What’s for dinner?','Dining choices around Riyadh',dining,
    'Pick a Saudi dish from a real Riyadh menu or follow the baker’s tip if you heard it. The group feast is a whole-table order: in this story, friends join you and your card covers it.',
    line('وِش تِبْغِين تَاكْلِين؟','wish tibghīn tāklīn?','What would you like to eat?','Что вы хотите поесть?','Näme iýmek isleýärsiňiz?'),
    [
      choice(line('أَبْغَى خُبْز حَارّ','abghā khubz ḥārr','I’d like warm bread.','Мне горячего хлеба.','Gyzgyn çörek isleýärin.'),'morning',22,30,'The baker pulls a fresh loaf from the oven and tells you about the old district.',{requires:'baker'}),
      choice(line('أَبْغَى أَكْل خَفِيف','abghā akl khafīf','I’d like a light meal.','Мне что-нибудь лёгкое.','Ýeňil nahar isleýärin.'),'morning',24,30,'You eat by the old market and make plans for tomorrow.',{legacy:true}),
      choice(line('عِنْدَكُم طَاوِلَة؟','ʿindakum ṭāwila?','Do you have a table?','У вас есть столик?','Stoluňyz barmy?'),'morning',145,75,'A seat opens up at a fictional café. Dinner runs long, and you recharge while you wait.',{battery:35,legacy:true}),
      choice(line('بَاكُل فِي السَّكَن','bākul fī as-sakan','I’ll eat at my lodging.','Я поем у себя.','Galýan ýerimde iýerin.'),'morning',0,20,'You eat the food you packed and turn in early.'),
      choice(line('أَبْغَى جَرِيش، لَوْ سَمَحْت','abghā jarīsh, law samaḥt','I’d like jareesh, please.','Мне джариш, пожалуйста.','Maňa jariş beriň, haýyş.'),'morning',35,40,'The jareesh arrives with onion and lime. You ask about the recipe before heading out.',{
        label:'Najd Village · Jareesh',description:'Crushed wheat cooked in milk, with onion and lime.',source:'https://najdvillage.com/menu/jareesh/?lang=en',priceKind:'published menu price'}),
      choice(line('أَبْغَى مَطَازِيز، لَوْ سَمَحْت','abghā maṭāzīz, law samaḥt','I’d like matazeez, please.','Мне матазиз, пожалуйста.','Maňa mataziz beriň, haýyş.'),'morning',37,45,'The server brings matazeez and shows you how the dough is shaped.',{
        label:'Najd Village · Matazeez',description:'Wheat dough rounds and lamb in tomato sauce with vegetables.',source:'https://najdvillage.com/menu/matazeez/?lang=en',priceKind:'published menu price'}),
      choice(line('أَبْغَى مَنْدِي دَجَاج','abghā mandī dajāj','I’d like chicken mandi.','Мне манди с курицей.','Maňa towukly mandi beriň.'),'morning',24,30,'You collect your chicken mandi and keep enough money for a day trip.',{
        label:'Al Romansiah · Chicken mandi',description:'Chicken and rice. The price is from a listed Riyadh branch and can vary by branch.',source:'https://drivethruindex.com/restaurants/sa/01/unknown/al-romansiah-20?lang=en',priceKind:'published branch listing'}),
      choice(line('أَبْغَى سْتِيك حَاشِي','abghā stīk ḥāshī','I’d like the camel tenderloin.','Мне стейк из верблюжьей вырезки.','Maňa düýe etinden steýk beriň.'),'morning',265,70,'The chef serves the camel tenderloin. If you meet a camel tomorrow, you decide to keep dinner to yourself.',{
        label:'Suhail · Hashi steak',description:'Camel tenderloin with saffron potatoes and desert truffle sauce.',source:'https://suhailrestaurant.com/main-menu',priceKind:'published menu price',side:'tails'}),
      choice(line('أَبْغَى الْمُفَطَّح لِلطَّاوِلَة','abghā al-mufaṭṭaḥ liṭ-ṭāwila','I’d like the mufattah for the table.','Мне муфаттах на весь стол.','Tutuş saçak üçin mufattah isleýärin.'),'morning',1700,105,'Your friends arrive just in time to see the platter. Dinner runs long, and your card covers the entire table.',{
        label:'Najd Village · Mufattah feast',description:'A large sharing order with lamb, rice, traditional sides, and drinks. The charge covers the table.',source:'https://najdvillage.com/menu-type/lamb/',priceKind:'published whole-order price',side:'tails'})
    ]),
  morning:scene('Your second day in Riyadh','Choose a day trip',diriyah,
    'Will you explore the old district, visit At-Turaif in Diriyah, or take a desert side trip? The rides and entry costs here are game values.',
    line('وَيْن تِبْغِين تِرُوحِين الْيَوْم؟','wayn tibghīn tirūḥīn al-yawm?','Where would you like to go today?','Куда вы хотите поехать сегодня?','Şu gün nirä gitmek isleýärsiňiz?'),
    [
      choice(line('أَبْغَى أَتْمَشَّى فِي الدِّيرَة','abghā atmashshā fī ad-dīra','I’d like to walk around Al Dirah.','Хочу прогуляться по Аль-Дире.','Al-Dirada gezelenç etmek isleýärin.'),'end-market',0,80,'You spend the morning walking past Al Masmak and exploring the market.'),
      choice(line('أَبْغَى أَزُور حَيّ الطُّرَيْف','abghā azūr ḥayy aṭ-ṭurayf','I’d like to visit At-Turaif.','Хочу посетить Ат-Турайф.','At-Turaýfa baryp görmek isleýärin.'),'end-diriyah',80,150,'You use the map on your phone to get to At-Turaif.',{minimumBattery:20}),
      choice(line('مُمْكِن تَدُلُّنِي عَلَى الطُّرَيْف؟','mumkin tidullinī ʿala aṭ-ṭurayf?','Can you tell me how to get to At-Turaif?','Как добраться до Ат-Турайфа?','At-Turaýfa nädip barmalydygyny aýdyp bilersiňizmi?'),'end-diriyah',80,170,'You ask for directions and reach At-Turaif using a hand-drawn route.'),
      choice(line('أَبْغَى أَرْكَب جَمَل','abghā arkab jamal','I’d like to ride a camel.','Хочу покататься на верблюде.','Däýä münmek isleýärin.'),'end-desert',350,240,'The guide introduces you to a camel outside the city. The camel takes one look at your bag and refuses to carry it.',{requires:'guide',before:135}),
      choice(line('عِنْدَكُمْ رِحْلَات خَاصَّة؟','ʿindakum riḥlāt khāṣṣa?','Do you offer private excursions?','У вас есть частные экскурсии?','Hususy gezelençleriňiz barmy?'),'charters',0,5,'The concierge brings out three rather ambitious itineraries.',{side:'tails',label:'Private excursions'})
    ]),
  charters:scene('The concierge opens the big folder','Private excursions · unlimited-card route',suite,
    'The card can pay for any of these. It can’t change the weather, make a falcon cooperate, or put the sun back in the sky.',
    line('تِبْغِين رِحْلَة فِي الْجَوّ وَلَّا فِي الْبَرّ؟','tibghīn riḥla fi al-jaww walla fi al-barr?','Would you like a trip in the air or out in the desert?','Хотите полёт или поездку в пустыню?','Howada gezelençmi ýa-da çölde gezelençmi isleýärsiňiz?'),
    [
      choice(line('أَبْغَى جَوْلَة بِالْهِلِيكُوبْتَر','abghā jawla bil-hilīkūbter','I’d like a helicopter tour.','Хочу экскурсию на вертолёте.','Dikuçar bilen gezelenç etmek isleýärin.'),'heli-desk',0,15,'The flight desk gives you a game quote. Nothing has been charged.',{label:'Riyadh skyline by helicopter · 3,800 SAR to fly',description:'Fictional skyline charter. Booking depends on the game’s departure window.',source:'https://www.helicopter.com.sa/about/news/helicopter-company-partners-webookcom-make-saudi-arabias-helicopter-sightseeing-tours',sourceLabel:'Read about Saudi helicopter sightseeing'}),
      choice(line('أَبْغَى أَشُوف حَافَة الْعَالَم','abghā ashūf ḥāfat al-ʿālam','I’d like to see the Edge of the World.','Хочу увидеть Край света.','Dünýäniň gyrasyny göresim gelýär.'),'edge',1650,120,'Your fictional private guide drives you to the Tuwaiq escarpment. She has tea and a very strong opinion about the best view.',{label:'Private 4×4 · Edge of the World',description:'A guided story trip to Jebel Fihrayn.',visit:'Edge of the World',source:'https://www.riyadh.travel/attractions/edge-of-the-world',priceKind:'fictional game rate',sourceLabel:'About the real landmark'}),
      choice(line('أَبْغَى أَشُوف الصُّقُور','abghā ashūf aṣ-ṣugūr','I’d like to see the falcons.','Хочу увидеть соколов.','Laçynlary göresim gelýär.'),'falcons',2400,85,'The fictional host introduces a falcon who is much more interested in the handler than in your camera.',{label:'Private falconry visit',description:'A fictional hosted visit inspired by Saudi falconry around Malham.',visit:'Falconry visit',source:'https://sfc.org.sa/sa/en/events/index',priceKind:'fictional game rate',sourceLabel:'See Saudi Falcons Club events'})
    ]),
  'heli-desk':scene('The flight desk','Fictional Riyadh skyline charter',suite,
    'The concierge’s quote is 3,800 SAR in the game. If the departure window has passed, the desk won’t take payment. You can switch excursions or go for tea instead.',
    line('تِبْغِين تِأَكِّدِين الْحَجْز؟','tibghīn tiʾakkidīn al-ḥajz?','Would you like to confirm the booking?','Хотите подтвердить бронь?','Brony tassyklamak isleýärsiňizmi?'),
    [
      choice(line('إِي، أَكِّد الْحَجْز','ī, akkid al-ḥajz','Yes, confirm the booking.','Да, подтвердите бронь.','Hawa, brony tassyklaň.'),'heli-flight',3800,45,'The card is charged 3,800 SAR. Soon you can see the city’s avenues stretching out beneath you.',{label:'Riyadh helicopter charter',before:150,visit:'Helicopter skyline flight'}),
      choice(line('بَغَيِّر الرِّحْلَة','baghayyir ar-riḥla','I’ll change the excursion.','Я выберу другую экскурсию.','Başga gezelenç saýlaryn.'),'heli-alternative',0,10,'No flight charge. The concierge gives you two alternatives.'),
      choice(line('خَلِّنَا نِرُوح نِشْرَب شَاي','khallinā nirūḥ nishrab shāy','Let’s go have tea.','Давайте пойдём пить чай.','Geliň, çaý içmäge gideliň.'),'tea',0,10,'No flight charge. You settle for a view from the tea shop window.')
    ]),
  'heli-alternative':scene('A change of plans','Concierge · Riyadh',suite,
    'The helicopter stays on the ground. Pick a different story excursion, or spend the afternoon in the city.',
    line('وِش تِبْغِين بَدَالَهَا؟','wish tibghīn badālha?','What would you like instead?','Что бы вы хотели вместо этого?','Munuň ýerine näme isleýärsiňiz?'),
    [
      choice(line('حَافَة الْعَالَم، لَوْ سَمَحْت','ḥāfat al-ʿālam, law samaḥt','The Edge of the World, please.','Край света, пожалуйста.','Dünýäniň gyrasyna, haýyş.'),'edge',1650,120,'You book the private 4×4 instead. The flight remains uncharged.',{label:'Private 4×4 · Edge of the World',visit:'Edge of the World'}),
      choice(line('أَبْغَى أَشُوف الصُّقُور','abghā ashūf aṣ-ṣugūr','I’d like to see the falcons.','Хочу увидеть соколов.','Laçynlary göresim gelýär.'),'falcons',2400,85,'The guide takes you to meet the falcon handler instead.',{label:'Private falconry visit',visit:'Falconry visit'}),
      choice(line('بَجْلِس فِي الْمَدِينَة','bajlis fi al-madīna','I’ll stay in the city.','Я останусь в городе.','Şäherde galaryn.'),'evening',0,5,'You keep the afternoon open.')
    ]),
  'heli-flight':scene('Riyadh below you','Imagined scenic flight',helicopter,
    'Through the window you see a tower with an opening near its top. You can ask what it is or watch the city pass quietly.',
    line('تِشُوفِين الْبُرْج؟','tishūfīn al-burj?','Can you see the tower?','Видите башню?','Minarany görýärsiňizmi?'),
    [
      choice(line('إِي، وِش اسْمَه؟','ī, wish ismah?','Yes, what’s it called?','Да, как она называется?','Hawa, ady näme?'),'evening',0,10,'Your guide says “Burj al-Mamlaka” and points out King Fahd Road below.'),
      choice(line('إِي، الْمَنْظَر جَمِيل','ī, al-manẓar jamīl','Yes, the view is beautiful.','Да, вид прекрасный.','Hawa, görnüş örän owadan.'),'evening',0,10,'You take in the skyline. Back on the ground, the concierge asks what you’ll do next.')
    ]),
  edge:scene('Tea at the Edge of the World','Jebel Fihrayn · Tuwaiq escarpment',escarpment,
    'Your guide stops well back from the cliff. You can ask for the place’s name or sit down for tea as the shadows lengthen.',
    line('نِشْرَب شَاي هِنَا؟','nishrab shāy hinā?','Shall we have tea here?','Выпьем чаю здесь?','Çaýy şu ýerde içelimi?'),
    [
      choice(line('إِي، مَع نَعْنَاع لَوْ سَمَحْتِي','ī, maʿ naʿnāʿ law samaḥti','Yes, with mint, please.','Да, с мятой, пожалуйста.','Hawa, narpyzly bolsun, haýyş.'),'evening',0,25,'The guide pours the mint tea. You sit on a rug and watch the sun drop behind the plateau.'),
      choice(line('وِش اسْم الْمَكَان؟','wish ism al-makān?','What’s this place called?','Как называется это место?','Bu ýeriň ady näme?'),'evening',0,10,'“Jabal Fihrayn,” she tells you. You practice the name while she folds the picnic rug.')
    ]),
  falcons:scene('The falcon chooses his own schedule','Fictional falconry visit · inspired by Malham',falcon,
    'The handler invites you to watch from the shade. The falcon isn’t looking at the camera and the handler isn’t in any hurry to make him.',
    line('تِبْغِين تِسْأَلِين عَنِ الصَّقْر؟','tibghīn tisʾalīn ʿan aṣ-ṣagr?','Would you like to ask about the falcon?','Хотите спросить о соколе?','Laçyn barada soramak isleýärsiňizmi?'),
    [
      choice(line('وِش اسْم الصَّقْر؟','wish ism aṣ-ṣagr?','What’s the falcon’s name?','Как зовут сокола?','Laçynyň ady näme?'),'evening',0,20,'The handler says his name is Saqr. Saqr finally looks over, seconds after you put the camera away.'),
      choice(line('مُمْكِن أَصَوِّر مِنْ هِنَا؟','mumkin aṣawwir min hinā?','May I take a photo from here?','Можно сфотографировать отсюда?','Şu ýerden surat alyp bilerinmi?'),'evening',0,20,'The handler says yes. Your photo captures the falcon looking magnificently in the opposite direction.')
    ]),
  'end-market':scene('A morning in old Riyadh','Al Dirah · Al Masmak and Souq Al Zal',market,
    'A shopkeeper sees you looking at the old fort. She can point you toward Al Masmak or show you around the market.',
    line('تِبْغِين الْمَصْمَك وَلَّا السُّوق؟','tibghīn al-maṣmak walla as-sūg?','Would you like the fort or the market?','Хотите пойти в крепость или на рынок?','Galanymy ýa-da bazary isleýärsiňiz?'),
    [
      choice(line('وَيْن الْمَصْمَك؟','wayn al-maṣmak?','Where is Al Masmak?','Где крепость Аль-Масмак?','Al-Masmak nirede?'),'masmak',0,10,'She points down the lane and tells you where to turn.',{label:'Walk to Al Masmak',visit:'Al Masmak'}),
      choice(line('أَبْغَى أَشُوف السُّوق','abghā ashūf as-sūg','I’d like to see the market.','Хочу посмотреть рынок.','Bazary göresim gelýär.'),'souq',0,15,'The shopkeeper introduces you to a vendor who sells incense and small gifts.',{label:'Explore Souq Al Zal',visit:'Souq Al Zal'})
    ]),
  masmak:scene('The photograph you almost missed','Al Masmak · old Riyadh',market,
    'You’ve reached the fortress. A companion offers to take your picture, but the frame cuts off the door you came to see.',
    line('تِبْغِين صُورَة هِنَا؟','tibghīn ṣūra hinā?','Would you like a photo here?','Хотите фото здесь?','Şu ýerde surat düşüresiňiz gelýärmi?'),
    [
      choice(line('إِي، خَلّ الْبَاب فِي الصُّورَة','ī, khall al-bāb fiṣ-ṣūra','Yes, keep the door in the photo.','Да, пусть дверь будет в кадре.','Hawa, gapy hem surata düşsün.'),'evening',0,10,'You get the door in the frame. A passerby has managed to photobomb both takes.'),
      choice(line('لَا، شُكْرًا. نِرُوح نِشْرَب شَاي؟','lā, shukran. nirūḥ nishrab shāy?','No, thanks. Shall we go have tea?','Нет, спасибо. Пойдём пить чай?','Ýok, sag boluň. Çaý içmäge gideliňmi?'),'tea',0,20,'You put the phone away and head for tea.')
    ]),
  souq:scene('A gift, or one more outing?','Souq Al Zal · fictional market stall',market,
    'The vendor shows you a tiny brass coffee pot. You can ask the price and buy it, or thank her and keep your budget for later.',
    line('تِبْغِين تَاخْذِين الدَّلَّة الصَّغِيرَة؟','tibghīn tākhidhīn ad-dalla aṣ-ṣaghīra?','Would you like the little coffee pot?','Хотите маленький кофейник?','Kiçijik kofe küýzesini isleýärsiňizmi?'),
    [
      choice(line('بِكَم؟ إِي، آخُذْهَا','bikam? ī, ākhudhha','How much? Yes, I’ll take it.','Сколько? Да, возьму.','Näçe? Hawa, alýaryn.'),'evening',28,15,'You buy the tiny dallah. It’s the only souvenir that fits in the side pocket.',{label:'Miniature dallah',visit:'A souvenir from the souq'}),
      choice(line('بَفَكِّر فِيهَا، شُكْرًا','bafakkir fīha, shukran','I’ll think about it, thanks.','Я подумаю, спасибо.','Pikirlenip göreýin, sag boluň.'),'evening',0,5,'You keep your money and get a recommendation for where to stop next.')
    ]),
  'end-diriyah':scene('Inside At-Turaif','At-Turaif · Diriyah',diriyah,
    'A guide has time to point you toward one more stop. You can ask about the Arabian Horse Gallery or find a spot to look back at the mudbrick buildings.',
    line('وِش تِبْغِين تِشُوفِين؟','wish tibghīn tishūfīn?','What would you like to see?','Что вы хотите посмотреть?','Näme göresiňiz gelýär?'),
    [
      choice(line('وَيْن مَعْرَض الْخَيْل؟','wayn maʿraḍ al-khayl?','Where is the horse gallery?','Где галерея арабских лошадей?','Arap atlarynyň galereýasy nirede?'),'horse',0,20,'The guide takes you as far as the gallery entrance.',{label:'Arabian Horse Gallery',visit:'Arabian Horse Gallery',source:'https://www.diriyah.sa/en/experiences/the-arabian-horse-gallery'}),
      choice(line('أَبْغَى أَشُوف الْمَنْظَر','abghā ashūf al-manẓar','I’d like to see the view.','Хочу посмотреть на вид.','Görnüşi göresim gelýär.'),'evening',0,20,'The guide shows you where to stop and look back across the district.',{visit:'At-Turaif viewpoint'})
    ]),
  horse:scene('How do you say horse?','Arabian Horse Gallery · At-Turaif',diriyah,
    'You recognize the horse in the display and want to remember the Arabic word. The guide also offers to show you one more exhibit.',
    line('تِبْغِين تِشُوفِين شَيْ ثَانِي؟','tibghīn tishūfīn shay thānī?','Would you like to see something else?','Хотите посмотреть что-нибудь ещё?','Başga bir zat göresiňiz gelýärmi?'),
    [
      choice(line('كَيْف أَقُول هَذَا بِالْعَرَبِي؟','kayf agūl hādhā bil-ʿarabī?','How do I say this in Arabic?','Как это сказать по-арабски?','Muny arapça nädip aýtmaly?'),'evening',0,10,'The guide says “khayl” for horses as a group and “ḥiṣān” for one horse. You repeat both.'),
      choice(line('إِي، وَرِّينِي لَوْ سَمَحْت','ī, warrīnī law samaḥt','Yes, show me, please.','Да, покажите, пожалуйста.','Hawa, maňa görkeziň, haýyş.'),'evening',0,25,'The guide shows you another display. You leave with time for tea.')
    ]),
  'end-desert':scene('The camel had terms','Fictional excursion outside Riyadh',desert,
    'Your guide offers a picture before you head back. The camel has found your suitcase and is inspecting it with great suspicion.',
    line('تِبْغِين صُورَة مَع الْجَمَل؟','tibghīn ṣūra maʿ al-jamal?','Want a picture with the camel?','Хотите фото с верблюдом?','Däýe bilen surat düşesiniz gelýärmi?'),
    [
      choice(line('إِي، بَسّ الشَّنْطَة مَعِي','ī, bass ash-shanṭa maʿī','Yes, but the suitcase stays with me.','Да, но чемодан останется со мной.','Hawa, ýöne çemodan ýanymda galar.'),'evening',0,10,'You get the picture. The camel negotiates a better angle by refusing to move.',{visit:'Camel photo'}),
      choice(line('لَا، خَلِّنَا نِرْجِع','lā, khallinā nirjaʿ','No, let’s head back.','Нет, давайте вернёмся.','Ýok, yzyna gaýdalyň.'),'evening',0,5,'You head back to Riyadh. The camel and the suitcase part on surprisingly good terms.')
    ]),
  evening:scene('One last stop','Riyadh · late afternoon',cafe,
    'There is room for one more stop. Order tea, tour the National Museum, or call it a weekend and look back at what you said.',
    line('بَاقِي عِنْدَك وَقْت؟','bāgī ʿindak wagt?','Do you have any time left?','У вас ещё есть время?','Entek wagtyňyz barmy?'),
    [
      choice(line('نِشْرَب كَرَك؟','nishrab karak?','Shall we have karak?','Выпьем карак?','Karak çaý içelimi?'),'tea',0,20,'You find a place serving karak. The server asks whether you want it there or to go.'),
      choice(line('أَبْغَى أَزُور الْمَتْحَف الْوَطَنِي','abghā azūr al-matḥaf al-waṭanī','I’d like to visit the National Museum.','Хочу посетить Национальный музей.','Milli muzeýe baryp görmek isleýärin.'),'museum',0,30,'You reach the National Museum and ask where to start.',{label:'Saudi National Museum',source:'https://engage.moc.gov.sa/national_museum/book-your-tickets/',visit:'Saudi National Museum'}),
      choice(line('بَرْجِع الْحِين، مَع السَّلَامَة','barjaʿ al-ḥīn, maʿ as-salāma','I’ll head back now. Goodbye.','Я уже пойду. До свидания.','Indi yzyna gaýdaryn. Hoş gal!'),'farewell',0,10,'You head back with your suitcase, your receipts, and a few more Arabic phrases.')
    ]),
  museum:scene('Which way do we start?','Saudi National Museum · Riyadh',museum,
    'At the entrance, you decide whether to ask for directions to the first gallery or ask for a map and explore on your own.',
    line('تِبْغِين خَرِيطَة؟','tibghīn kharīṭa?','Would you like a map?','Хотите карту?','Karta isleýärsiňizmi?'),
    [
      choice(line('إِي، عَطِينِي خَرِيطَة لَوْ سَمَحْت','ī, ʿaṭīnī kharīṭa law samaḥt','Yes, please give me a map.','Да, дайте, пожалуйста, карту.','Hawa, maňa karta beriň, haýyş.'),'farewell',0,55,'You find your own way through the galleries and keep the map as a souvenir.'),
      choice(line('وَيْن أَوَّل قَاعَة؟','wayn awwal gāʿa?','Where’s the first gallery?','Где первый зал?','Birinji zal nirede?'),'farewell',0,45,'A staff member shows you where the visit begins. You make it through without checking your phone.')
    ]),
  tea:scene('One karak, please','Urban Grill · Riyadh',tea,
    'Karak is a spiced milk tea. You can order one and sit down or take it with you. The dialogue is fictional; the linked menu lists 5 SAR.',
    line('هِنَا وَلَّا سَفَرِي؟','hinā walla safarī?','For here or to go?','Здесь или с собой?','Şu ýerde içjekmi ýa-da alyp gitjekmi?'),
    [
      choice(line('كَرَك وَاحِد هِنَا، لَوْ سَمَحْت','karak wāḥid hinā, law samaḥt','One karak for here, please.','Один карак здесь, пожалуйста.','Bir karak, şu ýerde içerin, haýyş.'),'teatalk',5,25,'You pay 5 SAR and take a seat. The person at the next table asks how your visit is going.',{label:'Urban Grill · karak for here',source:'https://menu.urban-grill.com/beverages-karak-tea',priceKind:'published menu price',visit:'Karak for here'}),
      choice(line('كَرَك وَاحِد سَفَرِي، لَوْ سَمَحْت','karak wāḥid safarī, law samaḥt','One karak to go, please.','Один карак с собой, пожалуйста.','Bir karak, alyp giderin, haýyş.'),'farewell',5,10,'You pay 5 SAR and carry your karak out into the evening.',{label:'Urban Grill · karak to go',source:'https://menu.urban-grill.com/beverages-karak-tea',priceKind:'published menu price',visit:'Karak to go'}),
      choice(line('لَا، شُكْرًا','lā, shukran','No, thank you.','Нет, спасибо.','Ýok, sag boluň.'),'farewell',0,5,'You thank the server and save the money.')
    ]),
  teatalk:scene('A conversation over tea','Riyadh · fictional conversation',tea,
    'Your table neighbor waits for your answer. Tell her you’re visiting, or turn the question around and ask about her favorite spot.',
    line('أَوَّل مَرَّة فِي الرِّيَاض؟','awwal marra fī ar-riyāḍ?','First time in Riyadh?','Впервые в Эр-Рияде?','Riýada ilkinji gezek geldiňizmi?'),
    [
      choice(line('إِي، أَنَا زَايْرَة الرِّيَاض','ī, ana zāyra ar-riyāḍ','Yes, I’m visiting Riyadh.','Да, я приехала в Эр-Рияд в гости.','Hawa, Riýada myhman bolup geldim.'),'farewell',0,10,'She asks what you’ve seen. You have a real answer, and you finish your tea before it goes cold.'),
      choice(line('إِي، وِش مَكَانِك الْمُفَضَّل؟','ī, wish makānik al-mufaḍḍal?','Yes. What’s your favorite place?','Да. А какое ваше любимое место?','Hawa. Siziň iň halaýan ýeriňiz nire?'),'farewell',0,12,'She hands you a tip written on a napkin. It gives you a different idea for your next weekend.',{visit:'A local recommendation'})
    ]),
  farewell:scene('Until next time, Riyadh','End of the weekend',tea,'See where you went and replay the Arabic you used. Flip again or play the other side for a different weekend.',null,[])
};

export const HEADS_BUDGET = 375;

export function startWeekend(side) {
  return {side,node:'arrivals',cash:side==='heads'?HEADS_BUDGET:null,time:0,battery:24,contacts:[],result:'',path:[],receipts:[],visits:[],phrases:[]};
}

export function visibleChoice(state,option) {
  return !option.effect.legacy && (!option.effect.side || option.effect.side===state.side);
}

export function canChoose(state, option) {
  if (option.effect.side && option.effect.side!==state.side) return 'Available on the other side of the coin.';
  if (option.effect.requires && !state.contacts.includes(option.effect.requires)) return 'Ask someone who can tell you about this first.';
  if (option.effect.minimumBattery && state.battery < option.effect.minimumBattery) return 'Phone battery too low for this option.';
  if (option.effect.before && state.time > option.effect.before) return 'This story’s arrival window has closed.';
  if (state.cash !== null && option.cost > state.cash) return 'Over your remaining game budget.';
  return '';
}

export function weekendWallet(state, index = null) {
  const charged = state.receipts.reduce((sum, entry) => sum + entry.cost, 0);
  const choice = weekend[state.node]?.choices[index];
  const available = choice && visibleChoice(state, choice) && !canChoose(state, choice);
  const remaining = state.cash;
  return {
    charged,
    remaining,
    last: state.receipts.at(-1),
    preview: available ? {
      remaining: remaining === null ? null : remaining - choice.cost,
      charged: charged + choice.cost,
      time: state.time + choice.minutes
    } : null
  };
}

export function takeChoice(state,index) {
  const option = weekend[state.node]?.choices[index];
  if (!option || canChoose(state,option)) return state;
  const effect = option.effect;
  return {
    ...state,node:option.next,cash:state.cash===null?null:state.cash-option.cost,
    time:state.time+option.minutes,battery:Math.min(100,Math.max(0,state.battery+(effect.battery||0))),
    contacts:effect.contact?[...new Set([...state.contacts,effect.contact])]:state.contacts,
    visits:effect.visit?[...new Set([...state.visits,effect.visit])]:state.visits,
    phrases:[...state.phrases,option.line],
    result:option.result,path:[...state.path,index],
    receipts:option.cost ? [...state.receipts,{
      label:effect.label || weekend[state.node].title,
      cost:option.cost,
      balance:state.cash===null ? null : state.cash-option.cost
    }] : state.receipts
  };
}

export function restoreWeekend(saved) {
  if (!['heads','tails'].includes(saved?.side)) return null;
  let state = startWeekend(saved.side);
  for (const index of Array.isArray(saved.path) ? saved.path.slice(0,24) : []) {
    const next = takeChoice(state,index);
    if (next===state) break;
    state=next;
  }
  return state;
}

const postcards = {
  taxi:['city ride','Into Riyadh'],
  connection:['city ride','From the airport into the city'],
  hostel:['lodging','A bunk for the night'],
  couch:['lodging','Noor’s spare couch'],
  suite:['lodging','A room above the city'],
  'end-market':['old city','Into old Riyadh'],
  masmak:['old city','The lanes around Al Masmak'],
  souq:['old city','The stalls of Souq Al Zal'],
  'end-diriyah':['diriyah','A day in Diriyah'],
  horse:['diriyah','At-Turaif and the horse gallery'],
  'end-desert':['camel','The camel with terms'],
  'heli-flight':['flight','Riyadh from above'],
  edge:['desert','The Edge of the World'],
  falcons:['falcons','An audience with a falcon'],
  museum:['museum','Inside the National Museum'],
  teatalk:['tea','Karak and a conversation']
};

export function summarizeWeekend(trip) {
  const moments = new Map();
  const stamps = new Set();
  const note = (key,title,asset,caption) => moments.set(key,{title,art:asset[0],alt:asset[1],caption});
  const ratings = [
    ['roam','City navigator','Took the metro or made a stop on the taxi route.'],
    ['taste','Local table','Tried a Saudi dish, the baker’s bread, or karak.'],
    ['explore','Explorer','Explored old Riyadh, Diriyah, the desert, or the skyline.'],
    ['connect','Local connection','Found a local tip, helped a host, or sat down for conversation.'],
    ['extra','One more stop','Added tea or the museum after the main outing.']
  ];
  let state = startWeekend(trip.side);
  note('arrival','The coin flip',airport,trip.side==='heads'
    ? 'You landed with 375 SAR for the weekend.'
    : 'You landed with the unlimited card.');
  for (const index of trip.path) {
    const option = weekend[state.node]?.choices[index];
    const next = takeChoice(state,index);
    if (state===next) break;
    if (next.node==='connection' || (state.node==='taxi' && index===1)) stamps.add('roam');
    if ((state.node==='dinner' && index!==3) || (state.node==='tea' && option.cost>0)) stamps.add('taste');
    if (['end-market','end-diriyah','end-desert','heli-flight','edge','falcons'].includes(next.node)) stamps.add('explore');
    if ((next.contacts.length>state.contacts.length && next.contacts.includes('baker')) ||
        state.node==='couch' || (state.node==='hostel' && index===1) || state.node==='teatalk') stamps.add('connect');
    if (next.node==='tea' || next.node==='museum') stamps.add('extra');
    const postcard = postcards[next.node];
    if (postcard) note(postcard[0],postcard[1],weekend[next.node].art,next.result);
    if (state.node==='stay' && next.node==='dinner') note('lodging','A place for the night',home,next.result);
    if (state.node==='dinner' && index!==3) {
      note('dinner','At the table',dining,next.result);
    }
    if (state.node==='tea' && index===1) note('tea','Karak to go',tea,next.result);
    state = next;
  }
  const score=stamps.size;
  const titles=['Just landed','A taste of Riyadh','Finding your feet','Out exploring','Quite the weekend','Riyadh storyteller'];
  const highlights = [...moments.entries()].filter(([key])=>key!=='arrival').map(([,moment])=>moment.caption);
  const ending = state.node==='farewell' ? state.result : '';
  const story = [...new Set([...highlights,...(ending?[ending]:[])])].slice(-3).join(' ');
  return {
    score,
    title:titles[score],
    story:story || 'Your story is just getting started.',
    stamps:ratings.map(([key,title,detail])=>({title,detail,earned:stamps.has(key)})),
    postcards:[...moments.values()],
    phraseCount:new Set(state.phrases.map(phrase=>phrase.ar)).size
  };
}
