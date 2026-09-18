// let sentence = "JavaScript is very interesting";

// split()-ის გამოყენებით მიიღე:

// ["JavaScript", "is", "very", "interesting"]

// შემდეგ დაბეჭდე:

// სიტყვების რაოდენობა;
// პირველი სიტყვა;
// ბოლო სიტყვა.

let sentence = "JavaScript is very interesting";

let words = sentence.split(" ");

console.log(words);
console.log("Word count:", words.length);
console.log("First word:", words[0]);
console.log("Last word:", words[words.length - 1]);