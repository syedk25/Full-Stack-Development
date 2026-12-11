// Regular expression, Search pattern for text

// /*/ regex literals
let pattern = /cat/;
console.log(pattern.test("i have cat")); // true

/*
1)Character class;   2)Quantifiers;       3)Anchors;        4)Group,Alternation
\d : digit(0-9)      + : 1 or more        ^ : start with    (abc) : group
\w : character       * : 0 or more        $ : end with      | : OR
\s : space           ? : 0 or more        
 . : any           {n} : exactly n
-                 {n,m} : between n,m
 */

console.log(/^Hi/.test("Hi there!")); // true
console.log(/world$/.test("Hello world")); // true
console.log(/^\d{10}/.test("9988776633"));  // true
console.log(/(cat|fish)/.test("i have fish")); // true

let emailPattern=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
console.log(emailPattern.test("abc@gmail.com")); // true

let phonePattern=/^\d{10}$/;
console.log(phonePattern.test("9988776544"));  // true