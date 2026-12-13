const line = (ar,reading,en,ru,tk) => ({ar,reading,meaning:{en,ru,tk}});
const choice = (line,next,cost,minutes,result,effect={}) => ({line,next,cost,minutes,result,effect});
const scene = (title,place,art,body,prompt,choices) => ({title,place,art,body,prompt,choices});
const airport = ['airport','Illustration of the Riyadh airport arrivals curb'];
const taxi = ['taxi','Illustration of Riyadh through the windshield of a taxi'];
const market = ['market','Illustration inspired by Souq Al Zal in old Riyadh'];
const diriyah = ['diriyah','Illustration inspired by the mudbrick buildings of At-Turaif in Diriyah'];
const cafe = ['cafe','Illustration of an evening café in Riyadh'];
const desert = ['desert','Illustration of a camel and suitcase in the desert outside Riyadh'];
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
    'A booking desk has three rooms left. Choose where you’ll spend the night. You can ask for a charger later if you save on the room.',
    line('عِنْدَنَا ثَلَاث غُرَف','ʿindanā thalāth ghuraf','We have three rooms.','У нас есть три номера.','Bizde üç otag bar.'),
    [
      choice(line('أَبْغَى غُرْفَة بَسِيطَة','abghā ghurfa basīṭa','I’d like a basic room.','Мне простой номер.','Ýönekeý otag isleýärin.'),'dinner',125,20,'The guesthouse host circles the old market on a paper map.',{battery:12}),
      choice(line('أَبْغَى غُرْفَة مَع فُطُور','abghā ghurfa maʿ fuṭūr','I’d like a room with breakfast.','Мне номер с завтраком.','Ertirlikli otag isleýärin.'),'dinner',205,15,'Breakfast is included, and there’s a charger at reception.',{battery:50}),
      choice(line('أَبْغَى جَنَاح','abghā janāḥ','I’d like a suite.','Мне люкс.','Lýuks otag isleýärin.'),'dinner',720,10,'The concierge recommends a fictional desert outing and charges your phone.',{contact:'guide',battery:76})
    ]),
  dinner:scene('Follow the smell of bread','Al Dirah · near Souq Al Zal and Al Masmak',market,
    'The stalls are winding down. Find something to eat. A traveler who heard about the baker can ask for her by name.',
    line('وِش تِبْغِين تَاكْلِين؟','wish tibghīn tāklīn?','What would you like to eat?','Что вы хотите поесть?','Näme iýmek isleýärsiňiz?'),
    [
      choice(line('أَبْغَى خُبْز حَارّ','abghā khubz ḥārr','I’d like warm bread.','Мне горячего хлеба.','Gyzgyn çörek isleýärin.'),'morning',22,30,'The baker pulls a fresh loaf from the oven and tells you about the old district.',{requires:'baker'}),
      choice(line('أَبْغَى أَكْل خَفِيف','abghā akl khafīf','I’d like a light meal.','Мне что-нибудь лёгкое.','Ýeňil nahar isleýärin.'),'morning',24,30,'You eat by the old market and make plans for tomorrow.'),
      choice(line('عِنْدَكُم طَاوِلَة؟','ʿindakum ṭāwila?','Do you have a table?','У вас есть столик?','Stoluňyz barmy?'),'morning',145,75,'A seat opens up at a fictional café. Dinner runs long, and you recharge while you wait.',{battery:35}),
      choice(line('بَاكُل فِي السَّكَن','bākul fī as-sakan','I’ll eat at my lodging.','Я поем у себя.','Galýan ýerimde iýerin.'),'morning',0,20,'You eat the food you packed and turn in early.')
    ]),
  morning:scene('Your second day in Riyadh','Choose a day trip',diriyah,
    'Will you explore the old district, visit At-Turaif in Diriyah, or take a desert side trip? The rides and entry costs here are game values.',
    line('وَيْن تِبْغِين تِرُوحِين الْيَوْم؟','wayn tibghīn tirūḥīn al-yawm?','Where would you like to go today?','Куда вы хотите поехать сегодня?','Şu gün nirä gitmek isleýärsiňiz?'),
    [
      choice(line('أَبْغَى أَتْمَشَّى فِي الدِّيرَة','abghā atmashshā fī ad-dīra','I’d like to walk around Al Dirah.','Хочу прогуляться по Аль-Дире.','Al-Dirada gezelenç etmek isleýärin.'),'end-market',0,80,'You spend the morning walking past Al Masmak and exploring the market.'),
      choice(line('أَبْغَى أَزُور حَيّ الطُّرَيْف','abghā azūr ḥayy aṭ-ṭurayf','I’d like to visit At-Turaif.','Хочу посетить Ат-Турайф.','At-Turaýfa baryp görmek isleýärin.'),'end-diriyah',80,150,'You use the map on your phone to get to At-Turaif.',{minimumBattery:20}),
      choice(line('مُمْكِن تَدُلُّنِي عَلَى الطُّرَيْف؟','mumkin tidullinī ʿala aṭ-ṭurayf?','Can you tell me how to get to At-Turaif?','Как добраться до Ат-Турайфа?','At-Turaýfa nädip barmalydygyny aýdyp bilersiňizmi?'),'end-diriyah',80,170,'You ask for directions and reach At-Turaif using a hand-drawn route.'),
      choice(line('أَبْغَى أَرْكَب جَمَل','abghā arkab jamal','I’d like to ride a camel.','Хочу покататься на верблюде.','Däýä münmek isleýärin.'),'end-desert',350,240,'The guide introduces you to a camel outside the city. The camel takes one look at your bag and refuses to carry it.',{requires:'guide',before:135})
    ]),
  'end-market':scene('A morning in old Riyadh','Al Dirah',market,'You finish the weekend in the heart of the old city.',null,[]),
  'end-diriyah':scene('Golden hour in Diriyah','At-Turaif · Diriyah',diriyah,'You finish the weekend among At-Turaif’s mudbrick walls.',null,[]),
  'end-desert':scene('The camel had terms','Fictional excursion outside Riyadh',desert,'You made it out of the city. The camel carries you. You carry the bag.',null,[])
};

export function startWeekend(side) {
  return {side,node:'arrivals',cash:side==='heads'?375:null,time:0,battery:24,contacts:[],result:'',path:[]};
}

export function canChoose(state, option) {
  if (option.effect.requires && !state.contacts.includes(option.effect.requires)) return 'Ask someone who can tell you about this first.';
  if (option.effect.minimumBattery && state.battery < option.effect.minimumBattery) return 'Phone too low for navigation. Ask for directions instead.';
  if (option.effect.before && state.time > option.effect.before) return 'The fictional tour’s booking window has closed.';
  if (state.cash !== null && option.cost > state.cash) return 'Over your remaining game budget.';
  return '';
}

export function takeChoice(state,index) {
  const option = weekend[state.node]?.choices[index];
  if (!option || canChoose(state,option)) return state;
  const effect = option.effect;
  return {
    ...state,node:option.next,cash:state.cash===null?null:state.cash-option.cost,
    time:state.time+option.minutes,battery:Math.min(100,Math.max(0,state.battery+(effect.battery||0))),
    contacts:effect.contact?[...new Set([...state.contacts,effect.contact])]:state.contacts,
    result:option.result,path:[...state.path,index]
  };
}

export function restoreWeekend(saved) {
  if (!['heads','tails'].includes(saved?.side)) return null;
  let state = startWeekend(saved.side);
  for (const index of Array.isArray(saved.path) ? saved.path.slice(0,12) : []) {
    const next = takeChoice(state,index);
    if (next===state) break;
    state=next;
  }
  return state;
}
