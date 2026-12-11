// used to export and import code files in js

// 1)named export
export function add(a,b) {
 return a+b;
}
// imported as; import {add} from './file1';

// 2)default export
const pi = 3.14159;
export default pi;

// imported as; import pi from './file2';