// A function remember the variables from the outer scope
// Even when the outer function finishes it execution

function closure() {
  let count = 0;

  return {
    increment: () => ++count,
    decrement: () => --count,
    getCount: () => count
  };
}

// Data only accessable via inner functions
// Data privacy : Encapsulation
const counter = closure();

console.log(counter.getCount()); // 0
console.log(counter.increment()); // 1
console.log(counter.getCount()); // 1
console.log(counter.decrement()); // 0
console.log(counter.getCount()); // 0
 