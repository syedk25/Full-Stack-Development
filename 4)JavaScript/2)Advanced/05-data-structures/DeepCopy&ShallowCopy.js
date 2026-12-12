// DeepCopy :
// create complete independent copy of object/array

let obj = { id: 1, name: "alice", age: 20, marks: [1, 2, 3, 4, 5] };

//modern, built-in method
let newObj1 = structuredClone(obj);

// or

// json method : simple,limited 
let json=JSON.stringify(obj); // 1) object => json
let newObj=JSON.parse(json); // 2) json => object

// in one line
let newObj2 = JSON.parse(JSON.stringify(obj));

// ShallowCopy
// copy only top level object, not nested object
// (...)spread operator only copy top-level, not nested
