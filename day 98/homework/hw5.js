//5)შექმენი ფუნქცია:

// finalList(numbers)

// მოცემულია:

// [15, 25, 35, 45, 55, 65]

// ფუნქციამ უნდა:

// შეამოწმოს Array.isArray()-ით, ნამდვილად სია გადაეცა თუ არა;
// თუ სია არ არის, დააბრუნოს "Not an array";
// თუ სიაა:
// shift()-ით ამოიღოს პირველი ელემენტი;
// unshift()-ით დასაწყისში დაამატოს 100;
// pop()-ით ამოიღოს ბოლო;
// push()-ით ბოლოში დაამატოს 200;
// splice()-ით შუაში დაამატოს 300;
// slice()-ით შექმნას საბოლოო სიის ასლი;
// დააბრუნოს ეს ასლი.


function finalList(numbers) {
    if (!Array.isArray(numbers)) {
        return "Not an array";
    }

    numbers.shift();
    numbers.unshift(100);
    numbers.pop();
    numbers.push(200);
    numbers.splice(3, 0, 300);

    let result = numbers.slice();

    return result;
}

console.log(finalList([15, 25, 35, 45, 55, 65]));