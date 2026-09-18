// 3)შექმენი ფუნქცია studentManager(students).

// ["Giorgi", "Nika", "Ana", "Luka", "Saba"]

// ფუნქციამ უნდა:

// ამოიღოს პირველი სტუდენტი;
// დაამატოს "Mariam" დასაწყისში;
// დაამატოს "Dato" ბოლოში;
// "Luka" ჩაანაცვლოს "Gabrieli"-ით splice()-ის გამოყენებით;
// საბოლოო სიიდან slice()-ით შექმნას ახალი სია, რომელიც შეიცავს მხოლოდ პირველ 4 სტუდენტს;
// დააბრუნოს ახალი სია.

function studentManager(students) {
    students.shift();
    students.unshift("Mariam");
    students.push("Dato");

    let lukaIndex = students.indexOf("Luka");
    students.splice(lukaIndex, 1, "Gabrieli");

    let result = students.slice(0, 4);

    return result;
}

console.log(studentManager(["Giorgi", "Nika", "Natia", "Luka", "Saba"]));