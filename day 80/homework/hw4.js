//გაქვთ მასივი: const animals = ["კატა", "ძაღლი", "კურდღელი", "ლომი"];, ამჯერად ყველა ელემენტი სათითაოდ მოათავსეთ დანომრილ სიაში

const animals = ["კატა", "ძაღლი", "კურდღელი", "ლომი"];

let ol = document.createElement("ol");

for (let i = 0; i < animals.length; i++) {

    let li = document.createElement("li");

    li.textContent = animals[i];

    ol.appendChild(li);
}

document.body.appendChild(ol);