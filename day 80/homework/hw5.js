// prompt-ით შემოატანინეთ მომხმარებელს რიცხვი. რამდენი რიცხვიც იქნება, იმდენი paragraph-ი შექმენით, მაგ: რიცხვი = 5, მაშინ: paragraph 1, paragraph 2, paragraph 3, paragraph 4, paragraph 5 (hint:  for ლუპში "paragraph + {index}")


let number = prompt("შეიყვანე რიცხვი");

for (let i = 1; i <= number; i++) {

    let paragraph = document.createElement("p");

    paragraph.textContent = "paragraph " + i;

    document.body.appendChild(paragraph);
}