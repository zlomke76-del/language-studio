import {createHash,timingSafeEqual} from 'node:crypto';
import {lesson} from '../public/lesson.js';

const soundType = 'audio/wav; codecs=audio/pcm; samplerate=16000';
const maxBytes = 352044;

function send(res,status,body) {
  res.writeHead(status,{'Content-Type':'application/json','Cache-Control':'no-store'});
  res.end(JSON.stringify(body));
}

const digest = value => createHash('sha256').update(value).digest();

export default async function assessment(req,res) {
  if (req.method !== 'POST') return send(res,405,{status:'method'});
  const {AZURE_SPEECH_KEY:key, AZURE_SPEECH_REGION:region, STUDIO_SPEECH_CODE:code} = process.env;
  if (!key || !region || !code) return send(res,503,{status:'disabled'});
  const provided = req.headers['x-studio-speech-code'];
  if (typeof provided !== 'string' || !timingSafeEqual(digest(provided),digest(code))) {
    return send(res,403,{status:'code_required'});
  }
  if (!/^[a-z0-9]+$/.test(region)) return send(res,503,{status:'disabled'});
  const step = new URL(req.url,'http://localhost').searchParams.get('step');
  const reference = lesson.find(item=>item.id===step)?.reply;
  if (!reference || req.headers['content-type'] !== 'audio/wav') return send(res,400,{status:'invalid'});
  try {
    const parts = [];
    let total = 0;
    for await (const part of req) {
      total += part.length;
      if (total > maxBytes) return send(res,413,{status:'invalid'});
      parts.push(part);
    }
    const audio = Buffer.concat(parts);
    if (audio.length < 8044 || audio.subarray(0,4).toString() !== 'RIFF' ||
        audio.subarray(8,16).toString() !== 'WAVEfmt ' || audio.readUInt32LE(16) !== 16 ||
        audio.readUInt16LE(20) !== 1 || audio.readUInt16LE(22) !== 1 ||
        audio.readUInt32LE(24) !== 16000 || audio.readUInt16LE(34) !== 16 ||
        audio.subarray(36,40).toString() !== 'data' || audio.readUInt32LE(40) !== audio.length-44) {
      return send(res,400,{status:'invalid'});
    }
    const header = Buffer.from(JSON.stringify({
      ReferenceText:reference,GradingSystem:'HundredMark',Granularity:'Word',Dimension:'Comprehensive',EnableMiscue:true
    })).toString('base64');
    const url = 'https://'+region+'.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1?language=ar-SA&format=detailed';
    const upstream = await fetch(url,{
      method:'POST',redirect:'error',signal:AbortSignal.timeout(12000),
      headers:{'Ocp-Apim-Subscription-Key':key,'Content-Type':soundType,'Pronunciation-Assessment':header,Accept:'application/json'},
      body:audio
    });
    if (!upstream.ok) return send(res,502,{status:'unavailable'});
    const result = await upstream.json();
    const best = result.NBest?.[0];
    const scores = best?.PronunciationAssessment ?? best;
    if (result.RecognitionStatus !== 'Success' || !Number.isFinite(best?.Confidence) || best.Confidence < 0.55 ||
        !Number.isFinite(scores?.AccuracyScore) || !Number.isFinite(scores?.FluencyScore)) {
      return send(res,200,{status:'ungraded'});
    }
    return send(res,200,{status:'scored',accuracy:Math.round(scores.AccuracyScore),fluency:Math.round(scores.FluencyScore)});
  } catch {
    return send(res,502,{status:'unavailable'});
  }
}
