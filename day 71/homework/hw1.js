//1) შექმენი ობიექტი სადაც გექნება შენი სახელი,გვარი და ასაკი.

//2) შექმენი ობიექტი სადაც გექნება 3 ქვეყნის სახელი და მათი დედაქალაქები ცალკე.

//3) შექმენი car ობიექტი სადაც გექნება მანქნის მოდელი,ძრავი,წელი და ფერი და ბოლოს შეუცვლეთ მანქანას მოდელი.

//4) შექმენი ცხოველების ობიექტი სადაც გექნება რაღაც ცხოველები ჩასმული.

//5) შექმენი ხილების ობიექტი და  ხილის სახელი იყოს key და value მისი ფასი.

//6) შექმენო ობიექტი სადაც გექნება კომპიუტერის ნაწილების სახელები, მაგ: cpu: intel core i9.

//7) შექმენი ფილმების ობიექტი სადაც გექნება Top 5 და ფილმების სახელები.


//1
let person = {
    name: "Gabriel",
    surname: "Gutanaidze",
    age: 15
};


//2
let countries = {
    Georgia: "Tbilisi",
    France: "Paris",
    Spain: "Madrid"
};


//3
let car = {
    model: "LEXUS",
    engine: "V8",
    year: 2010,
    color: "blue"
};
car.model = "BMW";


//4
let animals = {
    dog: "georgian shepherd",
    cat: "Siamese",
    bird: "Parrot"
};


//5
let fruits = {
    apple: 1.5,
    banana: 0.5,
    orange: 0.8
};


//6
let computerParts = {
    cpu: "Intel Core i9",
    ram: "32GB",
    storage: "1TB SSD"
};


//7
let topMovies = {
    1: "The Shawshank Redemption",
    2: "The Godfather",
    3: "The Dark Knight",
    4: "Pulp Fiction",
    5: "Forrest Gump"
};




//9) შექმენი ობიექტი calc სადაც გექნება num1,num2 და result1 და result2 და ასევე 2 ფუნქცია plus და minus რომელიც plus დროს ამ რიცხვების ჯამს დაითვლის და იგი გაუტოლდება result1 და minus დროს num2 - num1 გაუტოლდება result2 და ბოლო ფუნქცია ToString რომელიც გამოიტანს შედეგებს.

//10) შექმენი მანქნის ობიექტი სადაც გექნება მანქნის მოდელი,ძრავი და ცხენის ძალა, მერე უნდა შექმნა ფუნქცია upgrade რომელიც ძრავს მოუმატებს 2.0 და ცხენის ძალას 
//+ 300 და ასევე უნდა შექმნა ფუნქცია ToString რომელიც გამოიტანს მანქნის მონაცემებს.


//9) შექმენი ობიექტი calc სადაც გექნება num1,num2 და result1 და result2 და ასევე 2 ფუნქცია plus და minus რომელიც plus დროს ამ რიცხვების ჯამს დაითვლის და იგი 
// გაუტოლდება result1 და minus დროს num2 - num1 გაუტოლდება result2 და ბოლო ფუნქცია ToString რომელიც გამოიტანს შედეგებს.

let calc = {
    num1: 10,
    num2: 5,
    result1: 0,
    result2: 0,
    plus: function() {
        this.result1 = this.num1 + this.num2;
    },
    minus: function() {
        this.result2 = this.num2 - this.num1;
    },
    toString: function() {
        return `Result 1: ${this.result1}, Result 2: ${this.result2}`;
    }
};
console.log(calc.toString());




//
// 10) შექმენი მანქნის ობიექტი სადაც გექნება მანქნის მოდელი,ძრავი და ცხენის ძალა, მერე უნდა შექმნა ფუნქცია upgrade რომელიც ძრავს მოუმატებს 2.0 და ცხენის ძალას 
// + 300 და ასევე უნდა შექმნა ფუნქცია ToString რომელიც გამოიტანს მანქნის მონაცემებს.
let car2 = {
    car: "Toyota",
    model: "altezza",
    engine: 2.0,
    horsepower: 180,
    upgrade: function() {
        this.engine += 2.0;
        this.horsepower += 300;
    },
    toString: function() {
        return `Car: ${this.car}, Model: ${this.model}, Engine: ${this.engine}, Horsepower: ${this.horsepower}`;
    }
};

console.log(car2.toString());
car2.upgrade();
console.log(car2.toString());
