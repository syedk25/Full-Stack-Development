/* Creating object */
var user = {
  name: "syed",
  skill: "Full Stack Web Development",
  isActive: true,
  age:  21,
  getUserInfo: function (role) {
    return `${this.name} has full user access, and his role is ${role}`;
  },
  greet: () => console.log("greetings"),
};

let target = { one: 1 };
let source = { two: 2 };

/* Accessing object */
console.log(user.getUserInfo("Super Admin"));
user.greet();

/* object functions */
console.log(Object.keys(user)); // return all keys
console.log(Object.values(user)); // return all values
console.log(Object.entries(user)); // return array of [key:value] pairs
console.log(Object.assign(target, source)); // copy from one to another
console.log(Object.freeze(user)); // makes object immutable
console.log(Object.seal(user)); // prevent add & remove allow modify

console.log(user.hasOwnProperty("skill")); // check if it is exist

/* Destructuring object */
let { name, skill } = user;
console.log(name, skill); // syed Full Stack Web Development

/* Renaming key */
let { name: fullname, skill: jobTitle } = user;
console.log(fullname, jobTitle); // syed Full Stack Web Development

/* Set Default */
let{age=21}=user; // if there is no key matches 
console.log(age) // 21