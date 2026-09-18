//const nums = [9, 30, 2, 68, 8, 9, 15, 47, 4.5, 6, 3, 2, 68, 2, 5, 78, 45, 3, 0]; მოცემულია მასივი, დაწერეთ კოდი რომელიც ამოშლის გამეორებულ რიცხვებს მასივიდან

const nums = [9, 30, 2, 68, 8, 9, 15, 47, 4.5, 6, 3, 2, 68, 2, 5, 78, 45, 3, 0];
const uniqueNums = [];
for (let i = 0; i < nums.length; i++) {
  if (uniqueNums.includes(nums[i])) {
    uniqueNums.push(nums[i]);
  }
}
console.log(uniqueNums);