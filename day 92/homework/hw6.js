// 6)let a = 45;
// let b = 78;
// let c = 32;

// Math.max-ის გარეშე, მხოლოდ nested ternary-ის გამოყენებით იპოვე უდიდესი რიცხვი.


let a = 45;
let b = 78;
let c = 32;

let result = a > b
    ? (a > c ? a : c)
    : (b > c ? b : c);

console.log(result);