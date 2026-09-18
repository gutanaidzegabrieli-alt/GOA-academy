// შექმენით ორი ღილაკი, ერთი დაამატებს 10-ს, მეორე კი გამოაკლებს. მის ქვევით შექმენით მწვანე ოთხკუთხედი (div თეგით). როცა +10-ს დააჭერთ, ყუთი დაიძრას მარჯვნივ 10 პიქსელით, -10ზე კი საპირისპირო მიმართულებით (hint: transformX(10px);)

//2)
const addButton = document.createElement("button");
addButton.innerText = "+10";
const subtractButton = document.createElement("button");
subtractButton.innerText = "-10";
const box = document.createElement("div");
box.style.width = "100px";
box.style.height = "100px";
box.style.backgroundColor = "green";
document.body.appendChild(addButton);
document.body.appendChild(subtractButton);
document.body.appendChild(box);
addButton.addEventListener("click", () => {
  box.style.transform = "translateX(10px)";
});
subtractButton.addEventListener("click", () => {
  box.style.transform = "translateX(-10px)";
});
