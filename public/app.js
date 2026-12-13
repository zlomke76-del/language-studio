import {weekend, startWeekend, canChoose, takeChoice, restoreWeekend, visibleChoice, summarizeWeekend, weekendWallet, HEADS_BUDGET} from './weekend.js';
import {story, chooseAdventure, restoreAdventure} from './adventure.js';
import {recordings} from './audio-index.js';
import {lesson, meaning, missions, phraseSupport, text, transliteration} from './lesson.js';
import {finishExercise, restoreProgress} from './progress.js';

const el = id => document.getElementById(id);
const key = 'jema-arabic-v1';
let saved = {};
try { saved = JSON.parse(localStorage.getItem(key)) || {}; } catch {}
let progress = restoreProgress(saved);
let trip = restoreWeekend(saved.trip), tripHelp = false, tripPick = null;
let journey = restoreAdventure(saved.journey), storyHelp = false;
let step = 0, active = null, exercises = [], assisted = false, accepted = false, readings = false, previewing = false, choosing = false, meanings = false;
let style = saved.style === 'challenge' ? 'challenge' : 'guided';
let language = Object.hasOwn(text,saved.language) ? saved.language : 'en';
let epoch = 0, recorder, stream, recording, playbackURL, timer, pending, modelAudio, audioRequest = 0;
const bundled = new Set(recordings);
const synth = window.speechSynthesis;
const voiceSelect = el('audio-voice');
const audioStatus = el('audio-status');

function listArabicVoices() {
  const lastChoice = voiceSelect.value;
  const arabic = (synth?.getVoices() || []).filter(voice => /^ar(?:[-_]|$)/i.test(voice.lang));
  const options = arabic.map(voice => new Option(voice.name + ' · ' + voice.lang,voice.voiceURI));
  voiceSelect.replaceChildren(new Option('Automatic Saudi Arabic',''),...options);
  if (arabic.some(voice => voice.voiceURI === lastChoice)) voiceSelect.value = lastChoice;
  return arabic;
}

function stopModel() {
  audioRequest++;
  modelAudio?.pause();
  modelAudio = null;
  synth?.cancel();
}

listArabicVoices();
synth?.addEventListener('voiceschanged',listArabicVoices);
voiceSelect.onchange = stopModel;
const persist = () => { try { localStorage.setItem(key,JSON.stringify({...progress,language,style,journey,trip:trip && {side:trip.side,path:trip.path}})); } catch {} };
const completedIn = mission => mission.steps.filter(item=>progress.completed.includes(item.id)).length;

el('language').value = language;
el('language').onchange = event => {
  language = event.target.value;
  if (exercises[step]) {
    el('hint').textContent = exercises[step].hint[language];
    if (!el('player').hidden) refreshSupport();
  }
  if (!el('phrasebook').hidden) showPhrases(false);
  if (!el('adventure').hidden) renderAdventure(false);
  if (!el('weekend').hidden) renderWeekend(false);
  persist();
};

function show(page) {
  epoch++;
  clearRecording();
  stopModel();
  for (const id of ['dashboard','player','phrasebook','adventure','weekend']) el(id).hidden = id !== page;
}

function renderDashboard() {
  show('dashboard');
  el('course-progress').textContent = progress.completed.length + ' of ' + lesson.length + ' exercises complete';
  el('course-meter').max = lesson.length;
  el('course-meter').value = progress.completed.length;
  el('review').disabled = progress.completed.length === 0;
  const nextMission = missions.find(mission=>completedIn(mission) < mission.steps.length);
  el('continue').textContent = !nextMission ? 'Practice again →' : progress.completed.length ? 'Continue learning →' : 'Start learning →';
  el('weekend-open').textContent = trip ? 'Continue your weekend →' : 'Play Heads or Tails →';
  el('adventure-open').textContent = journey.node === 'arrivals' && !journey.result ? 'Start at the airport →' : 'Continue your Riyadh story →';
  el('continue').onclick = () => nextMission ? start(nextMission,true) : startReview();
  el('chapters').replaceChildren(...missions.map(mission=>{
    const article = document.createElement('article');
    const image = new Image();
    image.src = mission.image;
    image.alt = mission.alt;
    image.loading = 'lazy';
    const body = document.createElement('div');
    const title = document.createElement('h3');
    title.textContent = mission.title;
    const ar = document.createElement('p');
    ar.textContent = mission.arabic;
    ar.lang = 'ar';
    const description = document.createElement('p');
    description.textContent = mission.description;
    const button = document.createElement('button');
    const count = completedIn(mission);
    button.textContent = count === mission.steps.length ? 'Replay mission' : count ? 'Continue mission' : 'Play mission';
    button.onclick = () => start(mission,true);
    const status = document.createElement('small');
    status.textContent = count + ' / ' + mission.steps.length;
    body.append(ar,title,description,button,status);
    article.append(image,body);
    return article;
  }));
}

const weekendCurrency = new Intl.NumberFormat('en');
const sar = amount => weekendCurrency.format(amount) + ' SAR';

function renderWeekend(focus=true) {
  const current = trip && weekend[trip.node];
  const [art,alt] = trip?.side === 'tails' && trip.node==='stay'
    ? weekend.suite.art : current?.art || weekend.arrivals.art;
  el('weekend-art').src = '/' + art + '.png';
  el('weekend-art').alt = alt;
  el('weekend-title').textContent = current?.title || 'Your weekend starts here';
  el('weekend-place').textContent = current?.place || 'King Khalid International Airport';
  el('weekend-coin').hidden = !!current;
  el('weekend-session').hidden = !current;
  if (focus) el('weekend-title').focus();
  if (!current) return;
  el('weekend-stats').replaceChildren(...[
    trip.time + ' min elapsed',
    'Phone ' + trip.battery + '%',
    ...trip.contacts.map(contact=>contact==='baker'?'Baker tip':'Desert guide contact')
  ].map(value=>{
    const badge = document.createElement('span');
    badge.textContent = value;
    return badge;
  }));
  const {charged: total, remaining, last, preview} = weekendWallet(trip, tripPick);
  const cash = remaining !== null;
  const low = cash && remaining <= HEADS_BUDGET / 4;
  el('weekend-wallet').dataset.low = String(low);
  el('weekend-wallet-label').textContent = cash ? 'Heads · Cash available' : 'Tails · Card charges';
  el('weekend-wallet-value').textContent = sar(cash ? remaining : total);
  const budgetNote = remaining === 0 ? ' · Cash balance empty' : low ? ' · Low balance' : '';
  el('weekend-wallet-detail').textContent = cash
    ? sar(total) + ' spent of ' + sar(HEADS_BUDGET) + budgetNote : 'Unlimited game card';
  el('weekend-wallet-meter').hidden = !cash;
  el('weekend-wallet-meter').value = remaining ?? 0;
  el('weekend-wallet-last').textContent = last
    ? 'Latest debit · ' + last.label + ' · −' + sar(last.cost) : 'No charges yet.';
  el('weekend-ledger-title').textContent = 'Trip receipts · ' + sar(total) + (trip.side==='tails' ? ' charged to card' : ' spent');
  const receipts = trip.receipts.map(entry=>{
    const row = document.createElement('li');
    row.textContent = entry.label + ' · ' + sar(entry.cost) + (entry.balance===null?'':' · '+sar(entry.balance)+' left');
    return row;
  });
  if (!receipts.length) {
    const row = document.createElement('li');
    row.textContent = 'No charges yet.';
    receipts.push(row);
  }
  el('weekend-receipts').replaceChildren(...receipts);
  el('weekend-result').textContent = trip.result;
  el('weekend-body').textContent = current.body;
  const finished = !current.choices.length;
  el('weekend-turn').hidden = finished;
  el('weekend-end').hidden = !finished;
  el('weekend-journal').hidden = !finished;
  if (finished) {
    const recap = summarizeWeekend(trip);
    el('weekend-rating-title').textContent = recap.title;
    el('weekend-rating-stars').textContent = '★'.repeat(recap.score) + '☆'.repeat(5-recap.score);
    el('weekend-rating-copy').textContent = recap.score + ' of 5 adventure stamps · ' + recap.phraseCount + ' different Arabic replies used';
    el('weekend-story-summary').textContent = recap.story;
    el('weekend-stamps').replaceChildren(...recap.stamps.map(stamp=>{
      const item = document.createElement('li');
      item.dataset.earned = String(stamp.earned);
      const label = document.createElement('strong');
      label.textContent = (stamp.earned ? '✓ ' : '○ ') + stamp.title;
      const detail = document.createElement('span');
      detail.textContent = (stamp.earned ? 'Earned. ' : 'Try next time. ') + stamp.detail;
      item.append(label,detail);
      return item;
    }));
    el('weekend-postcards').replaceChildren(...recap.postcards.map(postcard=>{
      const card = document.createElement('figure');
      const art = document.createElement('img');
      art.src = '/' + postcard.art + '.png';
      art.alt = postcard.alt;
      art.loading = 'lazy';
      art.width = 1536;
      art.height = 1024;
      const caption = document.createElement('figcaption');
      const title = document.createElement('strong');
      title.textContent = postcard.title;
      const story = document.createElement('span');
      story.textContent = postcard.caption;
      caption.append(title,story);
      card.append(art,caption);
      return card;
    }));
    el('weekend-visits').textContent = trip.visits.length ? trip.visits.join(' · ') : 'You made it through your first weekend in Riyadh.';
    const unique = [...new Map(trip.phrases.map(phrase=>[phrase.ar,phrase])).values()];
    el('weekend-phrases').replaceChildren(...unique.map((phrase,index)=>{
      const row = document.createElement('article');
      const arabic = document.createElement('p');
      arabic.className = 'arabic';
      arabic.lang = 'ar';
      arabic.dir = 'rtl';
      arabic.textContent = phrase.ar;
      const reading = document.createElement('p');
      reading.textContent = phrase.reading;
      const meaning = document.createElement('p');
      meaning.textContent = phrase.meaning[language];
      const listen = document.createElement('button');
      listen.type = 'button';
      listen.textContent = '▶ Hear phrase';
      listen.onclick = () => speak('reply',1,{id:'weekend-journal-'+index,reply:phrase.ar},el('weekend-journal-audio'));
      row.append(arabic,reading,meaning,listen);
      return row;
    }));
    return;
  }
  el('weekend-phrase').textContent = current.prompt.ar;
  el('weekend-reading').textContent = current.prompt.reading;
  el('weekend-meaning').textContent = current.prompt.meaning[language];
  el('weekend-meaning').hidden = !tripHelp;
  el('weekend-help').textContent = tripHelp ? 'Hide meanings' : 'Show meanings';
  el('weekend-help').setAttribute('aria-pressed',String(tripHelp));
  el('weekend-confirm').hidden = !preview;
  if (preview) {
    const choice = current.choices[tripPick];
    el('weekend-confirm-phrase').textContent = choice.line.ar;
    el('weekend-confirm-reading').textContent = choice.line.reading;
    const after = cash ? sar(preview.remaining) + ' left' : sar(preview.charged) + ' total on card';
    el('weekend-confirm-impact').textContent = after + ' after this choice · ' + preview.time + ' min into the trip';
    el('weekend-confirm-action').textContent = !choice.cost ? 'Say it and continue →'
      : (cash ? 'Confirm and pay ' : 'Confirm and charge ') + sar(choice.cost);
  }
  el('weekend-choices').replaceChildren(...current.choices.flatMap((option,index)=>{
    if (!visibleChoice(trip,option)) return [];
    const button = document.createElement('button');
    const reason = canChoose(trip,option);
    const impact = reason ? '' : cash ? sar(remaining - option.cost) + ' left after this'
      : option.cost ? sar(total + option.cost) + ' total on card after this' : 'No change to card total';
    const rows = [
      ['weekend-label',option.effect.label || ''],
      ['arabic',option.line.ar],
      ['choice-reading',option.line.reading],
      ['choice-meaning',option.line.meaning[language]],
      ['weekend-cost',(option.cost ? sar(option.cost) : '0 SAR in game') + (option.effect.priceKind ? ' · ' + option.effect.priceKind : option.effect.source && option.cost ? ' · game rate for one night' : '') + ' · ' + option.minutes + ' min'],
      ['weekend-impact',impact],
      ['weekend-description',option.effect.description || ''],
      ['weekend-lock',reason]
    ];
    for (const [className,value] of rows) {
      const span = document.createElement('span');
      span.className = className;
      span.textContent = value;
      if (className==='arabic') { span.lang='ar'; span.dir='rtl'; }
      if (className==='choice-meaning') span.hidden = !tripHelp;
      if (!value) span.hidden = true;
      button.append(span);
    }
    const selected = tripPick === index;
    const selectLabel = document.createElement('span');
    selectLabel.className = 'weekend-select-label';
    selectLabel.textContent = reason ? 'Unavailable' : selected ? '✓ Selected' : 'Select reply';
    button.append(selectLabel);
    button.id = 'weekend-choice-' + index;
    button.type = 'button';
    button.disabled = !!reason;
    button.setAttribute('aria-pressed', String(selected));
    button.onclick = () => {
      tripPick = index;
      renderWeekend(false);
      el('weekend-confirm-action').focus();
    };
    const card = document.createElement('article');
    card.dataset.selected = String(selected);
    card.append(button);
    const tools = document.createElement('div');
    tools.className = 'weekend-choice-tools';
    const listen = document.createElement('button');
    listen.textContent = '▶ Hear reply';
    listen.type = 'button';
    listen.onclick = () => speak('reply',1,{id:'weekend-'+trip.node+'-'+index,reply:option.line.ar},el('weekend-audio'));
    tools.append(listen);
    if (option.effect.source) {
      const link = document.createElement('a');
      link.href = option.effect.source;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = option.effect.sourceLabel || (option.effect.priceKind ? 'See menu or price source' : option.cost ? 'See the real suite' : 'See visitor information');
      tools.append(link);
    }
    card.append(tools);
    return [card];
  }));
}
el('weekend-confirm-action').onclick = () => {
  if (!trip || tripPick === null) return;
  const next = takeChoice(trip, tripPick);
  if (next === trip) return;
  trip = next;
  tripPick = null;
  stopModel();
  tripHelp = false;
  el('weekend-audio').textContent = '';
  persist();
  renderWeekend();
};
el('weekend-cancel').onclick = () => {
  const previous = tripPick;
  tripPick = null;
  renderWeekend(false);
  el('weekend-choice-' + previous)?.focus();
};
function openWeekend() {
  tripPick = null;
  show('weekend');
  tripHelp = false;
  el('weekend-audio').textContent = '';
  renderWeekend();
}
el('weekend-open').onclick = openWeekend;
el('weekend-flip').onclick = () => {
  const flip = crypto.getRandomValues(new Uint8Array(1))[0] % 2;
  trip = startWeekend(flip?'heads':'tails');
  persist();
  renderWeekend();
};
el('weekend-other').onclick = () => {
  trip = startWeekend(trip.side==='heads'?'tails':'heads');
  persist();
  openWeekend();
};
el('weekend-replay').onclick = () => { trip = null; persist(); openWeekend(); };
el('weekend-help').onclick = () => { tripHelp = !tripHelp; renderWeekend(false); };
for (const [id,rate] of [['weekend-listen',1],['weekend-slow',0.75]]) {
  el(id).onclick = () => {
    if (trip && weekend[trip.node].prompt) speak('prompt',rate,{
      id:'weekend-'+trip.node,prompt:weekend[trip.node].prompt.ar
    },el('weekend-audio'));
  };
}

function renderAdventure(focus=true) {
  const scene = story[journey.node];
  const destination = missions.find(item=>item.id===journey.mission);
  const art = el('adventure-art');
  const inTaxi = journey.node === 'ride';
  art.src = destination?.image || (inTaxi ? '/taxi.png' : '/airport.png');
  art.alt = destination?.alt || (inTaxi ? 'View from a taxi crossing Riyadh at dusk' : 'Riyadh airport arrivals curb with luggage and a taxi');
  el('adventure-location').textContent = destination?.title || scene.location;
  el('adventure-title').textContent = destination ? 'You made it!' : scene.title;
  el('adventure-result').textContent = journey.result;
  el('adventure-turn').hidden = !!destination;
  el('adventure-destination').hidden = !destination;
  el('adventure-destination').onclick = () => start(destination,true);
  if (focus) el('adventure-title').focus();
  if (destination) return;
  el('adventure-body').textContent = scene.body;
  el('adventure-speaker').textContent = scene.speaker;
  el('adventure-arabic').textContent = scene.prompt.arabic;
  el('adventure-reading').textContent = scene.prompt.reading;
  el('adventure-meaning').textContent = scene.prompt.meaning[language];
  el('adventure-meaning').hidden = !storyHelp;
  el('adventure-help').textContent = storyHelp ? 'Hide meanings' : 'Show meanings';
  el('adventure-help').setAttribute('aria-pressed',String(storyHelp));
  el('adventure-choices').replaceChildren(...scene.choices.map(({line},index)=>{
    const button = document.createElement('button');
    for (const [className,value] of [['arabic',line.arabic],['choice-reading',line.reading],['choice-meaning',line.meaning[language]]]) {
      const span = document.createElement('span');
      span.className = className;
      span.textContent = value;
      if (className==='arabic') { span.lang = 'ar'; span.dir = 'rtl'; }
      if (className==='choice-meaning') span.hidden = !storyHelp;
      button.append(span);
    }
    button.onclick = () => {
      stopModel();
      el('adventure-audio').textContent = '';
      journey = chooseAdventure(journey,index);
      storyHelp = false;
      persist();
      renderAdventure();
    };
    return button;
  }));
}
function openAdventure() {
  show('adventure');
  storyHelp = false;
  el('adventure-audio').textContent = '';
  renderAdventure();
}
el('adventure-open').onclick = openAdventure;
el('adventure-restart').onclick = () => {
  journey = restoreAdventure(null);
  persist();
  openAdventure();
};
el('adventure-help').onclick = () => { storyHelp = !storyHelp; renderAdventure(false); };
for (const [id,rate] of [['adventure-listen',1],['adventure-slow',0.75]]) {
  el(id).onclick = () => speak('prompt',rate,{
    id:'adventure-'+journey.node,prompt:story[journey.node].prompt.arabic
  },el('adventure-audio'));
}

function start(mission,resume=false,items=mission.steps) {
  active = mission;
  exercises = items;
  const next = resume ? items.findIndex(item=>!progress.completed.includes(item.id)) : 0;
  step = Math.max(0,next);
  show('player');
  el('player-title').textContent = mission.title;
  render();
  el('step-title').focus();
}

function startReview() {
  const ids = progress.review.length ? progress.review : progress.completed;
  const items = lesson.filter(item=>ids.includes(item.id));
  if (items.length) start({...missions[0],title:'Practice again',id:'review'},false,items);
}

function showPhrases(focus=true) {
  if (focus) { show('phrasebook'); el('phrasebook').querySelector('h2').focus(); }
  el('phrases').replaceChildren(...lesson.map(item=>{
    const row = document.createElement('article');
    const phrase = document.createElement('p');
    phrase.lang = 'ar';
    phrase.dir = 'rtl';
    phrase.className = 'arabic';
    phrase.textContent = item.reply;
    const reading = document.createElement('p');
    reading.textContent = transliteration[item.id][1];
    const context = document.createElement('p');
    context.textContent = meaning[item.id][language];
    const button = document.createElement('button');
    button.textContent = '▶ Listen';
    button.onclick = () => speak('reply',1,item,el('phrase-status'));
    row.append(phrase,reading,context,button);
    return row;
  }));
}

function clearRecording() {
  pending?.abort();
  clearTimeout(timer);
  if (recorder?.state === 'recording') recorder.stop();
  stream?.getTracks().forEach(track => track.stop());
  if (playbackURL) URL.revokeObjectURL(playbackURL);
  recorder = stream = recording = playbackURL = null;
  el('playback').removeAttribute('src');
  el('playback').hidden = true;
  el('record').disabled = false;
  for (const id of ['stop','assess','discard']) el(id).disabled = true;
  el('voice-status').textContent = '';
  el('feedback').replaceChildren();
}

el('practice-style').value = style;
el('practice-style').onchange = event => {
  style = event.target.value;
  persist();
  if (exercises[step]) { render(); el('step-title').focus(); }
};

function preview(show) {
  previewing = show;
  stopModel();
  el('lesson-preview').hidden = !show;
  el('scene-practice').hidden = show;
  el('tea-cup').hidden = el('coffee-cup').hidden = show || !choosing || accepted || exercises[step]?.id !== 'tea';
  if (show) {
    assisted = true;
    el('preview-status').textContent = '';
    refreshSupport();
  }
}

function refreshSupport() {
  const item = exercises[step];
  const guided = style === 'guided';
  el('prompt-meaning').textContent = phraseSupport(item.prompt,language)[1];
  for (const button of el('choices').children) {
    const support = phraseSupport(button.dataset.phrase,language);
    const reading = button.querySelector('.choice-reading');
    const translation = button.querySelector('.choice-meaning');
    reading.textContent = support[0];
    translation.textContent = support[1];
    reading.hidden = !(guided || readings);
    translation.hidden = !(meanings || (guided && accepted));
  }
  if (!previewing) return;
  el('preview-cards').replaceChildren(...['prompt','reply'].map(kind=>{
    const card = document.createElement('article');
    const title = document.createElement('h4');
    title.textContent = kind === 'prompt' ? 'You hear' : 'You say';
    if (item.id === 'tea' && kind === 'reply') title.textContent = 'Word to listen for';
    const phrase = document.createElement('p');
    phrase.lang = 'ar';
    phrase.dir = 'rtl';
    phrase.className = 'arabic';
    phrase.textContent = item[kind];
    const [reading,meaning] = phraseSupport(item[kind],language);
    const roman = document.createElement('p');
    roman.textContent = reading;
    const translation = document.createElement('p');
    translation.textContent = meaning;
    const listen = document.createElement('button');
    listen.textContent = '▶ Listen';
    listen.onclick = () => speak(kind,1,item,el('preview-status'));
    const slow = document.createElement('button');
    slow.textContent = 'Slow';
    slow.onclick = () => speak(kind,0.75,item,el('preview-status'));
    const controls = document.createElement('div');
    controls.className = 'actions';
    controls.append(listen,slow);
    card.append(title,phrase,roman,translation,controls);
    return card;
  }));
}

el('try-scene').onclick = () => { preview(false); el('listen').focus(); };
el('review-phrases').onclick = () => { preview(true); el('try-scene').focus(); };

el('show-choices').onclick = () => {
  choosing = true;
  el('recall').hidden = true;
  el('choices').hidden = false;
  el('reveal-meanings').hidden = false;
  el('tea-cup').hidden = el('coffee-cup').hidden = exercises[step].id !== 'tea';
  el('choices').children[0]?.focus();
};

el('reveal-meanings').onclick = () => {
  meanings = true;
  assisted = true;
  el('reveal-meanings').hidden = true;
  refreshSupport();
  el('choices').children[0]?.focus();
};

function render() {
  epoch++;
  clearRecording();
  stopModel();
  const item = exercises[step];
  assisted = accepted = meanings = false;
  choosing = style === 'challenge';
  readings = style === 'guided';
  el('progress').max = exercises.length;
  el('progress').value = step;
  el('progress-label').textContent = step + ' of ' + exercises.length + ' complete';
  el('scene').hidden = !item;
  el('complete').hidden = !!item;
  el('tea-cup').hidden = el('coffee-cup').hidden = item?.id !== 'tea';
  if (!item) {
    el('completion').textContent = active.id === 'review' ? 'You revisited '+ exercises.length +' exercises.' : 'You finished '+active.title.toLowerCase()+'.';
    return;
  }
  const setting = missions.find(mission=>mission.steps.includes(item));
  el('scene-art').src = setting.image;
  el('scene-art').alt = setting.alt;
  el('instruction').textContent = item.instruction || ({greeting:'Return your guest’s greeting.',coffee:'Offer your guest coffee.',tea:'Choose what your guest asks for.',thanks:'Reply when your guest thanks you.'})[item.id];
  el('prompt-reading').textContent = transliteration[item.id][0];
  el('reply-reading').textContent = transliteration[item.id][1];
  el('prompt-reading').hidden = el('reply-reading').hidden = !readings;
  el('prompt-meaning').hidden = style !== 'guided';
  el('reading').hidden = style === 'guided';
  el('review-phrases').hidden = style !== 'guided';
  el('reading').setAttribute('aria-pressed',String(readings));
  el('reading').textContent = readings ? 'Hide pronunciation' : 'Show pronunciation';
  el('location').textContent = item.visual;
  el('step-title').textContent = item.title;
  el('prompt').textContent = item.prompt;
  el('hint').textContent = item.hint[language];
  el('hint').hidden = true;
  el('hint-button').setAttribute('aria-expanded','false');
  el('hint-button').textContent = 'Show hint';
  el('reply').textContent = item.reply;
  el('next').disabled = true;
  el('voice').hidden = true;
  el('choice-status').textContent = '';
  el('recall-instruction').textContent = item.id === 'tea'
    ? 'Try to recall the Arabic word for the drink before checking the choices.'
    : 'Try to say the reply from memory before checking the choices.';
  el('recall').hidden = choosing;
  el('choices').hidden = !choosing;
  el('reveal-meanings').hidden = !choosing;
  const options = [...item.options];
  for (let index=options.length-1; index>0; index--) {
    const swap = Math.floor(Math.random()*(index+1));
    [options[index],options[swap]] = [options[swap],options[index]];
  }
  el('choices').replaceChildren(...options.map(option => {
    const button = document.createElement('button');
    button.dataset.phrase = option;
    const arabic = document.createElement('span');
    arabic.textContent = option;
    arabic.lang = 'ar';
    arabic.dir = 'rtl';
    arabic.className = 'arabic';
    const roman = document.createElement('span');
    roman.className = 'choice-reading';
    const meaning = document.createElement('span');
    meaning.className = 'choice-meaning';
    button.append(arabic,roman,meaning);
    button.setAttribute('aria-pressed','false');
    button.onclick = () => {
      const correct = option === item.reply;
      el('choice-status').textContent = correct ? text[language].correct : text[language].incorrect;
      if (!correct) { assisted = true; return; }
      accepted = true;
      el('reveal-meanings').hidden = true;
      refreshSupport();
      for (const choice of el('choices').children) choice.disabled = true;
      button.setAttribute('aria-pressed','true');
      el('tea-cup').hidden = el('coffee-cup').hidden = true;
      el('voice').hidden = false;
      el('next').disabled = false;
    };
    return button;
  }));
  preview(style === 'guided');
  if (!previewing) refreshSupport();
}

function speak(kind, rate = 1, item = exercises[step], status = kind === 'reply' ? el('voice-status') : el('choice-status')) {
  if (!item) return;
  stopModel();
  const request = audioRequest;
  const clip = item.id + '-' + kind;
  const report = message => {
    if (request === audioRequest) status.textContent = message;
  };

  if (bundled.has(clip)) {
    const audio = new Audio('/audio/' + clip + '.mp3');
    modelAudio = audio;
    audio.playbackRate = rate;
    audio.addEventListener('error',() => report('This recording could not load. Refresh and try again.'));
    audio.play().catch(() => report('The recording did not start. Check that the tab is unmuted and try again.'));
    return;
  }

  const selected = voiceSelect.value;
  const arabic = listArabicVoices();
  const voice = arabic.find(item => item.voiceURI === selected)
    || arabic.find(item => /^ar[-_]sa$/i.test(item.lang));
  if (!voice) {
    const message = arabic.length
      ? 'No Saudi voice detected. Choose an available Arabic preview voice under Audio settings.'
      : 'No Arabic voice detected. Open Audio settings for help installing a Saudi Arabic voice.';
    audioStatus.textContent = message;
    report(message);
    return;
  }

  const utterance = new SpeechSynthesisUtterance(item[kind]);
  utterance.voice = voice;
  utterance.lang = voice.lang;
  utterance.rate = rate;
  utterance.onstart = () => report(/^ar[-_]sa$/i.test(voice.lang)
    ? 'Playing your device’s synthetic Saudi Arabic voice.'
    : 'Playing a synthetic Arabic preview in ' + voice.lang + '.');
  utterance.onerror = event => {
    if (!['interrupted','canceled'].includes(event.error)) report('Your device could not play the voice. Check Audio settings and try again.');
  };
  synth.speak(utterance);
}

el('audio-test').onclick = () => speak('prompt',1,lesson[0],audioStatus);

for (const [id,word] of [['tea-cup','شَاي'],['coffee-cup','قَهْوَة']]) {
  el(id).onclick = () => {
    [...el('choices').children].find(button=>button.dataset.phrase===word)?.click();
    el('choice-status').scrollIntoView({block:'nearest'});
  };
}

el('listen').onclick = () => speak('prompt');
el('slow').onclick = () => speak('prompt',0.75);
el('model').onclick = () => speak('reply');
el('model-slow').onclick = () => speak('reply',0.75);
el('hint-button').onclick = () => {
  const hint = el('hint');
  hint.hidden = !hint.hidden;
  if (!hint.hidden && !accepted) assisted = true;
  el('hint-button').setAttribute('aria-expanded',String(!hint.hidden));
  el('hint-button').textContent = hint.hidden ? 'Show hint' : 'Hide hint';
};
el('reading').onclick = () => {
  readings = !readings;
  if (readings && !accepted) assisted = true;
  el('prompt-reading').hidden = el('reply-reading').hidden = !readings;
  el('reading').textContent = readings ? 'Hide pronunciation' : 'Show pronunciation';
  el('reading').setAttribute('aria-pressed',String(readings));
  refreshSupport();
};
el('next').onclick = () => {
  if (!accepted) return;
  progress = finishExercise(progress,exercises[step].id,assisted);
  persist();
  step++;
  render();
  (exercises[step] ? el('step-title') : el('complete').querySelector('h2')).focus();
};
el('restart').onclick = () => start(active,false,exercises);
el('review').onclick = startReview;
el('phrasebook-open').onclick = () => showPhrases();
for (const button of [...document.querySelectorAll('[data-home]'),el('finish')]) button.onclick = () => {
  renderDashboard();
  el('continue').focus();
};
el('discard').onclick = clearRecording;
window.addEventListener('pagehide',() => { epoch++; clearRecording(); });

el('record').onclick = async () => {
  const current = ++epoch;
  clearRecording();
  el('record').disabled = true;
  try {
    if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) throw Error();
    const mic = await navigator.mediaDevices.getUserMedia({audio:true});
    if (current !== epoch) { mic.getTracks().forEach(track=>track.stop()); return; }
    stream = mic;
    const take = new MediaRecorder(mic);
    const chunks = [];
    recorder = take;
    take.ondataavailable = event => { if (event.data.size) chunks.push(event.data); };
    take.onstop = () => {
      clearTimeout(timer);
      mic.getTracks().forEach(track => track.stop());
      if (current !== epoch || recorder !== take) return;
      recorder = stream = null;
      el('record').disabled = false;
      el('stop').disabled = true;
      if (!chunks.length) { el('voice-status').textContent = text[language].uncertain; return; }
      recording = new Blob(chunks,{type:take.mimeType});
      playbackURL = URL.createObjectURL(recording);
      el('playback').src = playbackURL;
      el('playback').hidden = false;
      el('assess').disabled = el('discard').disabled = false;
      el('voice-status').textContent = text[language].replay;
    };
    take.onerror = () => {
      if (current !== epoch) return;
      clearRecording();
      el('voice-status').textContent = 'Recording failed. Check your microphone and try again.';
    };
    take.start();
    el('stop').disabled = false;
    el('voice-status').textContent = 'Recording…';
    timer = setTimeout(() => { if (take.state === 'recording') take.stop(); },10000);
  } catch {
    if (current !== epoch) return;
    clearRecording();
    el('voice-status').textContent = 'Microphone unavailable. Allow access on HTTPS or localhost and try again.';
  }
};
el('stop').onclick = () => { if (recorder?.state === 'recording') recorder.stop(); };

async function toWav(blob) {
  const context = new AudioContext();
  let decoded;
  try { decoded = await context.decodeAudioData(await blob.arrayBuffer()); }
  finally { await context.close(); }
  if (decoded.duration < 0.25 || decoded.duration > 11) throw Error();
  const offline = new OfflineAudioContext(1,Math.ceil(decoded.duration * 16000),16000);
  const source = offline.createBufferSource();
  source.buffer = decoded;
  source.connect(offline.destination);
  source.start();
  const samples = (await offline.startRendering()).getChannelData(0);
  const buffer = new ArrayBuffer(44 + samples.length * 2);
  const view = new DataView(buffer);
  const ascii = (offset, word) => [...word].forEach((char,index) => view.setUint8(offset+index,char.charCodeAt(0)));
  ascii(0,'RIFF'); view.setUint32(4,buffer.byteLength-8,true); ascii(8,'WAVE'); ascii(12,'fmt ');
  view.setUint32(16,16,true); view.setUint16(20,1,true); view.setUint16(22,1,true);
  view.setUint32(24,16000,true); view.setUint32(28,32000,true);
  view.setUint16(32,2,true); view.setUint16(34,16,true);
  ascii(36,'data'); view.setUint32(40,samples.length*2,true);
  samples.forEach((sample,index) => view.setInt16(44+index*2,Math.max(-32768,Math.min(32767,Math.round(sample*32768))),true));
  return buffer;
}

el('assess').onclick = async () => {
  const take = recording, current = epoch;
  if (!take) return;
  const controller = new AbortController();
  pending = controller;
  el('assess').disabled = true;
  el('feedback').replaceChildren();
  el('voice-status').textContent = 'Checking your take…';
  try {
    const body = await toWav(take);
    if (take !== recording || current !== epoch) return;
    const response = await fetch('/api/assess?step='+encodeURIComponent(exercises[step].id),{
      method:'POST', headers:{'Content-Type':'audio/wav','X-Studio-Speech-Code':el('speech-code').value}, body, signal:controller.signal
    });
    const result = await response.json();
    if (take !== recording || current !== epoch) return;
    if (response.status === 503) { el('voice-status').textContent = text[language].replay; return; }
    if (response.status === 403) { el('voice-status').textContent = 'Enter the speech feedback code to send this recording.'; return; }
    if (!response.ok || result.status !== 'scored') throw Error();
    el('voice-status').textContent = text[language].practice;
    el('feedback').textContent = 'Practice scores · Accuracy ' + result.accuracy + '/100 · Fluency ' + result.fluency + '/100';
  } catch {
    if (take === recording && current === epoch) el('voice-status').textContent = text[language].uncertain;
  } finally {
    if (take === recording && current === epoch) el('assess').disabled = false;
    if (pending === controller) pending = null;
  }
};
renderDashboard();
