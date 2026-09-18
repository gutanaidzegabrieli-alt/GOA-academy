let names = ["goga", "NIKA", "ana", "Giorgi", "MARIAM", "dato"];

let scores = [85, 42, 96, 67, 51, 73];

let failedStudents = 0;
let scoresOver80Sum = 0;
let highestScore = scores[0];
let highestScoreStudent = names[0];
let sum = 0;

for (let i = 0; i < names.length; i++) {

    names[i] = names[i].trim().toLowerCase();
    names[i] = names[i][0].toUpperCase() + names[i].slice(1);

  
    sum = sum + scores[i];

    if (scores[i] >= 90) {
        console.log(names[i], "Excellent");
    } else if (scores[i] >= 75) {
        console.log(names[i], "Very Good");
    } else if (scores[i] >= 60) {
        console.log(names[i], "Good");
    } else if (scores[i] >= 50) {
        console.log(names[i], "Passed");
    } else {
        console.log(names[i], "Failed");
    }

    if (scores[i] < 50) {
        failedStudents++;
    }

   
    if (scores[i] > 80) {
        scoresOver80Sum = scoresOver80Sum + scores[i];
    }

 
    if (scores[i] > highestScore) {
        highestScore = scores[i];
        highestScoreStudent = names[i];
    }
}


let average = sum / scores.length;

console.log("ჩაჭრილი მოსწავლეები:", failedStudents);
console.log("80-ზე მაღალი ქულების ჯამი:", scoresOver80Sum);
console.log("ყველაზე მაღალი ქულა:", highestScore);
console.log("მოსწავლე:", highestScoreStudent);
console.log("საშუალო ქულა:", average);

for (let i = names.length - 1; i >= 0; i--) {
    console.log(names[i], scores[i]);
}