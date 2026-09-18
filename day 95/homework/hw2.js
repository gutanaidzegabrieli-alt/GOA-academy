// 9)let x = 10;

// function outer() {
//     let x = 20;

//     function middle() {
//         let y = 30;

//         function inner() {
//             let x = 40;

//             console.log(x);
//             console.log(y);
//         }

//         inner();
//     }

//     middle();
// }

// outer();

// დავალება:

// რა დაიბეჭდება?
// inner()-ში რომელი x გამოიყენება?
// თუ inner()-დან let x = 40 წავშლით, რომელი x იქნება გამოყენებული?
// თუ middle()-დანაც წავშლით let y = 30-ს, რა მოხდება console.log(y)-ზე

// console.log(y)-ზე მოხდება ReferenceError, რადგან y ცვლადი აღარ იქნება ხელმისაწვდომი.
// inner()-ში გამოყენებული იქნება x = 40, რადგან ის არის ყველაზე ახლოს მდებარე Scope-ში.
// middle()-ში გამოყენებული იქნება x = 20, რადგან inner()-ში x = 40 აღარ იქნება ხელმისაწვდომი.
