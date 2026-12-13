import {lesson, text} from './lesson.js';

const el = id => document.getElementById(id);
const key = 'jema-arabic-v1';
let saved = {};
try { saved = JSON.parse(localStorage.getItem(key)) || {}; } catch {}
let step = Number.isInteger(saved.step) ? Math.min(Math.max(saved.step,0),lesson.length) : 0;
let language = Object.hasOwn(text,saved.language) ? saved.language : 'en';
let epoch = 0, recorder, stream, recording, playbackURL, timer, pending, modelAudio;
const persist = () => { try { localStorage.setItem(key,JSON.stringify({step,language})); } catch {} };

el('language').value = language;
el('language').onchange = event => {
  language = event.target.value;
  if (lesson[step]) el('hint').textContent = lesson[step].hint[language];
  persist();
};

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

function render() {
  epoch++;
  clearRecording();
  modelAudio?.pause();
  window.speechSynthesis?.cancel();
  const item = lesson[step];
  el('progress').value = step;
  el('progress-label').textContent = step + ' of ' + lesson.length + ' complete';
  el('scene').hidden = !item;
  el('complete').hidden = !!item;
  el('tea-cup').hidden = el('coffee-cup').hidden = item?.id !== 'tea';
  if (!item) return;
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
  el('choices').replaceChildren(...item.options.map(option => {
    const button = document.createElement('button');
    button.textContent = option;
    button.lang = 'ar';
    button.dir = 'rtl';
    button.className = 'arabic';
    button.setAttribute('aria-pressed','false');
    button.onclick = () => {
      const correct = option === item.reply;
      el('choice-status').textContent = correct ? text[language].correct : text[language].incorrect;
      if (!correct) return;
      for (const choice of el('choices').children) choice.disabled = true;
      button.setAttribute('aria-pressed','true');
      el('tea-cup').hidden = el('coffee-cup').hidden = true;
      el('voice').hidden = false;
      el('next').disabled = false;
    };
    return button;
  }));
}

async function speak(kind, rate = 1) {
  const item = lesson[step], current = epoch;
  const status = kind === 'reply' ? el('voice-status') : el('choice-status');
  modelAudio?.pause();
  window.speechSynthesis?.cancel();
  const audio = new Audio('/audio/' + item.id + '-' + kind + '.mp3');
  modelAudio = audio;
  audio.playbackRate = rate;
  try { await audio.play(); return; } catch {}
  if (current !== epoch || modelAudio !== audio) return;
  const synthesis = window.speechSynthesis;
  const voice = synthesis?.getVoices().find(item => item.lang.toLowerCase() === 'ar-sa');
  if (!voice) {
    status.textContent = 'Saudi Arabic playback is unavailable on this device. Read the phrase or use a hint.';
    return;
  }
  const utterance = new SpeechSynthesisUtterance(item[kind]);
  utterance.voice = voice;
  utterance.lang = 'ar-SA';
  utterance.rate = rate;
  status.textContent = 'Playing your device’s synthetic Saudi Arabic voice.';
  synthesis.speak(utterance);
}

for (const [id,optionIndex] of [['tea-cup',2],['coffee-cup',0]]) {
  el(id).onclick = () => {
    el('choices').children[optionIndex]?.click();
    el('choice-status').scrollIntoView({block:'center'});
  };
}

el('listen').onclick = () => speak('prompt');
el('slow').onclick = () => speak('prompt',0.75);
el('model').onclick = () => speak('reply');
el('hint-button').onclick = () => {
  const hint = el('hint');
  hint.hidden = !hint.hidden;
  el('hint-button').setAttribute('aria-expanded',String(!hint.hidden));
  el('hint-button').textContent = hint.hidden ? 'Show hint' : 'Hide hint';
};
el('next').onclick = () => { step++; persist(); render(); (lesson[step] ? el('step-title') : el('complete').querySelector('h2')).scrollIntoView({block:'center'}); };
el('restart').onclick = () => { step = 0; persist(); render(); };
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
    const response = await fetch('/api/assess?step='+encodeURIComponent(lesson[step].id),{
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
render();
