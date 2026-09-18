// 5) შექმენით ფორმა, რომელსაც ექნება FirstName-ისა და LastName-ის ინფუთები. JavaScript-ით შეამოწმეთ, რომ ორივე ველში 
// შეყვანილი ტექსტი იწყებოდეს მხოლოდ დიდი ასოთი და არ შეიცავდეს ციფრებს ან სიმბოლოებს.
let menuItems = document.querySelectorAll(".menu li");

for (let i = 0; i < menuItems.length; i++) {
    menuItems[i].textContent += " *";
}