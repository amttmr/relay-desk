console.log('click');
setTimeout(() => console.log('timer'), 0);
Promise.resolve().then(() => console.log('saved'));
console.log('handler returned');
