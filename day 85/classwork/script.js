function welcome() {
    alert("კეთილი იყოს თქვენი მობრძანება Coffee House-ში!");
}

function sayHello() {
    let name = document.getElementById("name").value;
    let text = document.getElementById("text");

    if (name === "") {
        text.innerHTML = "გთხოვთ, შეიყვანეთ სახელი!";
    } else {
        text.innerHTML = "მადლობა, " + name + "!";
    }
}