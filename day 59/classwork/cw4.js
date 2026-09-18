//აიღეთ რაიმე მასივი და გამოიტანეთ უდიდესი რიცხვი (რამე ფუნქცია არ გამოიყენოთ)

massive = [4532432, 3546576999, 376543234, 483534457654, 576234468];
let max = massive[0];
for (let i = 1; i < massive.length; i++) {
  if (massive[i] > max) {
    max = massive[i];
  }
}
console.log(max);