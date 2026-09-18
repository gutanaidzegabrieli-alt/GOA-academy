// 2)შექმენი ფუნქცია organizeNumbers(numbers).

// მოცემულია:

// [10, 20, 30, 40, 50, 60, 70, 80]

// ფუნქციამ უნდა:

// slice()-ით გამოყოს პირველი 4 ელემენტი;
// slice()-ით გამოყოს ბოლო 4 ელემენტი;
// მეორე სიის დასაწყისში დაამატოს 100;
// პირველ სიას ბოლოში დაამატოს 5;
// concat()-ით გააერთიანოს ორივე;
// დააბრუნოს საბოლოო სია.

function organizeNumbers(numbers) {
    let first = numbers.slice(0, 4);
    let second = numbers.slice(4);

    second.unshift(100);
    first.push(5);

    let result = first.concat(second);

    return result;
}

console.log(organizeNumbers([10, 20, 30, 40, 50, 60, 70, 80]));