// 4)შექმენი ფუნქცია shoppingCart(cart).

// ["Bread", "Milk", "Cheese", "Apple", "Juice"]

// ფუნქციამ უნდა:

// დასაწყისში დაამატოს "Water";
// ბოლოში დაამატოს "Chocolate";
// ამოიღოს პირველი ელემენტი;
// splice()-ით "Cheese" ჩაანაცვლოს "Yogurt"-ით;
// slice()-ით შექმნას სიის პირველი 4 ელემენტის ასლი;
// დააბრუნოს ეს ახალი სია.



function shoppingCart(cart) {
    cart.unshift("Water");
    cart.push("Chocolate");
    cart.shift();

    let cheeseIndex = cart.indexOf("Cheese");
    cart.splice(cheeseIndex, 1, "Yogurt");

    let result = cart.slice(0, 4);

    return result;
}

console.log(shoppingCart(["Bread", "Milk", "Cheese", "Apple", "Juice"]));