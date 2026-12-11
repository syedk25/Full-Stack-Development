// A function that takes another function as argument

function greet(name) {
  console.log("1) greet function called.");
  return ("Hello ,", name);
}

function user(result) {
  console.log("2) User function called.");
  return console.log(result);
}
user(greet("k.syed"));

// A function that return another function as result

function parent(params) {
  console.log(params, "parent function");
  return function child(params) {
    console.log(params, "child function");
  };
}
const p = parent("Hi, from");
p("Bye, from");

// Built-in HOF , performed only on arrays
// foreach()
// map()
// filter()
// reduce()