function validTitle(value) {
  if (typeof value !== 'string') return false;
  const n = value.trim().length;
  return n >= 5 && n <= 80;
}

console.log([null, ' VPN ', 'Paper'].map(validTitle));
console.log(validTitle('A'.repeat(4)));
console.log(validTitle('A'.repeat(81)));
console.log(validTitle('A'.repeat(80)));
console.log(validTitle('A'.repeat(5)));