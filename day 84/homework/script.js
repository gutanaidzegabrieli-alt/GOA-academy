let form = document.forms[0];

form.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = form.elements.name;
    let email = form.elements.email;
    let password = form.elements.password;

    let errors = document.getElementsByClassName("error");

    errors[0].textContent = "";
    errors[1].textContent = "";
    errors[2].textContent = "";

    let correct = true;

    if (name.value == "") {
        errors[0].textContent = "Name ველი ცარიელია";
        correct = false;
    }

    if (email.value == "") {
        errors[1].textContent = "Email ველი ცარიელია";
        correct = false;
    }

    if (password.value == "") {
        errors[2].textContent = "Password ველი ცარიელია";
        correct = false;
    }
    else if (password.value.length <= 8) {
        errors[2].textContent = "პაროლი 8 ასოზე მეტი უნდა იყოს";
        correct = false;
    }

    if (correct == true) {
        alert("წარმატებით დარეგისტრირდი");

        name.value = "";
        email.value = "";
        password.value = "";
    }
});