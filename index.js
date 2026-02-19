// import { sum, diff } from './lib.js'
const lib = require('./lib.js');

const fs = require('fs');
// const txt = fs.readFileSync('demo.txt','utf-8');

const t1 = console.log(performance.now());
const txt = fs.readFile('demo.txt', 'utf-8', (err,txt) => {
    console.log(txt);

});
// console.log(txt);

// console.log(sum(4, 5), diff(2, 6));

console.log(lib.sum(4, 5), lib.diff(2, 6));

const t2 = console.log(performance.now());
console.log(t2-t1);
