//1) გაქვთ მოცემული მასივი [1,2,3,4,5,6,7,8,9,10] და თქვენი მიზანია შექმნათ ორი ახალი სია სადაც ერთში დაამატებთ კენტებს და მეორეში ლუწებს.
let arr = [1,2,3,4,5,6,7,8,9,10];
let odd = [];
let even = [];
for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) {
        even.push(arr[i]);
    } else {
        odd.push(arr[i]);
    }
}
console.log("კენტები: " + odd);
console.log("ლუწები: " + even);