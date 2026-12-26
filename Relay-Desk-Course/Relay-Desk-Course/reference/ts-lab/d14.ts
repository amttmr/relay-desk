function findById<T extends {id:string}>(items: readonly T[], id:string): T | undefined {
  return items.find(item => item.id === id);
}
const items = [{id:'R-101', priority:'high'}];
console.log(findById(items,'R-101')?.priority, findById(items,'R-999') ?? 'Missing');
