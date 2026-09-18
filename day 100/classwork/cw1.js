// 1)შექმენით სია და შეიყვანეთ სახელები , შენი დავალებაა while loop იითაც და do while ითაც გამოიტანო სიის ისეთ ელემენტები რომლბის სიგრძე ნაკლებია 4 ზე

// 2)შექმენი სია სადაც მოათავსებ რიცხვებს , შენი დავალებაა რომ გადაუარო for ით ამ სიას და გააჩერო ლუპი მაშინ როდესაც შეხვდები 50 ზე მაღალ რიცხვს,გამოიტანე მანამ ყველა რიცხვი სანამ ასეთ რიცხვს იპოვი , თუ ასეთ რიცხვს იპოვი break ამდე დააკონსოლე რომ num which is greater than 50 is found + NUM 


let names = ["Gabriel", "Nika", "Natia", "Luka", "gio", "Saba"];

let i = 0;

while (i < names.length) {
    if (names[i].length < 4) {
        console.log(names[i]);
    }

    i++;
}

let j = 0;

do {
    if (names[j].length < 4) {
        console.log(names[j]);
    }

    j++;
} while (j < names.length);