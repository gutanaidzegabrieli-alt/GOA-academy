//2) გაქვთ მოცემული მასივი [1,2,3,5.5,6.2,10.1,7] და დაითვალეთ მათი ჯამი და დაამრგვალეთ round.

let arr = [1, 2, 3, 5.5, 6.2, 10.1, 7];
let sum = arr.reduce((acc, val) => acc + val, 0);
let roundedSum = Math.round(sum);
console.log("ჯამი:", sum);
console.log("ამრგვალებული ჯამი:", roundedSum);
