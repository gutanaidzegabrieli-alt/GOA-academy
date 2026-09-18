//2)შექმენი ფუნქცია getResult(name, score).

// ფუნქციამ უნდა დააბრუნოს:

// თუ ქულა 90 ან მეტია → "name: Excellent"
// თუ 70–89 → "name: Good"
// თუ 50–69 → "name: Passed"
// თუ 50-ზე ნაკლებია → "name: Failed"

// score თუ არ გადაეცა, default მნიშვნელობა იყოს 0.

// გამოიძახეთ ფუნქცია სხვადასხვა არგუმენტებით 

let getResult = (gabriel, score = 90) => {
    if (score >= 90) {
        return `${gabriel}: Excellent`;
    } else if (score >= 70) {
        return `${gabriel}: Good`;
    } else if (score >= 50) {
        return `${gabriel}: Passed`;
    } else {
        return `${gabriel}: Failed`;
    }
}

console.log(getResult("Gabriel", 95));
console.log(getResult("Gabriel", 75));
console.log(getResult("Gabriel", 55));
console.log(getResult("Gabriel", 45));
console.log(getResult("Gabriel"));
