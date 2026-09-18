let form = document.getElementById("form");
let firstName = document.getElementById("firstName");
let lastName = document.getElementById("lastName");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    if (!namePattern.test(firstName.value)) {
        alert("FirstName უნდა იწყებოდეს დიდი ასოთი და არ უნდა შეიცავდეს ციფრებს ან სიმბოლოებს");
    }
    else if (!namePattern.test(lastName.value)) {
        alert("LastName უნდა იწყებოდეს დიდი ასოთი და არ უნდა შეიცავდეს ციფრებს ან სიმბოლოებს");
    }
    else {
        alert("ორივე სწორია!");
    }
});