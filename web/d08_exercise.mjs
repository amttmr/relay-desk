const tickets = [
  { id: 'R-101', status: 'new' },
  { id: 'R-102', status: 'active' },
  { id: 'R-103', status: 'resolved' },
  { id: 'R-104', status: 'new' }
];


console.log(tickets.map(ticket => ticket.id));
console.log(tickets.filter(ticket => ticket.status == 'new').map(ticket => ticket) );
console.log(tickets.filter(ticket => ticket.status == 'resolved').length);
const immutable = tickets.map(ticket => ticket.id == 'R-104' ? {...ticket, status:'active'} : ticket);
console.log(immutable);
console.log(tickets);

const count = tickets.reduce((acc, ticket) => {
  acc[ticket.status]++;
  return acc;
}, {
    new: 0,
    active: 0,
    resolved: 0 
});
console.log(count);
const totalLength = Object.values(count).reduce((acc, length) => acc + length, 0);
console.log(totalLength);

const updated = tickets.map(ticket => {
  if (ticket.id === 'R-101') {
    ticket.status = 'active';
  }

  return ticket;
});

console.log(tickets[0].status);
console.log(updated[0].status);
