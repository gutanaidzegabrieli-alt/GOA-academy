//2) გაქვთ მოცემული ხილების მასივი ["apple","orange","mango","dragonfruit","banana","lemon"] და ცვლადი  fruit = "avocado" და თუ ეს ცვლადი არის მასივში მაშინ გამოიტანეთ True სხვა შემთხვევაში False. 

let fruits = ["apple","orange","mango","dragonfruit","banana","lemon"];
let fruit = "avocado";
if (fruits.includes(fruit)) {
    console.log(true);
} else {
    console.log(false);
}
