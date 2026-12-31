function validUsername(input) {
    if(input === null || typeof input !== 'string')
     return false;

input = input.trim();
    const n = input.length;
    return n >= 3 && n <= 15;

}


console.log(validUsername(null));
console.log(validUsername(' AB '));
console.log(validUsername('John'));
console.log(validUsername('  Angular  '));
console.log(validUsername('A'.repeat(16)));