// #=========================Ternary====================
// 1)let score = 87;

// Ternary operator-ის გამოყენებით გამოიტანე:

// 90-100 → "Excellent"
// 75-89 → "Very Good"
// 60-74 → "Good"
// 40-59 → "Passed"
// 0-39 → "Failed"

let score = 87;

let result = score >= 90 ? "Excellent" :
             score >= 75 ? "Very Good" :
             score >= 60 ? "Good" :
             score >= 40 ? "Passed" :
             "Failed";

console.log(result);