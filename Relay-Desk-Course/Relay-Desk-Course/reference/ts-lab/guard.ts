export function hasId(x: unknown): x is {id:string} {
  return typeof x === 'object' && x !== null &&
    'id' in x && typeof x.id === 'string' && /^R-[0-9]+$/.test(x.id);
}
