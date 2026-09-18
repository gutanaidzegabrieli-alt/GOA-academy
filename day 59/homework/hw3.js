//აიღე სახელების მასივი, შემოატანინე მომხმარებელს სახელი, თუ შემოტანილი სახლი არსებობს საიში მაშინ გამოიტანე მისი ინდექსი, თუ არ არსებობს მაშინ -1

names = ["ნიკა", "მარიამი", "გიორგი"];
inputName = prompt("შეიყვანეთ სახელი:");

if (names.includes(inputName)) {
  console.log(names.indexOf(inputName));
} else {
  console.log(-1);
}