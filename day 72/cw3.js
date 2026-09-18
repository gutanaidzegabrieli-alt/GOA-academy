//4) დაწერეთ ფუნქცია სადაც გექნება მოცემული მასივი [10,20,-5,10,2,3,-50,-20,-11,1] და თქვენ უნდა დაითვალოთ დადებითების ჯამი და უარყოფითების ჯამი ცალცალკე.

let arr = [10,20,-5,10,2,3,-50,-20,-11,1];
let positiveSum = 0;
let negativeSum = 0;

for (let i = 0; i < arr.length; i++) {
    if (arr[i] > 0) {
        positiveSum += arr[i];
    } else {
        negativeSum += arr[i];
    }
}

console.log("დადებითი: " + positiveSum);
console.log("უარყოფითი: " + negativeSum);
