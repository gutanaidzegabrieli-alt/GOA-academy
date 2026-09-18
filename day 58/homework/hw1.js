// 1) დაწერეთ ფუნქცია სადაც მიესალმებით რაღაც სახელს მაგ Hello, {Giorgi}.

// 2) დაწერეთ ფუნქცია სადაც გაიგებთ უმცირეს რიცხვს ამ მასივიდან [2,10,-20,100,90,50,40].

// 3) დაწერეთ ფუნქცია სადაც კენტ რიცხვებს აიყვანთ კვადრატში და ლუწს კუბში ხოლო თუ რიცხვი ნულის ტოლია გამოიტანეთ "Zero".

// 4) დაწერეთ ფუნქცია სადაც გექნებათ პროდუქტის ფასი და პროდუქტის აქცია და გამოთვალეთ მისი საბოლოო ფასი ფორმულით. price - (price * discount) / 100

// 5) Hard - დაწერეთ ფუნქცია სადაც დაითვლით კენტი და ლუწი რიცხვების ჯამს ოღონდ თუ რიცხვი ლუწია კვადრატში უნდა აიყვანო და კენტის დროს კუბში, ამ მასივის მიხედვით[1,2,3,4,5,6,7,8,9,10].

//1
function greet(name) {
    return "Hello, " + name;
}
console.log(greet("Giorgi"));

//2
let numbers = [2, 10, -20, 100, 90, 50, 40];
for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] < numbers[0]) {
        numbers[0] = numbers[i];
    }
}
console.log("The smallest number is: " + numbers[0]);
//3
function processNumbers(arr) {
    let result = [];
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] % 2 === 0) {
            result.push(arr[i] ** 2);
        } else if (arr[i] % 2 === 1) {
            result.push(arr[i] ** 3);
        } else {
            result.push("Zero");
        }
    }
    return result;
}
console.log(processNumbers([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]));

//4
function calculateFinalPrice(price, discount) {
    return price - (price * discount) / 100;
}

console.log(calculateFinalPrice(100, 20)); 


//5
function sumEvenOdd(arr) {
    let evenSum = 0;
    let oddSum = 0;
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] % 2 === 0) {
            evenSum += arr[i] ** 2;
        } else {
            oddSum += arr[i] ** 3;
        }
    }
    return { evenSum, oddSum };
}
console.log(sumEvenOdd([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]));