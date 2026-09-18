let form = document.getElementById("form");
let username = document.getElementById("username");
let error = document.getElementById("error");

form.addEventListener("submit", function(event) {
    if (username.value.length < 5 || username.value.length > 15) {
        event.preventDefault();
        error.textContent = "Username უნდა იყოს 5-დან 15 სიმბოლომდე";
    }
});