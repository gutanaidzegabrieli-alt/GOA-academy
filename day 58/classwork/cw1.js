//1) დაწერეთ ფუნქცია რომლის საშუალებით გაიგებთ რიცხვი კენტია თუ ლუწი.

function checkEvenOdd(num)   {
    if (num % 2 == 0) {
        return "ლუწი";
    } else {
        return "კენტი";
    }
}
console.log(checkEvenOdd(4382482)); 
