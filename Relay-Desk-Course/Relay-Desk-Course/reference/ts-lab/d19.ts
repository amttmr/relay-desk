type Row = {status:'new'|'active'; version:number};
type Result = {ok:true; row:Row} | {ok:false; error:'busy'};
function take(t:Row):Result {
  if (t.status !== 'new') return {ok:false,error:'busy'};
  return {ok:true,row:{status:'active', version:t.version+1}};
}
const r = take({status:'new',version:1});
if (r.ok) console.log(r.row.version, take(r.row).ok);
