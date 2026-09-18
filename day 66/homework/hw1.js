// შექმენით საფულის ობიექტი, გადააწოდეთ მფლობელის სახელი, და ბალანსი (რამდენი თანხაა ბარათზე), შეემდგომ დაამატეთ 
// ფუნქციები: addMoney, რომელიც მიიღებს არგუმენტ amount-ს, რომელიც ბალანსს უნდა დაემატოს. შემდეგ კი შექმენით მეორე 
// ფუნქცია spendMoney, რომელიც მიიღებს არგუმენტ amount-ს: balance - amount


const wallet = {
    owner: "Nika",
    balance: 100,

    addMoney(amount) {
        this.balance += amount;
    },

    spendMoney(amount) {
        this.balance -= amount;
    }
};

wallet.addMoney(50);
wallet.spendMoney(30);

console.log(wallet.balance);