// შექმენით ნებისმიერი ორი ელემენტი, წამოიღეთ DOM-იდან და საბოლოოდ გამოიტანეთ console-ში
// ერთერთ თეგს შეუცვალეთ სტილი: ტექსტი გახადეთ ყვითელი ფერის, უკანა ფონი კი ღია მწვანე ფერის
// მეორე თეგს შეუცვალეთ სტილი: padding იყოს 40 პიქსელი, უკანა ფონი კი ცისფერი ფერის
// გაქვთ ელემენტები:
// <h1 class="heading">Greetings</h1>
// <p class="text">Hello</p>
// <p class="text">Hello</p>
// <p class="text">Hello</p>
// 4.1 პირველ ელემენტს შეუცვალეთ სტილი როგორც გინდათ
// 4.2 დანარჩენ ყველა .text თეგს ქონდეთ ერთნაირი სტილები
// 4.3 შეუცვალეთ ყველა ელემენტს textContent




heading.style.color = "red";
heading.style.backgroundColor = "black";


texts.forEach(text => {
    text.style.color = "blue";
    text.style.backgroundColor = "lightgray";
    text.style.padding = "20px";
});


heading.textContent = "Welcome";
texts.forEach(text => {
    text.textContent = "Hello World";
});