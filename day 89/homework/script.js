// Image Slider

let images = [
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRovs_OQWWSPdvKqYpJiLSydhw_zdjARTlFOS7FkcU57w&s=10",
    "https://i.pinimg.com/736x/23/41/1a/23411a60fce08b7a30e942ec6f6ad1dd.jpg",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQmO4IwBNj0VKnNyRpaXYbJeWQ2e7yHUaUcRkROmdC8Q&s=10"
]

let currentImage = 0;

let sliderImage = document.getElementById("sliderImage");
let next = document.getElementById("next");
let prev = document.getElementById("prev");

if (sliderImage) {

    next.addEventListener("click", function() {
        currentImage++;

        if (currentImage >= images.length) {
            currentImage = 0;
        }

        sliderImage.src = images[currentImage];
    });

    prev.addEventListener("click", function() {
        currentImage--;

        if (currentImage < 0) {
            currentImage = images.length - 1;
        }

        sliderImage.src = images[currentImage];
    });
}


// Login

let loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        let username = document.getElementById("username").value;
        let password = document.getElementById("password").value;
        let message = document.getElementById("message");

        if (username == "" || password == "") {
            message.textContent = "Please fill in all fields";
            message.style.color = "red";
        }
        else {
            message.textContent = "Login successful!";
            message.style.color = "green";
        }

    });

}