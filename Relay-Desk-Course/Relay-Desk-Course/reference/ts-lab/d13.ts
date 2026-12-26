type Status = 'new' | 'active' | 'resolved';
function action(s: Status): string {
  switch (s) {
    case 'new': return 'Take';
    case 'active': return 'Resolve';
    case 'resolved': return 'Reopen';
    default: { const impossible: never = s; return impossible; }
  }
}
console.log(action('active'));
