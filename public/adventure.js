const line = (arabic,reading,en,ru,tk) => ({arabic,reading,meaning:{en,ru,tk}});

export const story = {
  arrivals:{
    title:'You’ve landed in Riyadh', location:'Airport arrivals',
    body:'The sun is low and your phone is at 3%. Your friend is waiting at home. You can ask where the taxis are, or get your phone charged first.',
    speaker:'Airport attendant',
    prompt:line('يَا هَلَا، كَيْف أَقْدَر أَسَاعْدِك؟','yā halā, kayf agdar asāʿdik?','Hi, how can I help you?','Здравствуйте, чем могу помочь?','Salam, size nähili kömek edip bilerin?'),
    choices:[
      {line:line('وَيْن التَّكَاسِي؟','wayn at-takāsī?','Where are the taxis?','Где такси?','Taksiler nirede?'),next:'curb',result:'The attendant points you toward the taxi stand.'},
      {line:line('فِيه مَكَان أَشْحَن جَوَّالِي؟','fīh makān ashḥan jawwālī?','Is there somewhere to charge my phone?','Где можно зарядить телефон?','Telefonymy zarýadlap boljak ýer barmy?'),next:'charger',result:'The attendant shows you an outlet by the window.'}
    ]
  },
  charger:{
    title:'Three percent and counting',location:'Beside the arrivals window',
    body:'You find the outlet, but your charger is in the bottom of your suitcase. A nearby traveler has a spare cable.',
    speaker:'Fellow traveler',
    prompt:line('تِبْغِين شَاحِن؟','tibghīn shāḥin?','Do you want a charger?','Вам нужна зарядка?','Zarýad beriji gerekmi?'),
    choices:[
      {line:line('إِي، لَوْ سَمَحْت','ī, law samaḥt','Yes, please.','Да, пожалуйста.','Hawa, haýyş.'),next:'curb',result:'You charge the phone long enough to pull up your friend’s address.'},
      {line:line('لَا، شُكْرًا','lā, shukran','No, thank you.','Нет, спасибо.','Ýok, sag boluň.'),next:'curb',result:'You copy the address onto paper before the phone goes dark.'}
    ]
  },
  curb:{
    title:'At the taxi stand',location:'Airport taxi curb',
    body:'A driver rolls down the window. You can check the fare now, or show him where you need to go.',
    speaker:'Taxi driver',
    prompt:line('وَيْن رَايْحَة؟','wayn rāyḥa?','Where are you headed?','Куда вы едете?','Nirä barýarsyňyz?'),
    choices:[
      {line:line('بِكَم الْمِشْوَار؟','bikam al-mishwār?','How much is the ride?','Сколько стоит поездка?','Ýol kireýi näçe?'),next:'fare',result:'The driver points to the meter before you get in.'},
      {line:line('أَبْغَى أَرُوح لِهَذَا الْعُنْوَان','abghā arūḥ lihādhā al-ʿunwān','I want to go to this address.','Мне нужно по этому адресу.','Şu salga gitmek isleýärin.'),next:'bag',result:'The driver recognizes the neighborhood. Then he reaches for the wrong green suitcase.'}
    ]
  },
  fare:{
    title:'A quick check before you go',location:'At the open taxi door',
    body:'The driver confirms the meter is on. It’s your call whether to take this taxi or thank him and ask the next driver.',
    speaker:'Taxi driver',
    prompt:line('الْعَدَّاد شَغَّال','al-ʿaddād shaghghāl','The meter is on.','Счётчик включён.','Hasaplaýjy işleýär.'),
    choices:[
      {line:line('تَمَام، يَلَّا','tamām, yalla','All right, let’s go.','Хорошо, поехали.','Bolýar, gideliň.'),next:'ride',result:'You settle into the back seat and the taxi pulls away.'},
      {line:line('لَا، شُكْرًا','lā, shukran','No, thank you.','Нет, спасибо.','Ýok, sag boluň.'),next:'curb',result:'You thank the driver and return to the stand.'}
    ]
  },
  bag:{
    title:'The wrong green suitcase',location:'Beside the open trunk',
    body:'Two green suitcases are sitting at the curb. The driver lifts the one with the blue ribbon. Yours has a brass tag.',
    speaker:'Taxi driver',
    prompt:line('هَذِي شَنْطَتِك؟','hādhī shanṭatik?','Is this your bag?','Это ваша сумка?','Bu siziň sumkaňyzmy?'),
    choices:[
      {line:line('لَا، هَذِي مَاهِي شَنْطَتِي','lā, hādhī māhī shanṭatī','No, that isn’t my bag.','Нет, это не моя сумка.','Ýok, bu meniň sumkam däl.'),next:'ride',result:'The driver checks the brass tag with you. Your suitcase is now in the trunk.'},
      {line:line('إِي، هَذِي شَنْطَتِي','ī, hādhī shanṭatī','Yes, that’s my bag.','Да, это моя сумка.','Hawa, bu meniň sumkam.'),next:'bag',result:'Another traveler calls out, “That’s mine!” The driver sets the bag down. Look at the tag and try again.'}
    ]
  },
  ride:{
    title:'One more stop?',location:'On the way into Riyadh',
    body:'Your friend is running a little late. The driver offers to stop near a café, or take you straight to the house.',
    speaker:'Taxi driver',
    prompt:line('نِوَقِّف عِنْد الْمَقْهَى؟','niwaggif ʿind al-maqhā?','Shall we stop at the café?','Остановимся у кафе?','Kafeniň ýanynda duralymy?'),
    choices:[
      {line:line('إِي، وَقِّف هِنَا لَوْ سَمَحْت','ī, waggif hinā law samaḥt','Yes, stop here, please.','Да, остановитесь здесь, пожалуйста.','Hawa, şu ýerde duruň, haýyş.'),mission:'cafe',result:'You step out at a neighborhood café. Your next task is to order in Arabic.'},
      {line:line('لَا، عَلَى الْبَيْت لَوْ سَمَحْت','lā, ʿalā al-bayt law samaḥt','No, straight to the house, please.','Нет, сразу домой, пожалуйста.','Ýok, göni öýe, haýyş.'),mission:'home',result:'You arrive at the house. Your friend asks you to help welcome the next guest.'}
    ]
  }
};

export function restoreAdventure(value) {
  const node = Object.hasOwn(story,value?.node) ? value.node : 'arrivals';
  const mission = ['cafe','home'].includes(value?.mission) ? value.mission : null;
  return {node,mission,result:typeof value?.result==='string' ? value.result : ''};
}

export function chooseAdventure(state,index) {
  if (state.mission) return state;
  const choice = story[state.node]?.choices[index];
  if (!choice) return state;
  return {node:choice.next || state.node,mission:choice.mission || null,result:choice.result};
}
