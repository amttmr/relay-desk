const rows = [{status:'new'}, {status:'new'}, {status:'active'}];
const totals = new Map();
for (const {status} of rows) {
  totals.set(status, (totals.get(status) ?? 0) + 1);
}
console.log([...totals], 0 || 20, 0 ?? 20, '1' === 1);
