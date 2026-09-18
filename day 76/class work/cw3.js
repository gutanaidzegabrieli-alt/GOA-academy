//const nums = [1, 2, 3, 4, 5, 6, 7, 8]; მოცემული მასივის ყველა ელემენტის ჯამი გამოიტანეთ

const nums = [1, 2, 3, 4, 5, 6, 7, 8];
let sum = 0;
for (let i = 0; i < nums.length; i++) {
  sum += nums[i];
}
console.log(sum);