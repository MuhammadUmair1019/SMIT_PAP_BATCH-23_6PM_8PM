// https://app.notion.com/p/JavaScript-Map-Objects-42c44f8252fa80b4861dd662b7200b1d?source=copy_link

const first = {}
console.log(first == first);

const original = {
    name: "Ali",
    address: {
        city: "Karachi"
    }
};

const copy = { ...original };

copy.name = "Ahmed";

console.log(original.name);
// Ali

copy.address.city = "Lahore";

console.log(original)
console.log(copy)
// console.log(original.address.city);
// Lahore
// const obj = {
//     a: 10,
//     b: 20
// };


// console.log(obj.hasOwnProperty("a")); // true
// console.log(obj.hasOwnProperty("toString")); // false

// console.log("a" in obj); // true
// console.log("c" in obj); // false

// const map = new Map();






// console.log(typeof NaN)
// map.set(NaN, "value");

// console.log(map.get(NaN))

// console.log(map.has(NaN)); // true

// const map = new Map();

// map.set("name", "Ali");
// map.set("age", 22);

// map.forEach((v, k) => {
//     console.log(k, v)
// })

// const obj = {
//     name: 'Ahmed',
//     age: 22,
// }

// Object.entries(obj).forEach(([k, v]) => {
//     console.log(k, v)
// })

// -------------------------------------------
// const obj = {
//     name: 'Ahmed',
//     age: 22,
// }

// for (let k in obj) {
//     console.log(k, obj[k])
// }

// console.log(Object.entries(obj))
// for (let [k, v] of Object.entries(obj)) {
//     console.log(k, v)
// }

// map.set("name", "Ali");
// map.set("age", 22);

// for (let [k, v] of map) {
//     console.log(k, v)
// }


// console.log(map.entries())
// console.log(map.keys())
// console.log(map.values())
// map.delete("name")
// console.log(map.has("name"))
// console.log(map.has("names"))
// map.clear()

// console.log(map)


// ----------------------------------------
// const obj = {
//     name: 'Ahmed',
//     age: 22,
// }

// delete obj.age

// console.log(obj)

// console.log(Object.keys(obj).length)
// console.log(Object.keys(obj))
// console.log(Object.values(obj))


// const first = {};
// const second = {};

// map.set(first, "First");
// map.set(second, "Second");
// map.set(true, "Boolean");

// console.log(map.get(first))
// console.log(map.get(second))
// console.log(map.get(true))

// const first = {};
// const second = {};

// map.set(first, "First");
// map.set(second, "Second");
// map.set(true, "Boolean");

// console.log(map.get(first))
// console.log(map.get(second))
// console.log(map.get(true))



// ----------------------------------------------------------
// const map = new Map();

// map.set("name", "Ahmed")
// map.set("age", 22)


// console.log(map.get("name"))
// console.log(map.get("age"))
// console.log(map)




// ----------------------------------------------
// const obj = {
//     name: 'Ahmed',
//     age: 22,
// }

// obj.city = "Karachi"

// console.log(obj)
// console.log(Object.keys(obj))
// console.log(obj[1])

