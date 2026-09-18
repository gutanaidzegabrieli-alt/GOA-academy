//აიღეთ ნებისმიერი რიცხვების მასივი, თუ რიცხვი იყოფა სამზე, მისი მნიშვნელობა გახდეს 3, თუ 5ზე იყოფა გახდეს 5
//სხვა შემთხვევაში 0

const transformArray = (arr) => {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 3 === 0) {
      arr[i] = 3;
    } else if (arr[i] % 5 === 0) {
      arr[i] = 5;
    } else {
      arr[i] = 0;
    }
  }
  return arr;
};

