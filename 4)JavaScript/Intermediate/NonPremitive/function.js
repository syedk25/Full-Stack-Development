// function is a reusable block of code
// hoisted : moving variable declaratin & function definition to top of scope, so we can call before it appear in code || the js load these before running code.

//  1)Normal Function ( hoisted)
function greet1(){ // declare 
    console.log("hello , this is from normal function" );
}
greet1(); // calling

// 2)Function Expression ( not hoisted)
const word = function (){  // without argument
    console.log('this is function Expression');
}
word();

// 3)Arrow function (not hoisted)
const greet=()=>{console.log("hi")}
greet();

// 4)Annonymous function (function without name)
setTimeout(function () {console.log("annonymous function")},1000);

// 5)IIF (immediate invoked funtion) (runs only once, immediately after defined)
(function(){
    console.log('this is IIF function');
}) ();