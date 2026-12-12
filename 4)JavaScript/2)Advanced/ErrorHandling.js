// Errors;

// syntax error : mistakes in code
// runtime error : occur while running
// logical error : code runs, but produce wrong result

try{                              // contain code that may caude error
 throw new Error("Custom error"); // custom error
}catch(err){                      // contain code to handle error
 console.log(err)
}finally{                         // always executed
 console.log("executed successfully..")
}
 

