const rows = [{id:'R-101', status:'new'}, {id:'R-103', status:'resolved'}];
const next = rows.map(t => t.id === 'R-101' ? {...t, status:'active'} : t);
console.log(next.filter(t => t.status !== 'resolved').length);
console.log(rows[0].status, next[0].status, rows[1] === next[1]);
