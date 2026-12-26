type Priority = 'normal' | 'high';
const rank = (p:Priority) => p === 'high' ? 0 : 1;
// @ts-expect-error deliberately invalid priority, checked but never executed
if (false) rank('urgent');
if (rank('high') >= rank('normal')) throw Error('wrong order');
console.log('Priority order OK');
