// )შექმენი ფუნქცია:

// checkAge(name, age = 18)

// ფუნქციამ უნდა დააბრუნოს:

// 18 ან მეტი → "name is adult"
// 18-ზე ნაკლები → "name is minor"

// შემდეგ გამოიძახე ფუნქცია მინიმუმ 4-ჯერ.

checkAge = (name, age = 18) => {
    if (age >= 18) {
        return `${name} is adult`;
    } else {
        return `${name} is minor`;
    }
}

console.log(checkAge("gabrieli", 16));
console.log(checkAge("nika", 17));
console.log(checkAge("gio", 18));
console.log(checkAge("Dato", 19));