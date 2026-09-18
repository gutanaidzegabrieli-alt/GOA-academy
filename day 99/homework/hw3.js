// 3)მოცემულია: let numbers = [12, 5, 18, 7, 24, 9, 30, 11, 6, 21]; შექმენი პროგრამა, რომელიც: დაბეჭდავს ყველა ლუწ რიცხვს.
//  დაითვლის ყველა კენტი რიცხვის ჯამს. იპოვის ყველაზე დიდ რიცხვს. იპოვის ყველაზე პატარა რიცხვს. თუ რიცხვი 10-ზე მეტია და 
//  25-ზე ნაკლებია, დაბეჭდავს "Special number". უკუღმა ციკლით დაბეჭდავს ყველა რიცხვს, რომელიც 3-ის ჯერადია.

let numbers = [12, 5, 18, 7, 24, 9, 30, 11, 6, 21];

let oddSum = 0;
let max = numbers[0];
let min = numbers[0];

for (let i = 0; i < numbers.length; i++) {

    if (numbers[i] % 2 === 0) {
        console.log("ლუწი:", numbers[i]);
    } else {
        oddSum = oddSum + numbers[i];
    }

    if (numbers[i] > max) {
        max = numbers[i];
    }

    if (numbers[i] < min) {
        min = numbers[i];
    }

    if (numbers[i] > 10 && numbers[i] < 25) {
        console.log("Special number");
    }
}

console.log("კენტი რიცხვების ჯამი:", oddSum);
console.log("ყველაზე დიდი:", max);
console.log("ყველაზე პატარა:", min);

for (let i = numbers.length - 1; i >= 0; i--) {
    if (numbers[i] % 3 === 0) {
        console.log("3-ის ჯერადი:", numbers[i]);
    }
}