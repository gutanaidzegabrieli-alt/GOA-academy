// let students = "Nika,Gio,Luka,Ana,Saba";

// split()-ით გადააქციე მასივად.

// შემდეგ დაბეჭდე თითოეული მოსწავლის სახელი ცალ-ცალ

let students = "Nika,Gio,Luka,Ana,Saba";

let studentArray = students.split(",");

studentArray.forEach(function(student) {
    console.log(student);
});
