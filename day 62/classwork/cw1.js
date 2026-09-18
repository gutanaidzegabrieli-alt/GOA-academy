//შექმენით მანქანის ობიექტი, იყოს მოცემული სიჩქარე, რაც უნდა უდრიდეს 0-ს. ასევე მიუთეთ მანქანის ბრენდი, მოდელი, გამოშვების წელი და ფერი

const car = {
    brand: "BMW",
    model: "M3 F80",
    year: 2017,
    color: "Blue",
    speed: 0
};
console.log(car);


//ობიექტში ჩაამატეთ რამე ნებისმიერი ორი გასაღები, რაც მანქანის აგებულობას შეეხება (property.newKey <- ეს გამოიყენეთ)

car.engine = "3.0L V6 ";
car.horsePower = 425;
console.log(car);


//ჩაამატეთ სამი ფუნქცია: აჩქრება: სიჩქარეს + 10; შენელება: სიჩქარეს - 10. თუ სიჩქარე 10ზე ნაკლებია, მაშინ სიჩქარე 0ზე უნდა დავარდეს, არ უნდა იყოს უარყოფითი. მესამე კი იქნება toString ფუნქცია, რომელიც გამოიტანს წინადადებას: "მანქანა {ბრენდი}, {მოდელი}, გამოიშვა {წელი} წელს და არის {ფერი} ფერის."

car.accelerate = function() {
    this.speed += 10;
}

car.decelerate = function() {
    this.speed -= 10;
    if (this.speed < 0) {
        this.speed = 0;
    }
}

car.toString = function() {
    return "მანქანა " + this.brand + ", " + this.model + ", გამოიშვა " + this.year + " წელს და არის " + this.color + " ფერის.";
}

console.log(car.toString());