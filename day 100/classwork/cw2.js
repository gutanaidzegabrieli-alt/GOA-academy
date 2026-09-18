
// 2)შექმენი სია სადაც მოათავსებ რიცხვებს , შენი დავალებაა რომ გადაუარო for ით ამ სიას და გააჩერო ლუპი მაშინ როდესაც 
// შეხვდები 50 ზე მაღალ რიცხვს,გამოიტანე მანამ ყველა რიცხვი სანამ ასეთ რიცხვს იპოვი , თუ ასეთ რიცხვს იპოვი break ამდე 
// დააკონსოლე რომ num which is greater than 50 is found + NUM 


let numbers = [15, 47, 35, 89, 27, 55, 76, 34];

for (let i = 0; i < numbers.length; i++) {
    let num = numbers[i];

    if (num > 50) {
        console.log("num which is greater than 50 is found " + num);
        break;
    }

    console.log(num);
}