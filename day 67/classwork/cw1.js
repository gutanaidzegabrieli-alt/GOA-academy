//*დაწერეთ Linear Search-ის კოდი, მასივი იყოს ასეთი: [12, 5, 78, 45, 11, 8, 34]*/

function linearSearch(arr, target) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === target) {
            return i; 
        }
    }
    return -11;
}

const array = [12, 5, 78, 45, 11, 8, 34];
const targetValue = 1;

const result = linearSearch(array, targetValue);