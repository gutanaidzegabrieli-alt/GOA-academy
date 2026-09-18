//1) დაწერე ფუნქცია სადაც გექნება 2 პარამეტრი name და lastname და გამოიტანე იგი ერთად.
//2) დაწერე ფუნქცია სადაც პარამეტრად გექნება მოცემული მასივი და უნდა დაითვალო მაგ რიცხვების ჯამი
//3) დაწერე ფუნქცია სადაც პარამეტრად გექნება მოცემული რაიმე მასივი სადაც დადებითი რიცხვებიც არის და უარყოფითი და შენი მიზანია დაითვალო დადებითის ჯამი და უარყოფითის ჯამი
//4) დაწერე ფუნქცია სადაც პარამეტრად გექნება რაიმე მასივი და უნდა დითვალო კენტი და ლუწი რიცხვების ჯამი ცალცალკე
//5) დაწერე ფუნქცია სადაც პარამეტრად გექნება მოცემული ხილების მასივი და თუ ხილის ასოების რაოდენობა მეტია 6 მაგ შემთხვევაში გამოიტანე იგი
//6) დაწერე ფუნქცია სადაც პარამეტრად გექნება 2 მასივი პირველი სადაც გექნება მარტო ლუწი რიცხვები და მეორე სადაც იქნება უარყოფითი რიცხვები და შენი მიზანია დაითვალო მათი საერთო ჯამი.
//7) ახსენი მთლიანად ფუნქცია თუ რა ნაწილებად იყოფა იგი.

//1
function fullName(name, lastname) {
    return name + " " + lastname;
}
console.log(fullName("gabriel", "gutanaidze"));


//2

function SumArray(arr) {
    let sum = 0;
    for (let i = 0; i < arr.length; i++){
        sum += arr[i];  
    }
    return sum;
}
console.log(SumArray([1, 2, 3, 4, 5])); 

//3
function sumEvenOdd(arr){
    let evenSum = 0;
    let oddSum = 0;
    for (let i = 0; i < arr.length; i++){
    if(arr [i] % 2 === 0){
        evenSum += arr[i];
    } else {
        oddSum += arr[i];
    }
    }
    return { evenSum, oddSum };
}
console.log(sumEvenOdd([1, 2, -3, 4, -5]));


//4
function sumPositiveNegative(arr){
    let positiveSum = 0;
    let negativeSum = 0;
    for (let i = 0; i < arr.length; i++){
        if(arr[i] > 0){
            positiveSum += arr[i];
        } else {
            negativeSum += arr[i];
        }
    }
    return { positiveSum, negativeSum };
}
console.log(sumPositiveNegative([1, 2, 3, 4, 5]));


//5) დაწერე ფუნქცია სადაც პარამეტრად გექნება მოცემული ხილების მასივი და თუ ხილის ასოების რაოდენობა მეტია 6 მაგ შემთხვევაში გამოიტანე იგი
function Fruits(arr) {
    let FruitsArr = [];
    for (let i = 0; i < arr.length; i++) {
        if (arr[i].length > 6) {
            FruitsArr.push(arr[i]);
        }
    }
    return FruitsArr;
}
console.log(Fruits(["apple", "banana", "cherry", "date", "elderberry", "fig", "grape"]));


//6) დაწერე ფუნქცია სადაც პარამეტრად გექნება 2 მასივი პირველი სადაც გექნება მარტო ლუწი რიცხვები და მეორე სადაც იქნება უარყოფითი რიცხვები და შენი მიზანია დაითვალო მათი საერთო ჯამი.
function sumEvenNegative(arr1, arr2) {
    let sum = 0;
    for (let i = 0; i < arr1.length; i++) {
        sum += arr1[i];
    }
    for (let i = 0; i < arr2.length; i++) {
        sum += arr2[i];
    }
    return sum;
}

console.log(sumEvenNegative([2, 4, 6], [-1, -2, -3]));

//7) ახსენი მთლიანად ფუნქცია თუ რა ნაწილებად იყოფა იგი.

//ფუნქცია არის კოდის ბლოკი, რომელიც ასრულებს კონკრეტულ დავალებას ან ოპერაციას. 