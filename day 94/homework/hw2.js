// 3)შექმენი getGrade ფუნქცია Function Expression-ის გამოყენებით.

// მიიღოს score და დააბრუნოს:

// 90–100 → "A"
// 80–89 → "B"
// 70–79 → "C"
// 60–69 → "D"
// 0–59 → "F"

// თუ ქულა 0-ზე ნაკლებია ან 100-ზე მეტია → "Invalid score".

const getGrade = function(score) {
    if (score > 90 && score <= 100){
        return "A";
    } else if (score > 80 && score <= 89) {
        return "B";    
    } else if (score > 70 && score <= 79) {
        return "C";        
    } else if (score > 60 && score <= 69) {
        return "D";
    } else if (score >= 0 && score <= 59) {
        return "F";
    } else {
        return "Invalid score";
    }
}

console.log(getGrade(95));
console.log(getGrade(88));
console.log(getGrade(72));
console.log(getGrade(38));
console.log(getGrade(15));