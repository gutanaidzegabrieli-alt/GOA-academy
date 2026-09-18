const cube = document.getElementById("cube");


let position = 0;


function moveRight() {

    position += 50;

    cube.style.left = position + "px";

}


function moveLeft() {

    position -= 50;

    cube.style.left = position + "px";

}



function moveTop() {

    position -= 50;

    cube.style.left = position + "px";

}




function moveBottom() {

    position = 50;

    cube.style.left = position + "px";

}