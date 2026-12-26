interface Row { readonly id: string; owner?: { name: string } | null }
function person(row: Row): string {
  return row.owner?.name ?? 'Unassigned';
}
console.log(person({id:'R-101'}), person({id:'R-102', owner:{name:'Mira'}}));
