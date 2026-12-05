class User {
    constructor(name, email) {
        this.name = name;
        this.email = email;
        this.score = 0;
    }

    login() {
        console.log(`${this.name} has logged in`);

        return this;
    }

    logout() {
        console.log(`${this.name} has logged out`);

        return this;
    }

    incScore() {
        this.score += 1;

        console.log(`Your current score -> ${this.score}`);

        return this;
    }
}

class Admin extends User {
    constructor(name, email, role) {
        super(name, email);
        this.role = role;
    }
    deleteUser(user) {
        users = users.filter((u) => u.email !== user.email);
    }
}


const userOne = new User("Ahmed", "ahmed@gmail.com");
const userTwo = new User("Ali", "Ali@gmail.com");
const userAdmin = new Admin("admin", "admin@gmail.com", "role");

let users = [userOne, userTwo]

userAdmin.deleteUser(userTwo)

console.log(userAdmin)


// userOne.login().logout()
// userOne.incScore().login()
// console.log()
// userOne.incScore().incScore().incScore().login().logout()


// console.log(userOne);
// console.log(userTwo);

// console.log(userAdmin);

// class User {
//     constructor(name, email) {
//         this.name = name;
//         this.email = email
//     }

//     login() {
//         console.log("Login")
//     }

//     logout() {
//         console.log("Logout")
//     }
// }

// const userOne = new User('Ali', 'Ali@gmail.com')

// console.log(userOne)


// -------------------------------------------
// function CreateUser(name, email) {
//     this.name = name;
//     this.email = email
// }

// CreateUser.prototype.login = function () {
//     console.log("Login!");
// }

// CreateUser.prototype.logout = function () {
//     console.log("Logout!");
// }

// empty obj
// this -> empty obj
// return -> this

// const numbers = new Array(2);
// console.log(numbers)

// const userOne = new CreateUser('Ali', 'Ali@gmail.com')

// console.log(userOne)


// function x() {

// }
// x.prototype.y = '2'
// console.log(x.prototype)


// const userMethods = {
//     register: function () {
//         console.log("Register!");
//     },
//     login: function () {
//         console.log("Log in!");
//     },
//     logout: function () {
//         console.log("Log out!");
//     },
// };

// function createUser(name, email) {
//     const user = Object.create(userMethods);
//     user.name = name;
//     user.email = email;

//     return user;
// }


// const userOne = createUser("Ali", 'Ali@gmail.com')

// console.log(userOne)