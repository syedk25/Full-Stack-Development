//  Non premitive data types

// object ( collection of key value pairs)
let fruits={}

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

let method = names.concat("raju", "jhonny");

console.log(method);

