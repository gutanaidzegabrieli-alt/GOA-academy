// შექმენით h1 თეგი და გაცენტრეთ ის.  მომხმარებელს მოთხოვეთ თავიანთი ასაკი:
// const input = prompt("Entier your age");, თუ ასაკი ნაკლებია 18ზე, მაშინ სათაურის ტექსტი
// უნდა იყოს "you are underage, access restricted", გადაეცით კლასი, რომლის უკანა ფონი იქნება 
// ღია წითელი, ხოლო ტექსტის ფერი კი წითელი. თუ 18ზე მეტია მაშინ ტექტსი უნდა იყოს 
// "Welcome", უკანა ფონი ღია მწვანე ხოლო ტექსტი მწვანე ფერის. გამოიყენეთ classList

const input = prompt("Entier your age");
const heading = document.createElement("h1");
heading.style.textAlign = "center";
if (input < 18) {
    heading.textContent = "you are underage, access restricted";
    heading.classList.add("underage");
} else {
    heading.textContent = "Welcome";
    heading.classList.add("adult");
}
document.body.appendChild(heading);
