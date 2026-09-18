let character = document.getElementById("character");
let text = document.getElementById("text");

let x = 300;
let y = 200;


character.addEventListener("click", function() {
    text.textContent = "გამარჯობა!";
});


document.addEventListener("keydown", function(event) {

    if (event.key == "ArrowUp") {
        y -= 10;
    }

    if (event.key == "ArrowDown") {
        y += 10;
    }

    if (event.key == "ArrowLeft") {
        x -= 10;
    }

    if (event.key == "ArrowRight") {
        x += 10;
    }

    character.style.left = x + "px";
    character.style.top = y + "px";

    if (event.code == "Space") {
        character.classList.add("jump");

        setTimeout(function() {
            character.classList.remove("jump");
        }, 1000);
    }

});