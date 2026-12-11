const name = "Alice";
const age = 25;

// Traditional way (concatenation)
const oldWay = "Hello, my name is " + name + " and I am " + age + " years old.";

// Modern way (Template Literal)
const newWay = `Hello, my name is ${name} and I am ${age} years old.`;

// Multi-line support without adding "\n"
const multiLine = `This is line one.
This is line two.`;

// String functions

const text = "JavaScript";
console.log(text.length); // 10
console.log(text.includes("Script")); // true

const email = "  User@Company.com  ";
console.log(email.trim().toLowerCase()); // "user@company.com"

const tags = "js,html,css";
const tagsArray = tags.split(",");
console.log(tagsArray); // ["js", "html", "css"]

var name1 = `Mehmood`;
var msg = `It's ${name1} birthday?`;
console.log(msg.charAt(1));
console.log(msg.endsWith("y"));
console.log(msg.includes("birth"));

/* String Functions */
let str="Hello World!"
console.log(str.length)

/* Accessing Character */
console.log(str.charAt(1));

/* Searching in String */

console.log(str.indexOf("H"))

console.log(str.includes("!"))

console.log(str.startsWith("H"))

console.log(str.endsWith("!"))

/* Extracting from string */

console.log(str.slice(0,4))

console.log(str.substring(0,5));

/* Repeating String */

console.log("hi".repeat(3))

/* modifying */

console.log(str.toUpperCase())
console.log(str.toLowerCase())
console.log(str.replace("!","?"))
console.log(str.trim())

/* Splitting & Joining */
/* String to Array */

let fruits="apple,banana,mango"
let arrayFruit=fruits.split(",");
console.log(arrayFruit);

