// 2)რიცხვის შემოწმება — Arrow Function

// შექმენი checkNumber single-line Arrow Function-ის სახით.

// ფუნქციამ მიიღოს რიცხვი და დააბრუნოს:

// "Positive" — თუ რიცხვი დადებითია
// "Negative" — თუ უარყოფითია
// "Zero" — თუ 0-ია


const checkNumber = (num) => {
  if (num > 0) {
    return "Positive";
  } else if (num < 0) {
    return "Negative";
  } else {
    return "Zero";
  }
};

console.log(checkNumber(5));
