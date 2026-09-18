//prompt-ით შემოატანინეთ მომხმარებელს რიცხვი 1-დან 100-ის ჩათვლით. შექმენით სათაური. თუ რიცხვი 90-ის ტოლი ან მასზე მეტია, ტექსტი უნდა იყოს "ყოჩაღ!" და მწვანე ფერის. თუ 70-89ის ფარგლებშია "კარგი" და ღია მწვანე. თუ 50-69ის ფარგლებში, იყოს "არაუშავს" და ყვითელი ფერის. ხოლო თუ 50ზე ნაკლებია, ტექსტი იყოს "ოო ცუდია" წითელი ფერის

let container = document.getElementById("container");
let number = prompt("შეიყვანე რიცხვი 1-დან 100-ის ჩათვლით");
let h2 = document.createElement("h2");

if (number >= 90) {
  h2.textContent = "ყოჩაღ!";
    h2.style.color = "green";

} else if (number >= 70 . number <= 89) {

    h2.textContent = "კარგი";
    h2.style.color = "lightgreen";

} else if (number >= 50 . number <= 69) {

    h2.textContent = "არაუშავს";
    h2.style.color = "yellow";

} else {

    h2.textContent = "ოო ცუდია";
    h2.style.color = "red";

}
container.appendChild(h2);


