// let products = ["Laptop", "Phone", "Tablet", "Watch", "Headphones", "Camera"];

// slice()-ის გამოყენებით შექმენი:

// პირველი 3 პროდუქტის ახალი მასივი.
// ბოლო 3 პროდუქტის ახალი მასივი.
// "Phone"-დან "Watch"-მდე პროდუქტების ახალი მასივი.

let products = ["Laptop", "Phone", "Tablet", "Watch", "Headphones", "Camera"]

let firstThree = products.slice(0, 3);
let lastThree = products.slice(-3);
let middleProducts = products.slice(1, 4);