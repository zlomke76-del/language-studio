import {readdir,writeFile} from 'node:fs/promises';
import {lesson} from '../public/lesson.js';

const directory = new URL('../public/audio/',import.meta.url);
const expected = new Set(lesson.flatMap(({id})=>[id+'-prompt.mp3',id+'-reply.mp3']));
const names = await readdir(directory).catch(error=>{
  if (error.code === 'ENOENT') return [];
  throw error;
});
const recordings = names.filter(name=>expected.has(name)).sort().map(name=>name.slice(0,-4));
await writeFile(new URL('../public/audio-index.js',import.meta.url),
  '// Update with npm run index:audio when lesson recordings are added.\nexport const recordings = '+JSON.stringify(recordings)+';\n');
console.log(recordings.length+' of '+expected.size+' lesson audio clips indexed.');
