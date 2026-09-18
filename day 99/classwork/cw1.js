//1)შექმენი სია სადაც მოათავსებ ადამიანის სახელებს,შენი დავალებაა რომ ამ სიას გადაუარო ფორ ლუპით და გამოიტანო მხოლოდ ის
// ელემენტები რომლის სიგრძე მეტია 5 ზე და იწყება ასო "g" ზე

let names = ["giorgi", "gabrieli", "nika", "goga"];

for (let i = 0; i < names.length; i++) {
    if (names[i].length > 5 && names[i][0] === "g") {
        console.log(names[i]);
    }
}