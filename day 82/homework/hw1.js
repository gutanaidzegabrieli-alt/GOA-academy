// შექმენით h1 და button. addEventListener-ის გამოყენებით, როცა ღილაკს დავაჭერთ, h1 ის ფერი უნდა გახდეს მწვანე, უკანა ფონი კი ყვითელი
// შექმენით ორი ღილაკი, ერთი დაამატებს 10-ს, მეორე კი გამოაკლებს. მის ქვევით შექმენით მწვანე ოთხკუთხედი (div თეგით). როცა +10-ს დააჭერთ, ყუთი დაიძრას მარჯვნივ 10 პიქსელით, -10ზე კი საპირისპირო მიმართულებით (hint: transformX(10px);)
// შექმენით ღილაკი, როცა ამ ჭილაკს დავაჭერთ უნდა გამოვარდეს alert box, "button clicked"
// შექმენით ოთხკუთხედი (რომელიც თავიდან თეთრი იქნება). შემდეგ შექმენით 5 სხვადასხვა ღილაკი, ყველა იქნება სხვადასხვა ფერის. თუ მაგალითად დავაჭერთ ლურჯი ფერის ღილაკს, არსებული ყუთი უნდა გალურჯდეს. მსგავსი რამ უნდა მოხდეს ყველა ფერის ღილაკზე დაჭერისას


//1)
const h1 = document.createElement("h1");
const button = document.createElement("button");
button.innerText = "Click me";
document.body.appendChild(h1);
document.body.appendChild(button);
button.addEventListener("click", () => {
  h1.style.color = "green";
  document.body.style.backgroundColor = "yellow";
});
