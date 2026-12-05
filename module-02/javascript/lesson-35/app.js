
let obj1 = { name: 'Ali', age: 22, courses: ['AI', 'Web Dev'] };
let obj2 = { ...obj1 };

obj2.name = 'Ahmed';
obj2.courses[0] = 'Data Science'

console.log(obj1)
console.log(obj2)

// let arr = [1, 2, 3];

// let arr2 = [...arr];

// arr2[0] = 100;

// console.log(arr)
// console.log(arr2)

// let arr2 = [arr[0], arr[1], arr[2]];

// arr2[0] = 100;

// console.log(arr)
// console.log(arr2)




// -----------------------------------------
// let x = 10;
// let y = x;

// y = 20;

// console.log(x); // 10
// console.log(y); // 20


// let obj1 = { name: 'Ali', age: 22 };
// let obj2 = obj1;

// obj2.name = 'Ahmed';

// console.log(obj1)
// console.log(obj2)

// let arr = [10, 20, 30];
// let arr1 = arr;
// arr1[0] = 100;

// console.log(arr); // 10, 20, 30
// console.log(arr1); // 100, 20, 30








// --------------------------------------------------------
// let numbers = [10, 20, 30, 40, 50];

// // let filterNumbers = numbers.filter((number) => number < 30 ? true : false)
// let filterNumbers = numbers.filter((number) => number < 30);
// let modNumbers = filterNumbers.map(n => n + 10)


// console.log(numbers)
// console.log(filterNumbers)
// console.log(modNumbers)
// let modNumbers = numbers.map((number) => {
//     if (number < 30) {
//         return number + 10;
//     } else {
//         return number
//     }
// })

// console.log(modNumbers)

// let modNumbers = numbers.map((number) => {
//     if (number < 30) {
//         return number + 10;
//     } else {
//         return number
//     }
// })

// console.log(modNumbers)

// let modNumbers = numbers.map((number) => {
//     if (number < 30) {
//         return number + 10;
//     } else {
//         return number
//     }
// })

// console.log(modNumbers)

// let modNumbers = numbers.map((number) => number + 10)

// console.log(modNumbers)

// let copyNumbers = [];

// for (let i = 0; i < numbers.length; i++) {
//     copyNumbers.push(numbers[i] + 10)
// }

// console.log(numbers)
// console.log(copyNumbers)