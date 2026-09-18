// 2)შექმენით arrow ფუნქცია რომელსაც გადაეცემა ერთ პარამეტრი name ფუნქციამ უნდა შეამოწმოს if else ით იწყება თუ 
// არა ეს სახელი "გ" ასოზე , თუ იწყება დააბრუნე good name სხვა შემთხვევაში დააბრუნე "still good name"

const checkName = (name) => {
    if (name.startsWith("გ"))
    {return "good name";}
    else {return "still good name";}
} 

console.log(checkName("გაბრიელი"));
console.log(checkName("ნიკა"));