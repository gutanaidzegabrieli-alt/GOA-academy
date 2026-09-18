// prompt-ით შემოატანინეთ მომხმარებელს თავიანთი ასაკი, (ამასთანავე შექმენით h2 სათაური), თუ ასაკი ლუწია, ტექსტი უნდა იყოს: "შენი ასაკი ლუწია", უკანა ფონი იყოს ღია ლურჯი ფერის, ტექსტი კი ლურჯი ფერის, ხოლო თუ ლუწი, ტექსტი უნდა იყოს: "შენი ასაკი კენტია", მისი ფერი იყოს ნარინჯისფერი, უკანა ფონი კი ღია ნარინჯისფერი



let container = document.getElementById("container");

let age = prompt("შეიყვანე შენი ასაკი");

let h2 = document.createElement("h2");


if (age % 2 === 0) {

    h2.textContent = "შენი ასაკი ლუწია";

    h2.style.color = "blue";

    h2.style.backgroundColor = "lightblue";

} else {

    h2.textContent = "შენი ასაკი კენტია";

    h2.style.color = "orange";

    h2.style.backgroundColor = "lightorange";
}


container.appendChild(h2);