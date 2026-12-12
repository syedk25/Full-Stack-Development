// iterator;
// define sequence & return value , continue where it left off

let arr = [10, 20, 30];
let iterator = arr[Symbol.iterator](); // creates a separate iterator for this array.
console.log(iterator.next()); // { value: 10, done: false }
console.log(iterator.next().value); // 20
