//გაქვთ მასივი:
//const users = [
  //  {id: 1, name: "gio", email: "example1@email.com"},
    //{id: 2, name: "luka", email: "example2@yahoo.com"},
    //{id: 3, name: "tako", email: "example3@email.com"}
//]
//map ის გამოყენებით გამოიტანეთ მხოლოდ ემაილები

const users = [
    {id: 1, name: "gio", email: "example1@email.com"},
    {id: 2, name: "luka", email: "example2@yahoo.com"},
    {id: 3, name: "tako", email: "example3@email.com"}
];

const emails = users.map(user => user.email);

console.log(emails);