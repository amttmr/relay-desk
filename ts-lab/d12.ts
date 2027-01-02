interface Row {
  readonly id: string;
  owner?: { name: string } | null;
}

function person(row: Row): string {
  return row.owner?.name ?? 'Unassigned';
}

const ticket: Row = { id: 'R-101' };
const assigned: Row = { id: 'R-102', owner: { name: 'Mira' } };
const noOwner: Row = { id: 'R-103', owner: null };
const blankName: Row = { id: 'R-104', owner: { name: '' } };

console.log(person(ticket), person(assigned));
console.log(person(noOwner));
console.log(JSON.stringify(person(blankName)));
