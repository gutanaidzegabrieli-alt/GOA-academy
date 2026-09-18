// შექმენით ღილაკი, როცა ამ ჭილაკს დავაჭერთ უნდა გამოვარდეს alert box, "button clicked"

const alertButton = document.createElement("button");
alertButton.innerText = "Show Alert";
document.body.appendChild(alertButton);
alertButton.addEventListener("click", () => {
  alert("button clicked");
});
