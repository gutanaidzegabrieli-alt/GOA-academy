let form = document.getElementById("form");
let email = document.getElementById("email");
let age = document.getElementById("age");
let phone = document.getElementById("phone");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    if (!email.value.includes("@") || !email.value.includes(".")) {
        alert("Email არასწორია");
    } 
    else if (age.value <= 18) {
        alert("ასაკი უნდა იყოს 18-ზე მეტი");
    } 
    else if (!/^[0-9]+$/.test(phone.value) || !phone.value.startsWith("5")) {
        alert("ტელეფონი უნდა შედგებოდეს მხოლოდ ციფრებისგან და იწყებოდეს 5-იანით");
    } 
    else {
        alert("ყველაფერი სწორია!");
    }
});