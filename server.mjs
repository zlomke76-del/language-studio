import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {resolve,extname,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
import assess from './api/assess.js';

const root = fileURLToPath(new URL('./public',import.meta.url));
const types = {'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.png':'image/png','.mp3':'audio/mpeg'};
const server = createServer(async (req,res) => {
  try {
    const path = decodeURIComponent(new URL(req.url,'http://localhost').pathname);
    if (path === '/api/assess') return await assess(req,res);
    const file = resolve(root,'.'+(path === '/' ? '/index.html' : path));
    if (!['GET','HEAD'].includes(req.method) || !file.startsWith(root+sep) || !types[extname(file)]) {
      res.writeHead(404).end(); return;
    }
    const bytes = await readFile(file);
    res.writeHead(200,{'Content-Type':types[extname(file)],'Referrer-Policy':'no-referrer','X-Content-Type-Options':'nosniff'});
    res.end(req.method === 'HEAD' ? undefined : bytes);
  } catch { res.writeHead(404).end(); }
});
server.listen(Number(process.env.PORT || 4173),'127.0.0.1',() => console.log('Jema’s Arabic Studio · http://127.0.0.1:'+server.address().port));
