//გაქვთ მასივი: const groceryList = ["რძე", "კვერცხი", "პური", "ვაშლი", "ქათამი"];, ჯავასკრიპტით დაამატეთ თითოეული ელემენტი სიაში (კონტეინერ თეგად სია შექმენით), მაგალითად:

const groceryList = ["რძე", "კვერცხი", "პური", "ვაშლი", "ქათამი"];

let ul = document.createElement("ul");

for (let i = 0; i < groceryList.length; i++) {

    let li = document.createElement("li");

    li.textContent = groceryList[i];

    ul.appendChild(li);
}

document.body.appendChild(ul);