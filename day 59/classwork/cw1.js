//აიღეთ რიცხვების მასივი ერთიდან ათამდე, თუ რიცხვი კენტია გამოიტანე true, თუ ლუწი - false

massive = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

for (let i = 0; i < massive.length; i++) {
  if (massive[i] % 2 === 0) {
    console.log(false);
  } else {
    console.log(true);
  }
}
