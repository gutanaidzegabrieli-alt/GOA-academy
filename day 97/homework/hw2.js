// )let numbers = [10, 20, 30, 40, 50, 60, 70, 80];

// slice()-ით მიიღე:

// [30, 40, 50, 60]

// შემდეგ მიიღე:

// [50, 60, 70, 80]

// ორიგინალი მასივი უცვლელი უნდა დარჩეს.

let numbers = [10, 20, 30, 40, 50, 60, 70, 80];
let slice1 = numbers.slice(2, 6);
let slice2 = numbers.slice(4);

console.log(slice1); 
console.log(slice2);