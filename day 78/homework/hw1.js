// map მეთოდის გამოყენებით გაამრავლეთ ყველა რიცხვი ორზე: const nums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
// map მეთოდის გამოყენებით გახადეთ ყველა ასო დიდი ასო: const letters = ['a', 'b', 'c', 'd']; // => ['A', 'B', 'C', 'D']
// map მეთოდის გამოყენებით ჩაამატეთ მასივში ყველა სიტყვის სიგრძე: const fruits = ["apple", "banana", "kiwi"] // => [5, 6, 4]
// map მეთოდის გამოყენებით ჩაამატეთ ახლა მასივში ყველა რიცხვის 10 პროცენტი: const prices = [100, 200, 300]
// filter მეთოდის გამოყენებით მარტო შეინახეთ ლუწი რიცხვები: [1, 2, 3, 4, 5, 6] // => [2, 4, 6]
 
// filter მეთოდის გამოყენებით ახალ მასივში შეიტანეთ სიტყვები, რომელიც 4ზე მეტი ასოსგან შესდგება: const words = ["hi", "hello", "sun", "world"] // => ['hello', 'world']
// filter მეთოდის გამოყენებით გაფილტრეთ უარყოფითი მნიშვნელობები: const values = [0, 1, false, 2, "", 3, null, 4] // => [1, 2, 3, 4]
// გიორგი II [NODE],  — 25.06.2026 23:58
// filter მეთოდის გამოყენებით ახალ მასივში ჩაამატეთ რიცხვები რომლებიც სამზე იყოფა: const numbers = [3, 5, 6, 9, 10, 12] // => [3, 6, 9, 12]
// reduce მეთოდის გამოყენებით დააჯამეთ ყველა რიცხვი მასივში: const numbers = [1, 2, 3, 4, 5]
// reduce მეთოდის გამოყენებით გამოიტანეთ ყველა რიცხვის ნამრავლი: const numbers = [1, 2, 3, 4];


// 1
const nums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

const doubledNums = nums.map(num => num * 2);

console.log(doubledNums);


// 2
const letters = ['a', 'b', 'c', 'd'];

const upperLetters = letters.map(letter => letter.toUpperCase());

console.log(upperLetters);


// 3
const fruits = ["apple", "banana", "kiwi"];

const lengths = fruits.map(fruit => fruit.length);

console.log(lengths);


// 4
const prices = [100, 200, 300];

const tenPercent = prices.map(price => price * 0.1);

console.log(tenPercent);


// 5
const evenNumbers = [1, 2, 3, 4, 5, 6];

const evens = evenNumbers.filter(num => num % 2 === 0);

console.log(evens);


// 6
const words = ["hi", "hello", "sun", "world"];

const longWords = words.filter(word => word.length > 4);

console.log(longWords);


// 7
const values = [0, 1, false, 2, "", 3, null, 4];

const truthyValues = values.filter(value => value);

console.log(truthyValues);


// 8
const numbers1 = [3, 5, 6, 9, 10, 12];

const divisibleByThree = numbers1.filter(num => num % 3 === 0);

console.log(divisibleByThree);


// 9
const numbers2 = [1, 2, 3, 4, 5];

const sum = numbers2.reduce((total, num) => total + num, 0);

console.log(sum);


// 10
const numbers3 = [1, 2, 3, 4];

const product = numbers3.reduce((total, num) => total * num, 1);

console.log(product);