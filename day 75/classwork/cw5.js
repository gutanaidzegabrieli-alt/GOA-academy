
//5) შექმენით სია ["hello","world","js","html","css"] და დაამატეთ სიაში რაიმე სტრინგი  და ბოლოს შეამოწმეთ არის თუ არა "js" სიაში და თუ არის რომელ ინდექსზეა იგი.

let arr = ["hello", "world", "js", "html", "css"];
arr.push("newString");
if (arr.includes("js")) {
  console.log( arr.indexOf("js"));
}