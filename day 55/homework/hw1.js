//დაწერეთ კოდი, რომელიც აიღებს მასივს [1,2,3,4,5], თითოეული ელემენტი გაამრავლოს 2-ზე და გამოიტანოს შედეგი,
//დაწერეთ კოდი, რომელიც აიღებს მასივს [10,15,20,25], თუ რიცხვი მეტია 18-ზე, გამოიტანოს "yes", სხვა შემთხვევაში "no",
//დაწერეთ კოდი, რომელიც აიღებს მასივს [3,6,9,12], ყველა რიცხვის ჯამი გამოთვალოს,
//დაწერეთ კოდი, რომელიც აიღებს მასივს [2,4,6,8], თუ რიცხვი იყოფა 4-ზე, გამოიტანოს true, სხვა შემთხვევაში false,
//დაწერეთ კოდი, რომელიც აიღებს მასივს [7,14,21,28], თითოეული ელემენტი გაყოს 7-ზე და გამოიტანოს შედეგი,
//დაწერეთ კოდი, რომელიც აიღებს მასივს [1,3,5,7], და დაითვალოს რამდენი კენტი რიცხვია,
//დაწერეთ კოდი, რომელიც აიღებს მასივს [2,5,8,11], თუ რიცხვი ნაკლებია 6-ზე, გამოიტანოს "low", სხვა შემთხვევაში "high",
//დაწერეთ კოდი, რომელიც აიღებს მასივს [4,9,16,25], თითოეული რიცხვიდან გამოიტანოს მისი კვადრატული ფესვი,
//დაწერეთ კოდი, რომელიც აიღებს მასივს [100,200,300], ყველა ელემენტი გაყოს 10-ზე და გამოიტანოს შედეგი,
//დაწერეთ კოდი, რომელიც აიღებს მასივს [1,2,3,4,5], და გამოიტანოს მხოლოდ ლუწი რიცხვები

//1

masive = [1,2,3,4,5]
for (let i = 0; i < masive.length; i++) {
    console.log(masive[i] * 2);
}


//2

masive = [10,15,20,25]
for (let i = 0; i < masive.length; i++) {
    if (masive[i] > 18) {
        console.log("yes");
    } else {
        console.log("no");
    }
}


//3

masive = [3,6,9,12]
let sum = 0
for (let i = 0; i < masive.length; i++) {
    sum += masive[i];
}
console.log(sum);


//4

masive = [2,4,6,8]
for (let i = 0; i < masive.length; i++) {
    if (masive[i] % 4 === 0) {
        console.log(true);
    } else {
        console.log(false);
    }
}


//5

masive = [7,14,21,28]
for (let i = 0; i < masive.length; i++) {
    console.log(masive[i] / 7);
}


//6

masive = [1,3,5,7]
let count = 0
for (let i = 0; i < masive.length; i++) {
    if (masive[i] % 2 === 0) {
        count++;
    }
}
console.log(count);




//7

masive = [2,5,8,11]
for (let i = 0; i < masive.length; i++) {
    if (masive[i] < 6) {
        console.log("low");
    } else {
        console.log("high");
    }
}




//8

masive = [4,9,16,25]
for (let i = 0; i < masive.length; i++) {
    console.log(Math.sqrt(masive[i]));
}


//9

masive = [100,200,300]
for (let i = 0; i < masive.length; i++) {
    console.log(masive[i] / 10);
}


//10

masive = [1,2,3,4,5]
for (let i = 0; i < masive.length; i++) {
    if (masive[i] % 2 === 0) {
        console.log(masive[i]);
    }
}