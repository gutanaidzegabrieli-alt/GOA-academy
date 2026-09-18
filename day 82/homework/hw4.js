// შექმენით ოთხკუთხედი (რომელიც თავიდან თეთრი იქნება). შემდეგ შექმენით 5 სხვადასხვა ღილაკი, ყველა იქნება სხვადასხვა ფერის. თუ მაგალითად დავაჭერთ ლურჯი ფერის ღილაკს, არსებული ყუთი უნდა გალურჯდეს. მსგავსი რამ უნდა მოხდეს ყველა ფერის ღილაკზე დაჭერისას


const box = document.createElement("div");
box.style.width = "100px";
box.style.height = "100px";
box.style.backgroundColor = "white";
document.body.appendChild(box);
const colors = ["red", "blue", "green", "yellow", "purple"];
colors.forEach(color => {
  const colorButton = document.createElement("button");
  colorButton.innerText = color;
  document.body.appendChild(colorButton);
  colorButton.addEventListener("click", () => {
    box.style.backgroundColor = color;
  });
});
