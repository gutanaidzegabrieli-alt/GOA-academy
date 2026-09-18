//6) შექმენი სეტი სადაც გექნება 3 ელემენტი შემდგომ დაამატე სეტში "Hello"  ამოშალე რაიმე ელემენტი , შეამოწმე არის თუ არა "js" სეტში და ბოლოს გაზომე სულ რამდენი ელმენეტია სეტში.

let mySet = new Set(["car", "world", "js"]);
mySet.add("Hello");
mySet.delete("world");
if (mySet.has("js")) {
  console.log("js exists in the set");
}
console.log(mySet.size);