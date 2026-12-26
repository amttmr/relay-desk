const codes = [200,200,412,503,200];
const failures = codes.filter(n => n >= 500).length;
console.log(failures / codes.length, codes.filter(n => n === 412).length);
