const rows = [
  { id: 'R-101', status: 'new' },
  { id: 'R-102', status: 'active' },
  { id: 'R-103', status: 'resolved' },
  { id: 'R-104', status: 'new' }
];
const next = rows.map(ticket =>
  ticket.id === 'R-101'
    ? { ...ticket, status: 'active' }
    : ticket
);
const unresolved = next.filter(
  ticket => ticket.status !== 'resolved'
);
console.log(unresolved.length);
console.log(next.filter(t => t.status !== 'resolved').length);
console.log(rows[0].status, next[0].status, rows[1] === next[1]);
