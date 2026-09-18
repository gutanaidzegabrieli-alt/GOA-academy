
// 6). ელემენტის წაშლა და მის ადგილას ახლის ჩასმა
// let colors = ["red", "blue", "green", "yellow", "black", "white"];

// დავალება:

// წაშალე "green";
// მის ადგილას ჩასვი "purple";
// "black" შეცვალე "pink"-ით;
// პირველი ელემენტი გადაიტანე ბოლოში.

let colors = ["red", "blue", "green", "yellow", "black", "white"];


colors.splice(colors.indexOf("green"), 1);


colors.splice(colors.indexOf("purple"), 1, "purple");

colors.splice(colors.indexOf("black"), 1, "pink");

colors.push(colors.shift());

console.log(colors);