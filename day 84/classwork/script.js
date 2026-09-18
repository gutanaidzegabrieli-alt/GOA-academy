const form = document.getElementById("form");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");

const message = document.getElementById("message");


form.addEventListener("submit", function(event) {

    event.preventDefault();


    if (
        nameInput.value === "" ||
        emailInput.value === "" ||
        passwordInput.value === ""
    ) {

        message.textContent = "შეავსე ყველა ველი!";
        message.style.color = "red";

    } else {

        message.textContent = "წარმატებით გაიგზავნა!";
        message.style.color = "green";

        form.reset();
    }

});