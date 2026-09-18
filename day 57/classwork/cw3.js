//გამოიყენე do... while loop, მასივი: [2, 4, 6, 8]. შეკრიბე ყველა რიცხვი და გამოიტანე მათი ჯამი

const numbers = [2, 4, 6, 8];
let sum = 0;
let index = 0;

do {
  sum += numbers[index];
  index++;
} while (index < numbers.length);

console.log(sum);