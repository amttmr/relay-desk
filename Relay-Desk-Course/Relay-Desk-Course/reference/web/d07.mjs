function validTitle(value) {
  if (typeof value !== 'string') return false;
  const n = value.trim().length;
  return n >= 5 && n <= 80;
}
console.log([null, ' VPN ', 'Paper'].map(validTitle));
