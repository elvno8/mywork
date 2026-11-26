let s = 'hello';
let n = 10;
let b = true;
let u = undefined;
let nul = null;
let sym = Symbol('symbol');
let bg = 100n;

console.log(typeof s);
console.log(typeof n);
console.log(typeof b);
console.log(typeof u);
console.log(typeof nul);  //object
console.log(typeof bg);
console.log(typeof sym);
console.log(typeof bg);

let obj={};
let arr=[];
let fn=function() {};
let date=new Date();



console.log(typeof arr);
console.log(typeof fn);
console.log(typeof {});
console.log(typeof new Date());
