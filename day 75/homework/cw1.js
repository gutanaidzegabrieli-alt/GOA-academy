//1) ახსენი რა არის set?

//2) როგორ უნდა შევქმნათ ცარიელი set?

//3) რა განსხვავებაა python set-ს ჯავასკრიპტის სეტთან?

//4) შექმენი ცარიელი ცხოველების ცარიელი სეტი და დაამატე რამდენიმე ცხოველის სახელი და დაითვალე რამდენი არის სულ (size).

//5) გაქვთ მოცემული სეტი სადაც გაქვთ მოთამაშეების სახელები, ["Alex","Max","Charlz"] და თქვენი მიზანია რომ თუ სეტში არის "Max" მაშინ გამოიტანე "მოთამაშე მოძებნილია" სხვა შემთხვევაში "ასეთი მოთამაშე არ არსებობს].

//6) გაქვთ მოცემული სეტი ["bmw","audi","mercedes"] ამოშალეთ mercedes და დაითვალეთ რამდენი ელემენტი გაქვთ სეტში.

//7) გაქვთ მოცემული ქულების სეტი [7,8,6,10,10,9,5]  დაითვალე რამდენი სხვადასხვა ქულა აქვს მოსწავლეს.

//8) შექმენით ცარეილი სეტი nums შემდეგ for loop გამოყენებით სეტში დაამატეთ რიცხვები 1-დან 20-მდე მხოლოდ ლუწები და აყვანილი იგი კუბში. და შეამოწმეთ არის თუ არა 121 სეტში.

//9) გაქვთ მოცემული სეტი სადაც გაქვთ ["admin","moderator","user"] და შეამოწმე არის თუ არა სეტში admin  ან moderator თუ არის გამოიტანე "წვდომა დაშვებულია" სხვა შემთხვევაში "წვდომა აკრძალულია".

//10) შექმენით ხილების სეტი სადაც სეტი იქნბეა ცარიელი და დაამატეთ 5 ხილის სახელი შემდეგ ამოშალეთ იქიდან "apple", შეამოწმეთ არის თუ არა სეტში "mango" და ბოლოს გამოიტანე სეტში ელემენტების რაოდენობა


//1) Set არის მონაცემთა სტრუქტურა, რომელიც ინახავს უნიკალურ მნიშვნელობებს. ეს ნიშნავს, რომ სეტში არ შეიძლება იყოს დუბლირებული ელემენტები.

//2) 
let mySet = new Set();


//3
//) Python-ის set და JavaScript-ის Set შორის განსხვავება არის სინტაქსი და ფუნქციონალობა. Python-ის set არის mutable (შეგიძლიათ შეცვალოთ მასში ელემენტები), ხოლო JavaScript-ის Set ასევე mutable-ია, მაგრამ მას აქვს სხვადასხვა მეთოდები, როგორიცაა add(), delete(), has() და size. Python-ის set ასევე მხარს უჭერს set operations (union, intersection, difference), ხოლო JavaScript-ის Set არ აქვს პირდაპირი მხარდაჭერა ამ ოპერაციებისთვის.

//4
let animalSet = new Set();
animalSet.add("dog");
animalSet.add("cat");
animalSet.add("rabbit");
console.log(animalSet.size);


//5
let playerSet = new Set(["Alex", "Max", "Charlz"]);
if (playerSet.has("Max")) {
    console.log("მოთამაშე მოძებნილია");
} else {
    console.log("ასეთი მოთამაშე არ არსებობს");
}



//6
let carSet = new Set(["bmw", "audi", "mercedes"]);
carSet.delete("mercedes");
console.log(carSet.size);



//7
let scoreSet = new Set([7, 8, 6, 10, 10, 9, 5]);
console.log(scoreSet.size);

//8
let nums = new Set();
for (let i = 1; i <= 20; i++) {
    if (i % 2 === 0) {
        nums.add(i ** 3);
    }
}
console.log(nums.has(121));

//9
let roleSet = new Set(["admin", "moderator", "user"]);
if (roleSet.has("admin") || roleSet.has("moderator")) {
    console.log("წვდომა დაშვებულია");
} else {
    console.log("წვდომა აკრძალულია");
}

//10
let fruitSet = new Set();
fruitSet.add("apple");
fruitSet.add("banana");
fruitSet.add("mango");
fruitSet.add("orange");
fruitSet.add("grape");
fruitSet.delete("apple");
console.log(fruitSet.has("mango"));
console.log(fruitSet.size);