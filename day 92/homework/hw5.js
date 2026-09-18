// 5)let temperature = 28;

// Nested ternary-ით გამოიტანე:

// 0-ზე ნაკლები → "Freezing"
// 0-10 → "Cold"
// 11-20 → "Cool"
// 21-30 → "Warm"
// 31+ → "Hot"

// 6)let a = 45;
// let b = 78;
// let c = 32;

// Math.max-ის გარეშე, მხოლოდ nested ternary-ის გამოყენებით იპოვე უდიდესი რიცხვი.


let temperature = 28;

let result = temperature < 0 ? "Freezing" :
             temperature <= 10 ? "Cold" :
             temperature <= 20 ? "Cool" :
             temperature <= 30 ? "Warm" :
             "Hot";

console.log(result);