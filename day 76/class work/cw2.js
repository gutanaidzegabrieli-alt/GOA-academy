//const arr = ['a', 'b', 'c', 'd'], მოცემულია მასივი, შეაბრუნეთ ელემენტები და მასივი უკუღმა გამოიტანეთ (d, c, b, a)

const arr = ['a', 'b', 'c', 'd'];
for (let i = arr.length - 1; i >= 0; i--) {
  console.log(arr[i]);
}

const reversedArr = arr.reverse();
console.log(reversedArr);