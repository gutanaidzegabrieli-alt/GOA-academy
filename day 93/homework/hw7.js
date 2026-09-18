// 7)შექმენი ფუნქცია:

// calculateDiscount(price, discount = 10)

// ფუნქციამ უნდა გამოითვალოს ფასდაკლების შემდეგ დარჩენილი თანხა.

function calculateDiscount(price, discount = 10) {
    const discountAmount = (price * discount) / 100;
    return price - discountAmount;
}
console.log(calculateDiscount(100));
console.log(calculateDiscount(200,));
console.log(calculateDiscount(150,));
console.log(calculateDiscount(80));