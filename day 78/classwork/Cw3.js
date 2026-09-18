//გაქვთ მასივი: const paycheck = [25.60, 5.75, 120.00, 60.00]. reduce-ის გამოყენებით დააჯამეთ ყველარიცხვი

const paycheck = [25.60, 5.75, 120.00, 60.00];

const total = paycheck.reduce((sum, num) => sum + num, 0);

console.log(total);