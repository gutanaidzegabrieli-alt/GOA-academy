// let data = "apple,banana,orange,kiwi,mango";

// პირველ ეტაპზე მონაცემი მხოლოდ string-ია.

// დავალება:

// split()-ით გადააქციე მასივად.
// Array.isArray()-ით შეამოწმე მიღებული მონაცემი.
// push()-ით დაამატე "watermelon".
// unshift()-ით დაამატე "strawberry".
// pop()-ით ამოიღე ბოლო ელემენტი.
// shift()-ით ამოიღე პირველი ელემენტი.
// splice()-ით "orange" შეცვალე "peach"-ით.
// slice()-ით შექმენი ახალი მასივი, რომელიც შეიცავს მხოლოდ შუა 3 ელემენტს.
// toSpliced()-ით შექმენი კიდევ ერთი ახალი მასივი, სადაც ერთი ელემენტი წაშლილია.
// concat()-ით შეუერთე:
// let extraFruits = ["grape", "melon"];
// join()-ით საბოლოო შედეგი გადააქციე ერთ სტრიქონად:
// apple | banana | peach | 

let data = "apple,banana,orange,kiwi,mango";

let fruitsArray = data.split(",");
console.log(Array.isArray(fruitsArray));

fruitsArray.push("watermelon");
fruitsArray.unshift("strawberry");
fruitsArray.pop();
fruitsArray.shift();
fruitsArray.splice(2, 1, "peach");
let middleFruits = fruitsArray.slice(1, 4);
let newFruitsArray = fruitsArray.toSpliced(2, 1);
let extraFruits = ["grape", "melon"];
let allFruits = fruitsArray.concat(extraFruits);
let finalResult = allFruits.join(" | ");

console.log(finalResult);