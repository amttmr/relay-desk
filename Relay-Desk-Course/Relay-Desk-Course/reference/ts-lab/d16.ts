interface Row { id:string; title:string; priority:'high'|'normal'; version:number }
type Create = Omit<Row, 'id'|'version'>;
type Patch = Partial<Pick<Row, 'title'|'priority'>>;
const input = {title:'Paper jam',priority:'high'} satisfies Create;
const edit: Patch = {priority:'normal'};
console.log({...input, ...edit});
