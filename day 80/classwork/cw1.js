//შექმენით h1 თეგი რომლის ტექსტი იქნება "გამარჯობა", შემდეგ კი ჩაამატეთ ის კონტეინერ თეგში

const container = document.createElement("div");
const heading = document.createElement("h1");
heading.textContent = "გამარჯობა";
container.appendChild(heading);
document.body.appendChild(container);