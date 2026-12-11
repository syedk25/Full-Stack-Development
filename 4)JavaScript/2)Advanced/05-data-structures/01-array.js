var students = ["Ali", "BSIT", "5th", 90, true];
console.log(students);
students.pop();
console.log(students);

students.unshift(1);
console.log(students);
students.shift();
console.log(students);

// var employees = new Array("Waleed", "Usman", "John", "Jacob", "Wajid");

// console.log(employees);
// employees[1] = "Khalid";
// console.log(employees);

var myNumbers = [3, 7, 9, 15, 38, 94, 36, 85, 25, 24];
console.log(myNumbers.fill("Hello Wolrd", 2, 7));

var myNumbers = [3, 7, 9, 15, 38, 94, 36, 85, 25, 24];

// console.log(myNumbers.slice(1,5));

myNumbers.splice(1, 3, "Hello", "World");
console.log(myNumbers);

// arrays ( collection of same datatype in sequence )
let names = ["jhon", "thomas", "jack"];

console.log(names); //
console.log(names[1]);
names[2] = "ram";

console.log(names);

let ages = [18, 22, 24, 25, 27];

console.log(ages[0]);

let all = ["jhon", "thomas", "jack", 18, 22, 24];
console.log(all);

console.log(names.length);

// Array methods
let addedItem = names.push("kushal");
let popedItem = names.pop();
let JoinedItem = names.join("-");
let IndexOfItem = names.indexOf("thomas");
let addAtFirst = names.unshift("king");
let removeAtFirst = names.shift();

console.log(names.concat(4,4))

let method = names.concat("raju", "jhonny");

console.log(method);
