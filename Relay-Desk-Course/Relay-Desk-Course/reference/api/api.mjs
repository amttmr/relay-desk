import {createServer} from 'node:http';
import {pathToFileURL} from 'node:url';

const people = {Mira:'agent', Leo:'lead', Tess:'viewer'};
const statuses = ['new','active','resolved'];
const initial = [
  ['Printer offline','high','new',null],
  ['VPN disconnects','normal','active','Mira'],
  ['Monitor flickers','normal','resolved','Leo'],
  ['Wi-Fi drops','high','new',null]
];
const clean = x => typeof x === 'string' ? x.trim() : '';
const reject = (status,code) => { throw Object.assign(new Error(code),{status,code}); };
function fields(body) {
  const title = clean(body.title), priority = body.priority;
  if (title.length < 5 || title.length > 80 || !['normal','high'].includes(priority))
    reject(422,'invalid_fields');
  if (!Array.isArray(body.tags) || body.tags.length > 3) reject(422,'invalid_tags');
  const tags = body.tags.map(tag => clean(tag).toLowerCase());
  if (tags.some(tag => !tag || tag.length > 20) || new Set(tags).size !== tags.length)
    reject(422,'invalid_tags');
  return {title,priority,tags};
}
async function readBody(req) {
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    if ((size += chunk.length) > 16384) reject(413,'too_large');
    chunks.push(chunk);
  }
  let value;
  try { value = JSON.parse(Buffer.concat(chunks).toString()); }
  catch { reject(400,'invalid_json'); }
  if (!value || typeof value !== 'object' || Array.isArray(value)) reject(400,'object_required');
  return value;
}
export function makeServer() {
  let rev = 0, nextId = 105;
  const rows = initial.map(([title,priority,status,owner],i) => ({
    id:'R-'+(101+i),title,priority,status,owner,version:1,tags:[],
    note: i === 2 ? 'Replaced cable' : null,
    createdAt:new Date(Date.UTC(2026,0,5,9,i*5)).toISOString()
  }));
  const requests = new Map(), streams = new Set();
  function notify(t) {
    const hint = {id:t.id,version:t.version,rev:++rev};
    for (const stream of streams)
      stream.write('id: '+rev+'\ndata: '+JSON.stringify(hint)+'\n\n');
  }
  return createServer(async (req,res) => {
    const send = (status,value,extra={}) => {
      res.writeHead(status,{'Content-Type':'application/json','Cache-Control':'no-store',...extra});
      res.end(JSON.stringify(value));
    };
    try {
      const {pathname:path, searchParams:p} = new URL(req.url,'http://localhost');
      const method = req.method, actor = req.headers['x-demo-user'] ?? 'Mira';
      if (!Object.hasOwn(people,actor)) reject(401,'unknown_user');
      const role = people[actor];
      const counts = () => Object.fromEntries(statuses.map(s => [s,rows.filter(t=>t.status===s).length]));
      if (method === 'GET' && path === '/api/events') {
        res.writeHead(200,{'Content-Type':'text/event-stream','Cache-Control':'no-store'});
        res.write('retry: 2000\n: connected\n\n');
        streams.add(res);
        const keepAlive = setInterval(() => res.write(': heartbeat\n\n'),15000);
        res.on('close',() => {clearInterval(keepAlive); streams.delete(res);});
        return;
      }
      if (method === 'GET' && path === '/api/reports') {
        if (role !== 'lead') reject(403,'lead_only');
        return send(200,{counts:counts(),rev});
      }
      const list = path === '/api/tickets';
      const id = path.match(/^\/api\/tickets\/(R-\d+)$/)?.[1];
      if (!list && !id) reject(404,'not_found');
      if (method === 'GET' && list) {
        const q = clean(p.get('q')).toLowerCase(), status = p.get('status') || 'all';
        const page = Number(p.get('page') ?? 1), size = Number(p.get('size') ?? 20);
        if (!['all',...statuses].includes(status) || !Number.isSafeInteger(page) || page < 1 ||
            !Number.isSafeInteger(size) || size < 1 || size > 100) reject(400,'bad_query');
        const visible = rows.filter(t => t.title.toLowerCase().includes(q) &&
          (status === 'all' || t.status === status));
        const start = (page-1)*size;
        return send(200,{items:visible.slice(start,start+size),total:visible.length,counts:counts(),rev});
      }
      if (method === 'GET') {
        const row = rows.find(t => t.id === id);
        if (!row) reject(404,'not_found');
        return send(200,row,{ETag:'"'+row.version+'"'});
      }
      if (!(list ? method === 'POST' : method === 'PATCH')) reject(405,'method');
      if (role === 'viewer') reject(403,'read_only');
      const input = await readBody(req);
      // After the last await the check and replacement run together in this process.
      if (list) {
        const key = clean(req.headers['idempotency-key']);
        if (!key || key.length > 128) reject(400,'key_required');
        const body = fields(input), hash = JSON.stringify(body), index = actor+'/'+key;
        const prior = requests.get(index);
        if (prior) {
          if (prior.hash !== hash) reject(409,'key_reused');
          return send(200,prior.row,{ETag:'"1"'});
        }
        const row = {...body,id:'R-'+nextId++,version:1,status:'new',owner:null,
          note:null,createdAt:new Date().toISOString()};
        rows.push(row);
        requests.set(index,{hash,row});
        notify(row);
        return send(201,row,{ETag:'"1"',Location:'/api/tickets/'+row.id});
      }
      const i = rows.findIndex(t => t.id === id), old = rows[i];
      if (!old) reject(404,'not_found');
      if (!req.headers['if-match']) reject(428,'version_required');
      if (req.headers['if-match'] !== '"'+old.version+'"') reject(412,'stale');
      const row = {...old,version:old.version+1};
      const allowed = role === 'lead' || old.owner === actor;
      switch (input.action) {
        case 'take':
          if (old.status !== 'new') reject(409,'transition');
          row.status = 'active'; row.owner = actor; break;
        case 'resolve':
          if (old.status !== 'active') reject(409,'transition');
          if (!allowed) reject(403,'owner_only');
          row.note = clean(input.note);
          if (row.note.length < 5 || row.note.length > 240) reject(422,'invalid_note');
          row.status = 'resolved'; break;
        case 'reopen':
          if (old.status !== 'resolved') reject(409,'transition');
          if (!allowed) reject(403,'owner_only');
          row.status = 'active'; row.note = null; break;
        case 'edit':
          if (old.status === 'resolved') reject(409,'transition');
          if (old.status !== 'new' && !allowed) reject(403,'owner_only');
          Object.assign(row,fields(input)); break;
        default: reject(422,'unknown_action');
      }
      rows[i] = row;
      notify(row);
      send(200,row,{ETag:'"'+row.version+'"'});
    } catch (e) {
      send(e.status ?? 500,{code:e.status ? e.code : 'internal'});
    }
  });
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href)
  makeServer().listen(4300,'127.0.0.1',()=>console.log('Relay API on http://127.0.0.1:4300/api/tickets'));
