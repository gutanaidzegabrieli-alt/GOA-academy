//4) შექმენით ცვლადი wheather რომელიც უდრიდეს იქნება sun,rain ან snow თუ sun - გამოიტანე "გაიკეთე მზისდამცავი სათვალე", rain - "აიღე ქოლგა", snow - "გარეთ სიცივეა და ამიტომ თბილად ჩაიცვით".
 
let weather = "sun";

switch(weather) {
  case "sun":
    console.log("გაიკეთე მზისდამცავი სათვალე");
    break;
  case "rain":
    console.log("აიღე ქოლგა");
    break;
  case "snow":
    console.log("გარეთ სიცივეა და ამიტომ თბილად ჩაიცვით");
    break;
  default:
    console.log("უცნობი ამინდი");
}
