// Return single value by applying a function

const number = [10, 20, 25, 30, 35, 40, 45, 50];
//           accumulative(initial value) | current value
let reduce1 = number.reduce(function (acc, crr) {
  return acc + crr;
});
console.log(reduce1);

let reduce2 = number.reduce(function (acc, crr) {
  if (crr > 20) {
    acc++;
  }
  return acc;
}, 0);

console.log(reduce2);
