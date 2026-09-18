// 5)let scores = [45, 90, 67, 32, 100, 78, 55, 88, 40, 95]; შექმენი პროგრამა, რომელიც: დაითვლის ყველა მოსწავლის ქულების ჯამს 
// --> let sum = 0. გამოთვლის საშუალო ქულას --> შეინახეთ ცვლადდში --> avarage . დაითვლის ჩაჭრილი მოსწავლეების რაოდენობას. 
// ჩაჭრილია მოსწავლე, რომელსაც 50-ზე ნაკლები ქულა აქვს , მათ ოდენობა შეინახეთ ცვლადში failedStudents = 0. იპოვის ყველაზე 
// მაღალ და ყველაზე დაბალ ქულას შეინახეთ ცვლადებში. მასივის ყველა ქულას შეამოწმებს და დაბეჭდავს --> : 90 ან მეტი — "Excellent"
//  70-დან 89-მდე — "Good" 50-დან 69-მდე — "Passed" 50-ზე ნაკლები — "Failed" შექმნის ახალ მასივს, რომელშიც მხოლოდ 80-ზე 
//  მაღალი ქულები იქნება დაგჭირდებათ ცარიელი მასივი და .push(). უკუღმა ციკლით დაბეჭდავს ყველა ქულას. დაითვლის, რამდენი 
//  მოსწავლე იღებს საშუალოზე მაღალ ქულას--
// > შეადარებთ სიის თითოეულ ელემენტს ზემოთ გამოთვლილ საშვალო ქულას და დაითვლით 
//  ცვლადში moreThanAvarageScoreCount = 0.


let scores = [45, 90, 67, 32, 100, 78, 55, 88, 40, 95];

let sum = 0;
let failedStudents = 0;
let highestScore = scores[0];
let lowestScore = scores[0];
let highScores = [];
let moreThanAvarageScoreCount = 0;


for (let i = 0; i < scores.length; i++) {

    sum = sum + scores[i];

    if (scores[i] < 50) {
        failedStudents++;
    }

    if (scores[i] > highestScore) {
        highestScore = scores[i];
    }

    if (scores[i] < lowestScore) {
        lowestScore = scores[i];
    }


    if (scores[i] >= 90) {
        console.log(scores[i], "Excellent");
    } else if (scores[i] >= 70) {
        console.log(scores[i], "Good");
    } else if (scores[i] >= 50) {
        console.log(scores[i], "Passed");
    } else {
        console.log(scores[i], "Failed");
    }


    if (scores[i] > 80) {
        highScores.push(scores[i]);
    }
}

let avarage = sum / scores.length;

for (let i = 0; i < scores.length; i++) {
    if (scores[i] > avarage) {
        moreThanAvarageScoreCount++;
    }
}

console.log("ჯამი:", sum);
console.log("საშუალო:", avarage);
console.log("ჩაჭრილი მოსწავლეები:", failedStudents);
console.log("ყველაზე მაღალი ქულა:", highestScore);
console.log("ყველაზე დაბალი ქულა:", lowestScore);
console.log("80-ზე მაღალი ქულები:", highScores);
console.log("საშუალოზე მაღალი ქულების რაოდენობა:", moreThanAvarageScoreCount);

for (let i = scores.length - 1; i >= 0; i--) {
    console.log(scores[i]);
}