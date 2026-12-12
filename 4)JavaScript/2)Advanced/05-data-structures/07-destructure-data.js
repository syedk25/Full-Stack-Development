// Unpack values from object/array

/* Array Destructure */
let numbers = [1, 2, 3, "four", true];

let [a, b, c, d, e] = numbers; // a=1, b=2, c=3, d="four", e=true

// 1)Skip values
let [, , , num] = numbers; // num= four

// 2)set default
let [, , , , , num1 = "one"] = numbers; // num1=one (because there is no 6th element)
 
/* rest operator (...) in array destructuring */
let [first,...rest]=[1,2,3,4,5]
console.log(" array : [1,2,3,4,5] \n first : ",first,"\n rest : ",rest )

/* Object */
let student = {
  name: "A",
  standard: 10,
  marks: { m1: 98, m2: 69, m3: 60, m4: 93, m5: 99 },
  subjects: ["Tamil", "English", "Math", "Sciench", "SocialScience"],
};

/* Object Destructure */
let { name, standard } = student;

/* Renaming key */
let { name: fullName, standard: cls } = student;
console.log(fullName, cls);

/* Set Default */
let { age = 21 } = student; // if there is no key matches
console.log(age); // 21

/* Nested Destructure */
let {
  marks: { m1, m2 },
} = student;

/* Object Contain Array */
let {
  subjects: [, , , , fouvorite],
} = student;
console.log(fouvorite);

let {
  id,
  marks: { m3, m4, m5 },
} = student;

/* Array Contain Object */
let users = [
  { id: 1, name: "A", role: "developer" },
  { id: 2, name: "B", role: "tester" },
  { id: 3, name: "C", role: "manager" },
];

let [{role}]=users;
console.log(role); // developer

let [,,{role:Roll}]=users;
console.log(Roll) // manager

/* in object destructuring */
let {name1,...details}={id:1,name1:"king",age:21}
console.log(  " object : {id:1,name1:king,age:21} \n name1 : ",  name1,  "\n details : ",  details);