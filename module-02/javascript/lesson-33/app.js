// function CreateUser(name, email) {
//     this.name = name;
//     this.email = email;
// }

// CreateUser.prototype.login = function () {
//     console.log("Log in!");
// };

// CreateUser.prototype.logout = function () {
//     console.log("logout in!");
// };

// const userOne = new CreateUser("Ahmed", "Ahmed@gmail.com");
// const userTwo = new CreateUser("Ali", "Ali@gmail.com");

// console.log(userOne);
// console.log(userTwo);

// --------------------------------------------
// function CreateUser2(name, email) {
//   this.name = name;
//   this.email = email;
// }

// // empty obj
// // this -> empty obj
// // return -> this
// const user = new CreateUser2("Ali", "Ali@gmail.com");
// console.log(user)

// --------------------------------------------------
// function user(name, email) {
//   return { name, email };
// }

// if (user.prototype) {
//     console.log("Yes");
// } else {
//     console.log("NO")
// }

// console.log(user.prototype);

// user.prototype.abc = "test";

// console.log(user.prototype);
// console.log(user("Ahmed", "ahmed@gmail.com"))

const userMethods = {
    register: function () {
        console.log("Register!");
    },
    login: function () {
        console.log("Log in!");
    },
    logout: function () {
        console.log("Log out!");
    },
};

function createUser(name, email) {
    const user = Object.create(userMethods)
    user.name = name;
    user.email = email;

    return user;
}

const userOne = createUser("Ahmed", "Ahmed@gmail.com");
const userTwo = createUser("Ali", "Ali@gmail.com");

console.log(userOne);
console.log(userTwo);


// ---------------------------------------------------------
// const obj1 = {
//     key1: "Value 1",
//     key2: "Value 2",
//     nestedKey: {
//         key4: 'Value 4'
//     }
// };

// console.log(obj1.key4?.key5)

// const obj2 = Object.create(obj1)
// obj2.key3 = 'Value 3'

// console.log(obj2)
// console.log(obj2.key3)
// console.log(obj2.key1)



// console.log(obj1.key1)
// console.log(obj2.key3)
// console.log(obj2.key1)

// const obj2 = Object.create(obj1)
// obj2.key3 = "value3"

// console.log(obj1)
// console.log(obj2)
// // const obj2 = {
// //   key3: "Value 3",
// // };

// console.log(obj1.key1);
// console.log(obj2.key1);


// const userMethods = {
//     register: function () {
//         console.log("Register!");
//     },
//     login: function () {
//         console.log("Login!");
//     },
//     logout: function () {
//         console.log("Logout!");
//     },
// }

// -----------------------------------------------------------------

// function createUser(name, email) {
//     const user = {
//         name: name,
//         email: email,
//         login: userMethods.login,
//         logout: userMethods.logout
//     };

//     return user;
// }

// const userOne = createUser("Ahmed", "Ahmed@gmail.com");
// const userTwo = createUser("Ali", "Ali@gmail.com");

// console.log(userOne);
// console.log(userTwo);


// function createUser(name, email) {
//     const user = {
//         name: name,
//         email: email,
//         login: function () {
//             console.log("Login!");
//         },
//         logout: function () {
//             console.log("Logout!");
//         },
//     };

//     return user;
// }

// const userOne = createUser("Ahmed", "Ahmed@gmail.com");
// const userTwo = createUser("Ali", "Ali@gmail.com");

// console.log(userOne);
// console.log(userTwo);


// const userOne = {
//     name: 'Ali',
//     email: 'Ali@gmail.com',
//     class: {
//         marks: 80,
//         courses: {
//             'AI': true,
//             'WEB': true
//         },
//         checkCurrentCourse: function () {
//             console.log(this)
//         }
//     },
//     login: function () {
//         console.log(this)
//         console.log(`${this.name} Login!`);
//     },
//     logout: function () {
//         console.log("Logout!");
//     },
// };

// userOne.class.checkCurrentCourse()

// const userTwo = {
//     name: 'Ahmed',
//     email: 'Ahmed@gmail.com',
//     login: function () {
//         console.log(this)
//         console.log(`${this.name} Login!`);
//     },
//     logout: function () {
//         console.log("Logout!");
//     },
// };

// userOne.login()



// const userOne = {
//     name: "Ahmed",
//     email: "ahmed@gmail.com",
//     login: function () {
//         console.log("Login!");
//     },
//     logout: function () {
//         console.log("Logout!");
//     },
// };


// function createUser(name, email) {
//     let user = {}
//     user.name = name;
//     user.email = email;
//     user.login = function () {
//         console.log("Login!");
//     };
//     user.logout = function () {
//         console.log("Logout!");
//     };

//     return user
// }

// const userOne_ = createUser('Zubair', 'zubair@gmail.com');

// console.log(userOne_)


// const userOne = {
//     name: "Ali",
//     age: 20,
//     login: () => {
//         console.log(this)
//         console.log("Login!")
//     }
// }

// userOne.login.call(userOne)

// userOne.login()
// console.log(userOne)


// ---------------------------------------------------
// function login(x, y) {
//     console.log(x, y)
//     console.log(`${this.name} has been logged in`)
// }

// function logout() {
//     console.log(`${this.name} Logout!`)
// }


// const userOne = {
//     name: "Ali",
//     age: 20,
//     login,
//     logout
// }

// const userTwo = {
//     name: "Ahmed",
//     age: 22,
//     login,
//     logout
// }

// login.call(userOne, 2, 4)
// login.apply(userTwo, [2, 4])

// let bFn = login.bind(userOne, 4, 5)

// console.log(bFn)
// bFn()

// function login() {
//     console.log('curr ->', this)
//     console.log(`${this.name} has been logged in`)
// }

// function logout() {
//     console.log(`${this.name} Logout!`)
// }


// const userOne = {
//     name: "Ali",
//     age: 20,
//     login,
//     logout
// }

// const userTwo = {
//     name: "Ahmed",
//     age: 22,
//     login,
//     logout
// }

// userOne.login.call(userTwo)

// console.log(window)
// userOne.login()
// userTwo.login()
// console.log(userOne)



// login()
// login.call(userOne)
// login.call(userTwo)

// ------------------------------------------------------------------------------
// function login() {
//     console.log(`${this.name} has been logged in`)
// }

// function logout() {
//     console.log(`${this.name} Logout!`)
// }


// const userOne = {
//     name: "Ali",
//     age: 20,
//     login: login,
//     logout: logout
// }

// const userTwo = {
//     name: "Ahmed",
//     age: 22,
//     login: function () {
//         console.log(`${this.name} has been logged in`)
//     },
//     logout: function () {
//         console.log("Logout")
//     }
// }

// // console.log(this)
// // console.log(window)
// userOne.login()
// userTwo.login()
// // console.log(userOne)