export const lesson = [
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

export const text = {
  en: {correct:'That fits the scene.', incorrect:'Listen once more and try again.', replay:'Listen to the model and compare it with your take.', uncertain:'The audio could not be assessed clearly. Try another take.', practice:'Choose one word to repeat slowly, then try the whole reply.'},
  ru: {correct:'Этот ответ подходит.', incorrect:'Послушайте ещё раз и попробуйте снова.', replay:'Послушайте образец и сравните со своей записью.', uncertain:'Не удалось уверенно оценить запись. Попробуйте ещё раз.', practice:'Медленно повторите одно слово, затем произнесите всю фразу.'},
  tk: {correct:'Bu jogap ýagdaýyňa laýyk gelýär.', incorrect:'Ýene bir gezek diňläň we synanyşyň.', replay:'Nusgany diňläň we öz ýazgyňyz bilen deňeşdiriň.', uncertain:'Ýazga ynamly baha berip bolmady. Täzeden synanyşyň.', practice:'Bir sözi haýal gaýtalaň, soňra tutuş jogaby aýdyň.'}
};
