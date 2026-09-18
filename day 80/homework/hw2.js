//prompt-ით შემოატანინეთ მომხმარებელს თავიანთი სახელი, შემდეგ კი შექმენით h2 სათაური რომლის ტექსტი იქნება: "გამარჯობა {შემოტანილი სახელი}"

let container = document.getElementById("container");

let name = prompt("შეიყვანე შენი სახელი");

let heading = document.createElement("h2");

heading.textContent = "გამარჯობა " + name;

container.appendChild(heading);