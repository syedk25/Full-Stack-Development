// used to collect multiple values
// internally it act as array

function addAll(a,b,...z) {
 return a+b+z.reduce((a,b)=>(a+b))
}

console.log(addAll(1,2,3,4))

function sum(...z) {
 return z.reduce((a,n)=>(a+n))
}
console.log(sum(1,2,3))

/* in array destructuring */
let [first,...rest]=[1,2,3,4,5]
console.log(" array : [1,2,3,4,5] \n first : ",first,"\n rest : ",rest )

/* in object destructuring */
let {name,...details}={id:1,name:"king",age:21}
console.log(  " object : {id:1,name:king,age:21} \n name : ",  name,  "\n details : ",  details);