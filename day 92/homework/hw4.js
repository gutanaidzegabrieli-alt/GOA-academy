// 4)let username = "adminGoga";

// ცარიელია → "Username is empty"
// იწყება "admin"-ით → "Admin"
// იწყება "user"-ით → "User"
// სხვა შემთხვევაში → "Unknown user"

let username = "adminGoga";

let result = username === "" ? "Username is empty" :
             username.startsWith("admin") ? "Admin" :
             username.startsWith("user") ? "User" :
             "Unknown user";

console.log(result);