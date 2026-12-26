import {test} from 'node:test';
import assert from 'node:assert/strict';
import {makeServer} from './api.mjs';

async function start(t) {
  const server = makeServer();
  await new Promise(resolve => server.listen(0,'127.0.0.1',resolve));
  t.after(() => {server.closeAllConnections(); server.close();});
  const url = 'http://127.0.0.1:'+server.address().port+'/api/';
  return async (path='tickets',method='GET',body,headers={}) => {
    const r = await fetch(url+path,{method,headers:{'Content-Type':'application/json',...headers},
      body:JSON.stringify(body),signal:AbortSignal.timeout(4000)});
    if (path === 'events') return r.body.getReader();
    return {status:r.status, tag:r.headers.get('etag'), body:await r.json()};
  };
}
test('queue, filter, paging and errors', async t => {
  const call = await start(t);
  const all = (await call()).body;
  assert.deepEqual(all.counts,{new:2,active:1,resolved:1});
  assert.equal(all.total,4);
  assert.equal((await call('tickets?q=vpN')).body.items[0].id,'R-102');
  assert.equal((await call('tickets?size=1&page=2')).body.items[0].id,'R-102');
  assert.equal((await call('tickets?size=0')).status,400);
  assert.equal((await call('tickets/R-999')).status,404);
  assert.equal((await call('tickets/R-101')).tag,'"1"');
});
test('simulated permissions',async t=>{
  const call=await start(t);
  assert.equal((await call('reports')).status,403);
  assert.equal((await call('reports','GET',undefined,{'X-Demo-User':'Leo'})).status,200);
  assert.equal((await call('tickets','GET',undefined,{'X-Demo-User':'??'})).status,401);
  assert.equal((await call('tickets','POST',{}, {'X-Demo-User':'Tess'})).status,403);
  assert.equal((await call('tickets/R-103','PATCH',{action:'reopen'},{'If-Match':'"1"'})).status,403);
});
test('create validates, deduplicates and broadcasts once',async t=>{
  const call=await start(t), reader=await call('events'), decoder=new TextDecoder();
  const input={title:' Paper jam ',priority:'normal',tags:[' Print ']};
  const create=body=>call('tickets','POST', body,{'Idempotency-Key':'one'});
  assert.equal((await create({...input,title:'   '})).status,422);
  assert.equal((await create({...input,tags:['Hi','hi']})).status,422);
  const a=await create(input), b=await create(input);
  assert.equal(a.status,201); assert.equal(b.status,200);
  assert.equal(a.body.id,'R-105'); assert.deepEqual(a.body,b.body);
  assert.deepEqual(a.body.tags,['print']); assert.equal(a.body.title,'Paper jam');
  assert.equal((await create({...input,title:'Another'})).status,409);
  let stream='';
  while (!stream.includes('data: ')) {
    const {done,value}=await reader.read();
    assert.equal(done,false);
    stream+=decoder.decode(value);
  }
  assert.match(stream,/data: {"id":"R-105","version":1,"rev":1}/);
  await reader.cancel();
  assert.equal((await call()).body.rev,1);
});
test('two writers, one winner, version checks and recovery',async t=>{
  const call=await start(t);
  const change=(v,action,note)=>call('tickets/R-101','PATCH',{action,note},{'If-Match':'"'+v+'"'});
  assert.equal((await call('tickets/R-101','PATCH',{action:'take'})).status,428);
  const pair=await Promise.all([change(1,'take'),change(1,'take')]);
  assert.deepEqual(pair.map(x=>x.status).sort(),[200,412]);
  assert.equal((await change(2,'take')).status,409);
  assert.equal((await change(2,'resolve','  ')).status,422);
  assert.equal((await change(2,'resolve','Replaced cable')).tag,'"3"');
  assert.equal((await change(3,'reopen')).body.note,null);
  const edit=await call('tickets/R-101','PATCH',{action:'edit',title:'Updated title',priority:'high',
    tags:[],owner:'Leo',version:75},{'If-Match':'"4"'});
  assert.equal(edit.body.version,5); assert.equal(edit.body.owner,'Mira');
  assert.equal((await call()).body.rev,4);
});
