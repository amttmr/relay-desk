const states = ['new','active','resolved'] as const;
type State = typeof states[number];
type Labels = { [K in State]: string };
type Item<T> = T extends readonly (infer U)[] ? U : never;
const labels: Labels = {new:'New',active:'Active',resolved:'Resolved'};
const value: Item<Awaited<Promise<typeof states>>> = 'active';
console.log(labels[value]);
