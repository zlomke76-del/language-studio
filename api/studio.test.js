import {test} from 'node:test';
import assert from 'node:assert/strict';
import {Readable} from 'node:stream';
import {home,lesson,meaning,missions,text,transliteration} from '../public/lesson.js';
import {finishExercise,restoreProgress} from '../public/progress.js';
import assess from '../api/assess.js';

test('each scene has a unique target option and all three hint languages', () => {
  assert.equal(new Set(lesson.map(step=>step.id)).size,8);
  for(const step of lesson) {
    assert.equal(transliteration[step.id].length,2);
    assert.equal(step.options.filter(option=>option===step.reply).length,1);
    for(const language of ['en','ru','tk']) {
      assert.ok(step.hint[language]);
      assert.ok(meaning[step.id][language]);
      assert.ok(text[language].uncertain);
    }
  }
});

test('legacy progress maps to the home mission and guided practice clears after an independent reply',()=>{
  assert.equal(missions.flatMap(mission=>mission.steps).length,lesson.length);
  const prior=restoreProgress({step:40});
  assert.deepEqual(prior.completed,home.map(item=>item.id));
  const guided=finishExercise(prior,'cafe-order',true);
  assert.deepEqual(guided.review,['cafe-order']);
  assert.equal(guided.completed.length,5);
  assert.deepEqual(finishExercise(guided,'cafe-order',false).review,[]);
  assert.deepEqual(restoreProgress({completed:['cafe-order','unknown','cafe-order']}).completed,['cafe-order']);
});

function wav() {
  const audio=Buffer.alloc(10044);
  audio.write('RIFF',0); audio.writeUInt32LE(audio.length-8,4); audio.write('WAVEfmt ',8);
  audio.writeUInt32LE(16,16); audio.writeUInt16LE(1,20); audio.writeUInt16LE(1,22);
  audio.writeUInt32LE(16000,24); audio.writeUInt32LE(32000,28);
  audio.writeUInt16LE(2,32); audio.writeUInt16LE(16,34); audio.write('data',36);
  audio.writeUInt32LE(audio.length-44,40);
  return audio;
}
async function run(code='fixture-code', audio=wav()) {
  const req=Object.assign(Readable.from([audio]),{
    method:'POST',url:'/api/assess?step=greeting',headers:{'content-type':'audio/wav','x-studio-speech-code':code}
  });
  const response={writeHead(status){this.status=status;},end(body){this.body=JSON.parse(body);}};
  await assess(req,response);
  return {status:response.status,body:response.body};
}

test('speech assessment requires configuration and a valid code, then uses a pinned Saudi reference',async t=>{
  const names=['AZURE_SPEECH_KEY','AZURE_SPEECH_REGION','STUDIO_SPEECH_CODE'];
  const prior=names.map(name=>process.env[name]);
  const originalFetch=globalThis.fetch;
  t.after(()=>{
    globalThis.fetch=originalFetch;
    names.forEach((name,index)=>{ if(prior[index]===undefined) delete process.env[name]; else process.env[name]=prior[index]; });
  });
  delete process.env.AZURE_SPEECH_KEY;
  assert.equal((await run()).status,503);
  Object.assign(process.env,{AZURE_SPEECH_KEY:'fixture',AZURE_SPEECH_REGION:'example',STUDIO_SPEECH_CODE:'fixture-code'});
  globalThis.fetch=()=>{throw Error('Unexpected remote call');};
  assert.equal((await run('incorrect')).status,403);
  assert.equal((await run('fixture-code',Buffer.from('invalid'))).status,400);
  let confidence=.9, checked=false;
  globalThis.fetch=async (url,request)=>{
    assert.equal(new URL(url).searchParams.get('language'),'ar-SA');
    const config=JSON.parse(Buffer.from(request.headers['Pronunciation-Assessment'],'base64'));
    assert.equal(config.ReferenceText,lesson[0].reply);
    assert.equal(request.body.readUInt32LE(24),16000);
    checked=true;
    return Response.json({RecognitionStatus:'Success',NBest:[{Confidence:confidence,AccuracyScore:76,FluencyScore:81}]});
  };
  assert.deepEqual(await run(),{status:200,body:{status:'scored',accuracy:76,fluency:81}});
  assert.ok(checked);
  confidence=.2;
  assert.deepEqual(await run(),{status:200,body:{status:'ungraded'}});
});
