// process of converting a function with multiple parameters into sequence of functions

// Regular function
const add = (a, b) => a + b;

function sum(a, b, c) {
  return a + b + c;
}

// Curried function
const curriedAdd = (a) => (b) => a + b;

function curriedSum(a) {
  return function (b) {
    return function (c) {
      return a + b + c;
    };
  };
}

// Allow us to pass some arguments now and rest later
// the outer function keep variable and act as configuration for inner function

const curriedValue = curriedSum(30);
const finalResult = curriedValue(40)(50);

console.log(finalResult); // 120

const sumWithTen = curriedSum(10);
const result = sumWithTen(20)(30);

console.log(result); // 60
