import {hasId} from './guard.js';
const value: unknown = JSON.parse('{"id":"R-101"}');
console.log(hasId(value) ? value.id : 'Rejected');
