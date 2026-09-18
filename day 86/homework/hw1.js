
//1) კომენტარის სახით ახსენით რა არის ჩაშენებული document JS-ში, ასევე რისთვის გამოიყენება getElementById(), 
// getElementByClassName(), querySelector() და ა.შ.

// document არის ჩაშენებული ობიექტი JavaScript-ში,
// რომლის საშუალებითაც შეგვიძლია HTML დოკუმენტთან მუშაობა.

// getElementById() — HTML-დან ელემენტს წამოიღებს მისი id-ს მიხედვით.

// getElementsByClassName() — HTML-დან წამოიღებს ყველა ელემენტს,
// რომელსაც მითითებული class აქვს.

// querySelector() — აბრუნებს პირველ ელემენტს,
// რომელიც მითითებულ CSS selector-ს ემთხვევა.

// querySelectorAll() — აბრუნებს ყველა ელემენტს,
// რომელიც მითითებულ CSS selector-ს ემთხვევა


//2) კომენტარების სახით ახსენით რა არის HTML-ის კოლექცია და რა შემთხვევაში ვღებულობთ მას?


// მას ვიღებთ მაშინ, როდესაც რამდენიმე HTML ელემენტს ვწვდებით,
// მაგალითად getElementsByClassName() მეთოდის გამოყენებისას.

// მაგალითად:
// document.getElementsByClassName("text-item")
// ეს დაგვიბრუნებს ყველა ელემენტს,
// რომელსაც აქვს class="text-item".


//3) შექმენით ფორმა, რომელსაც ექნება Password და Confirm Password ინფუთები. JavaScript-ით, შეამოწმეთ მათი დამთხვევა — 
// თუ არ ემთხვევა ჩარჩო გააწითლეთ, ხოლო დამთხვევისას გაამწვანეთ.


let paragraphs = document.getElementsByClassName("text-item");

for (let i = 0; i < paragraphs.length; i++) {
    paragraphs[i].style.color = "blue";
}