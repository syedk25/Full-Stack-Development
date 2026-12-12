// Spead operator(...) clone values of object and array

/* problem;
when you assign object/array to new object/array , it simply passes the reference(memory address) to new object/array, when the new object/array changes it also changes the original object/array.*/
console.log("Without Spread Operator(...)");
let originalArray = [123]; // original
console.log("originalArray : ", originalArray); // [1,2,3]
console.log("copy originalArray to newArra :  newArray=originalArray;");
let newArray = originalArray; // copy original array to new array
console.log("change the newArray : newArray.fill(999)");
newArray.fill(999); // changes in new array, also changes the original array
console.log(
  "the changes also changed originalArray \n originalArray  : ",
  originalArray,  "\n newArray : ",  newArray,  "\n");  // original array changed, 999]

/*
solution;
spread operator(...) it clone the original and passes to new object/variable,so the changes in new object/variable does not changes original
 */

console.log("With Spread Operator(...)");
let originalArray1 = [123]; // original
console.log("originalArray1 : ", originalArray1); // [1,2,3]
console.log("copy originalArray1 to newArra1 using(...) :  newArray1=[...originalArray1];");
let newArray1 = [...originalArray1]; // copy original array to new array
console.log("change the newArray1 : newArray1.fill(999)");
newArray1.fill(999); // changes in new array, also changes the original array
console.log(
  "the changes not changed originalArray1 \n originalArray1  : ",
  originalArray1,
  "\n newArray1 : ",
  newArray1,
  "\n"
); // original array not changed, [123] 
//new array only changed, [999]

//----------------------------------------------------------------------------------
//   Array                  |            Object
let arr1=[1,2,3];                  let obj1={name:"k"};
let arr2=[4,5];                    let obj2={name:"s"};

let newArr=[...arr1,...arr2];      let newObj={...obj1,...obj2};

console.log(newArr);               console.log(newObj);