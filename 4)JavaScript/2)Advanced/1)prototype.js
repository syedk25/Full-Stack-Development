// Prototypap inheritance
// An object inherits properties from another Objects

let parent={name:"parent",money:10000}

let child=Object.create(parent) // now child can access parent

console.log(child.money) // 10000

var employee = function(name, age, salary)
{
    this.name = name;
    this.age = age;
    this.salary = salary;
    this.getEmployeeInfo = function(){
        console.log(`Employee name is ${this.name}`);
        console.log(`Employee age is ${this.age}`);
        console.log(`Employee salary is ${this.salary}`);
    }
}

employee.prototype.getName = function(){
    console.log(`Your name is ${this.name}`);
}

var emp1 = new employee("Ali", 25, 30000);
var emp2 = new employee("Kashif", 35, 70000);

// console.log(emp1);
// emp2.getEmployeeInfo();
emp2.getName();