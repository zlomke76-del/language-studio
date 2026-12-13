export const home = [
  {
    id: 'greeting', title: 'Greet your guest', visual: 'At the front door',
    prompt: 'السَّلَام عَلَيْكُم', reply: 'وَعَلَيْكُم السَّلَام',
    options: ['وَعَلَيْكُم السَّلَام', 'شُكْرًا', 'تِبْغَى شَاي؟'],
    hint: {
      en: 'Your guest says “Peace be upon you.” Return the greeting.',
      ru: 'Гость говорит «Мир вам». Ответьте на приветствие.',
      tk: 'Myhman «Parahatlyk size bolsun» diýýär. Salamyna jogap beriň.'
    }
  },
  {
    id: 'coffee', title: 'Offer coffee', visual: 'Beside the coffee table',
    prompt: 'يَا هَلَا', reply: 'تِبْغَى قَهْوَة؟',
    options: ['تِبْغَى شَاي؟', 'تِبْغَى قَهْوَة؟', 'الْعَفْو'],
    hint: {
      en: 'Offer coffee to a male guest. The word for coffee is قهوة.',
      ru: 'Предложите гостю кофе. Слово «кофе» — قهوة.',
      tk: 'Erkek myhmana kofe hödürläň. «Kofe» sözi — قهوة.'
    }
  },
  {
    id: 'tea', title: 'Listen for the drink', visual: 'At the tea tray',
    prompt: 'أَبْغَى شَاي، لَوْ سَمَحْتِي', reply: 'شَاي',
    options: ['قَهْوَة', 'مَاء', 'شَاي'],
    hint: {
      en: 'Your guest asks for tea. Listen for شاي.',
      ru: 'Гость просит чай. Прислушайтесь к слову شاي.',
      tk: 'Myhman çaý soraýar. شاي sözüni eşitmäge üns beriň.'
    }
  },
  {
    id: 'thanks', title: 'Answer a thank-you', visual: 'Before you sit down',
    prompt: 'شُكْرًا', reply: 'الْعَفْو',
    options: ['الْعَفْو', 'قَهْوَة', 'السَّلَام عَلَيْكُم'],
    hint: {
      en: 'Your guest says “Thank you.” Say “You’re welcome.”',
      ru: 'Гость говорит «Спасибо». Ответьте «Пожалуйста».',
      tk: 'Myhman «Sag boluň» diýýär. «Baş üstüne» diýip jogap beriň.'
    }
  }
];

export const cafe = [
  {
    id:'cafe-order', title:'Order at the counter', visual:'The barista greets you',
    instruction:'Ask for coffee politely.',
    prompt:'يَا هَلَا، وِش تِبْغِين؟', reply:'أَبْغَى قَهْوَة، لَوْ سَمَحْت',
    options:['كَم الْحِسَاب؟','أَبْغَى قَهْوَة، لَوْ سَمَحْت','مَع السَّلَامَة'],
    hint:{en:'The barista asks what you want. Order coffee from the male barista.',ru:'Бариста спрашивает, чего вы хотите. Вежливо попросите кофе.',tk:'Barista näme isleýändigiňizi soraýar. Sypaýyçylyk bilen kofe soraň.'}
  },
  {
    id:'cafe-here', title:'Choose a seat', visual:'The barista asks where you’ll drink it',
    instruction:'Tell the barista you’ll drink it here.',
    prompt:'هِنَا وَلَّا سَفَرِي؟', reply:'هِنَا، لَوْ سَمَحْت',
    options:['سَفَرِي، لَوْ سَمَحْت','هِنَا، لَوْ سَمَحْت','أَبْغَى مَاء'],
    hint:{en:'هنا means “here.” سفري means “to go” in this context.',ru:'هنا значит «здесь». سفري здесь означает «с собой».',tk:'هنا «şu ýerde» diýmek. Bu ýerde سفري «alyp gitmek üçin» diýmek.'}
  },
  {
    id:'cafe-price', title:'Ask for the total', visual:'At the register',
    instruction:'Ask how much you owe.',
    prompt:'تَفَضَّلِي', reply:'كَم الْحِسَاب؟',
    options:['شُكْرًا','كَم الْحِسَاب؟','تِبْغَى شَاي؟'],
    hint:{en:'كم asks “how much?” الحساب means “the bill.”',ru:'كم означает «сколько?», а الحساب — «счёт».',tk:'كم «näçe?» diýmek, الحساب bolsa «hasap» diýmek.'}
  },
  {
    id:'cafe-bye', title:'Say goodbye', visual:'Your coffee is ready',
    instruction:'Say thank you and goodbye.',
    prompt:'تَفَضَّلِي قَهْوَتِك', reply:'شُكْرًا، مَع السَّلَامَة',
    options:['شُكْرًا، مَع السَّلَامَة','وَعَلَيْكُم السَّلَام','كَم الْحِسَاب؟'],
    hint:{en:'The barista hands you your coffee. Thank them and say goodbye.',ru:'Бариста подаёт вам кофе. Поблагодарите и попрощайтесь.',tk:'Barista kofäňizi berýär. Sag boluň diýiň we hoşlaşyň.'}
  }
];

export const lesson = [...home,...cafe];

export const missions = [
  {id:'home',title:'Welcome a guest',arabic:'أهلًا وسهلًا',description:'Return a greeting, offer coffee, and listen for what your guest asks for.',image:'/home.png',alt:'Riyadh guest room with coffee, tea, and dates',steps:home},
  {id:'cafe',title:'Order at a café',arabic:'في المقهى',description:'Order coffee, choose to sit in, and ask for the bill.',image:'/cafe.png',alt:'Warm Riyadh café with a coffee cup and a glass of tea',steps:cafe}
];

export const transliteration = {
  greeting:['as-salām ʿalaykum','wa ʿalaykum as-salām'],
  coffee:['yā halā','tibghā gahwa?'],
  tea:['abghā shāy, law samaḥti','shāy'],
  thanks:['shukran','al-ʿafw'],
  'cafe-order':['yā halā, wish tibghīn?','abghā gahwa, law samaḥt'],
  'cafe-here':['hinā walla safarī?','hinā, law samaḥt'],
  'cafe-price':['tafaḍḍalī','kam al-ḥisāb?'],
  'cafe-bye':['tafaḍḍalī gahwatik','shukran, maʿ as-salāmah']
};

export const meaning = {
  greeting:{en:'And peace be upon you.',ru:'И вам мир.',tk:'Size-de parahatlyk bolsun.'},
  coffee:{en:'Would you like coffee?',ru:'Хотите кофе?',tk:'Kofe isleýärsiňizmi?'},
  tea:{en:'Tea.',ru:'Чай.',tk:'Çaý.'},
  thanks:{en:'You’re welcome.',ru:'Пожалуйста.',tk:'Baş üstüne.'},
  'cafe-order':{en:'I’d like coffee, please.',ru:'Мне кофе, пожалуйста.',tk:'Maňa kofe beriň, haýyş.'},
  'cafe-here':{en:'For here, please.',ru:'Здесь, пожалуйста.',tk:'Şu ýerde, haýyş.'},
  'cafe-price':{en:'How much is the bill?',ru:'Сколько с меня?',tk:'Hasap näçe?'},
  'cafe-bye':{en:'Thank you. Goodbye.',ru:'Спасибо. До свидания.',tk:'Sag boluň. Hoş gal!'}
};

export const text = {
  en: {correct:'That fits the scene.', incorrect:'Listen once more and try again.', replay:'Listen to the model and compare it with your take.', uncertain:'The audio could not be assessed clearly. Try another take.', practice:'Choose one word to repeat slowly, then try the whole reply.'},
  ru: {correct:'Этот ответ подходит.', incorrect:'Послушайте ещё раз и попробуйте снова.', replay:'Послушайте образец и сравните со своей записью.', uncertain:'Не удалось уверенно оценить запись. Попробуйте ещё раз.', practice:'Медленно повторите одно слово, затем произнесите всю фразу.'},
  tk: {correct:'Bu jogap ýagdaýyňa laýyk gelýär.', incorrect:'Ýene bir gezek diňläň we synanyşyň.', replay:'Nusgany diňläň we öz ýazgyňyz bilen deňeşdiriň.', uncertain:'Ýazga ynamly baha berip bolmady. Täzeden synanyşyň.', practice:'Bir sözi haýal gaýtalaň, soňra tutuş jogaby aýdyň.'}
};

export const promptMeaning = {
  greeting:['Peace be upon you.','Мир вам.','Size parahatlyk bolsun.'],
  coffee:['Welcome!','Добро пожаловать!','Hoş geldiňiz!'],
  tea:['I’d like tea, please.','Мне чай, пожалуйста.','Maňa çaý beriň, haýyş.'],
  thanks:['Thank you.','Спасибо.','Sag boluň.'],
  'cafe-order':['Hi! What would you like?','Здравствуйте! Что будете?','Salam! Näme isleýärsiňiz?'],
  'cafe-here':['For here or to go?','Здесь или с собой?','Şu ýerde içjekmi ýa-da alyp gitjekmi?'],
  'cafe-price':['Here you go.','Пожалуйста, вот.','Ine, alyň.'],
  'cafe-bye':['Here’s your coffee.','Вот ваш кофе.','Ine, kofäňiz.']
};

const extraPhrases = new Map([
  ['تِبْغَى شَاي؟',['tibghā shāy?','Would you like tea?','Хотите чай?','Çaý isleýärsiňizmi?']],
  ['قَهْوَة',['gahwa','Coffee.','Кофе.','Kofe.']],
  ['مَاء',['māʾ','Water.','Вода.','Suw.']],
  ['مَع السَّلَامَة',['maʿ as-salāmah','Goodbye.','До свидания.','Hoş gal!']],
  ['سَفَرِي، لَوْ سَمَحْت',['safarī, law samaḥt','To go, please.','С собой, пожалуйста.','Alyp gitmek üçin, haýyş.']],
  ['أَبْغَى مَاء',['abghā māʾ','I’d like water.','Мне воды.','Suw isleýärin.']]
]);

export function phraseSupport(phrase, language) {
  const index = {en:0,ru:1,tk:2}[language] ?? 0;
  const item = lesson.find(value=>value.reply===phrase || value.prompt===phrase);
  if (item?.reply === phrase) return [transliteration[item.id][1],meaning[item.id][language]];
  if (item) return [transliteration[item.id][0],promptMeaning[item.id][index]];
  const extra = extraPhrases.get(phrase);
  return extra ? [extra[0],extra[index+1]] : null;
}
