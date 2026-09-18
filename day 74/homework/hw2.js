////3) გაქვთ მოცემული ცვლადი Brand რომელიც შეიძლება უდრიდეს Ferrari,Bmw,Toyota,Ford.
//თუ brand არის Ferrari მაშინ გამოიტანე მისი წარმოშობის ქვეყანა მაგ: Italia.

let brand = "Ferrari";

switch(brand) {
  case "Ferrari":
    console.log("Italia");
    break;
  case "Bmw":
    console.log("Germany");
    break;
  case "Toyota":
    console.log("Japan");
    break;
  case "Ford":
    console.log("USA");
    break;
  default:
    console.log("უცნობი ბრენდი");
}