// შექმენით ცხოველის ობიექტი, რომელსაც გადააწოდებთ სახელს და isHungry (რომელიც უდრის true-ს). დაამატეთ ფუნქცია eat, 
// რომელიც isHungry = false და გამოიტანს "{ცხოველის სახელი} დანაყრდა'.

const animal = {
    name: "roki",
    isHungry: true,

    eat() {
        this.isHungry = false;
        console.log(this.name + " დანაყრდა");
    }
};

animal.eat();