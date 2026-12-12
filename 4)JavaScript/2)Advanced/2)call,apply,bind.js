// used to controll the values of this keyword

//-----------------------------------------------------------
/* Normal Function */
function greet1(name, city) {
  console.log(`Hi, my name is ${name} and I live in ${city}`);
}
greet1("lion", "jungle"); // Hi, my name is lion and I live in jungle

//--------------------------------------------------------------

// call()  used to borrow variable/method from other object
// bind the object with method
let name = "mahatheer",
  city = "MDK";
const person = { name: "syed", city: "solamadevi" };
function greet(name) {
  console.log(`Hi, my name is ${name} and I live in ${this.city}`);
}
greet.call(person, name); // person is now binded with this method
// Hi, my name is mahatheer and I live in solamadevi

//------------------------------------------------------------

// apply() : same as call but arguments are given as array
const person2 = { name: "mahatheer", city: "MDK" };
function introduce(city, country) {
  console.log(`Hi, my name is ${this.name}. I live in ${city}, ${country}.`);
}
introduce.apply(person2, ["Chennai", "India"]);
// Hi, my name is mahatheer. I live in Chennai, India.

//-----------------------------------------------------------

// bind()
// return a function that remembers 'this'
let person3 = { name: "shark", city: "sea" };
function intro(name, city) {
  console.log(`Hi, my name is ${this.name}. I live in ${this.city}`);
}
let newFunc = intro.bind(person3, name, city);
newFunc(name, city); //Hi, my name is shark. I live in sea


