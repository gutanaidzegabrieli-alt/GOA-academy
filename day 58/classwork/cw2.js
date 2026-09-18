//2) დაწერეთ ფუნქცია სადაც რიცხვს აიყვანთ კვადრატში თუ იგი დადებითია და თუ უარყოფითი აიყვანეთ კუბში.

function checkNumber(num) {
    if (num > 0) {
        return num ** 2;
    } else {
        return num ** 3;
    }
}
