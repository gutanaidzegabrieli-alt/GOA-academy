//გავქთ მასივი: const textContents = ["hi", "bye", "hello", "world"];, ყველა ტექსტისთვის დაამატეთ თითო სათაური
const textContents = ["hi", "bye", "hello", "world"];
const container = document.createElement("div");
textContents.forEach(text => {
    const heading = document.createElement("h1");
    heading.textContent = text;
    container.appendChild(heading);
});
document.body.appendChild(container);