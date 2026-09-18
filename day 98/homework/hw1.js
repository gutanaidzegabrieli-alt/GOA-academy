// 1)შექმენი ფუნქცია editProducts(products), რომელსაც გადაეცემა პროდუქტების სია.

// მაგალითად:

// ["Laptop", "Mouse", "Keyboard", "Monitor"]

// ფუნქციამ უნდა:

// დასაწყისში დაამატოს "Phone"
// ბოლოში დაამატოს "Headphones"
// ამოიღოს ბოლო ელემენტი
// "Mouse" ჩაანაცვლოს "Webcam"-ით
// დააბრუნოს საბოლოო სია


function editProducts(products) {
    products.unshift("Phone");
    products.push("Headphones");
    products.splice(2, 1, "Webcam");

    return products;
}

console.log(editProducts(["Laptop", "Mouse", "Keyboard", "Monitor"]));