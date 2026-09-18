//7)prompt-ით შემოატანინეთ მომხმარებელს თავიანთი საყვარელი ფერი. შექმენით სათაური რომლის ტექსტი იქნება "აჰა გამოვიცანი შენი საყვარელი ფერი?", ტექსტის ფერი კი უნდა იყოს ის ფერი რაც მომხმარებელს შემოატანინეთ
let container = document.getElementById("container");

let color = prompt("შეიყვანე შენი საყვარელი ფერი");

let h2 = document.createElement("h2");

h2.textContent = "აჰა გამოვიცანი შენი საყვარელი ფერი?";

h2.style.color = color;

container.appendChild(h2);