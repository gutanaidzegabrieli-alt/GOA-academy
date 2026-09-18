// გაქვს მასივი, სადაც წერია როგორც დადებითი, ისე უარყოფითი რიცხვები. დაითვალე, რამდენი უარყოფითი რიცხვია მასივში.

const numbers = [3, -1, 4, -2, 5, -6, 7, -8, 9];
let negativeCount = 0;

for (let i = 0; i < numbers.length; i++) {
  if (numbers[i] < 0) {
    negativeCount++;
  }
}

console.log(negativeCount);