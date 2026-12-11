class Employee {
  constructor(name, email) {
    this.name = name;
    this.email = email;
  }

  salary = "";
  jobDescription = [];

  getEmployeeInfo() {
    return { name: this.name, email: this.email };
  }
  setJobDescription(description) {
    this.jobDescription.push(description);
  }

  getJobDescriptions() {
    return this.jobDescription;
  }
  Employee() {
    console.log(`Hello, My name is ${this.name}`);
  }
  static add(a,b){return a+b};
  static sub(a,b){return a-b};
}

module.exports = Employee;

let userOne = new Employee("syed", "syed@gmail.com");
userOne.getEmployeeInfo();
let userTwo = new Employee("mahatheer", "mahatheer@gmail.com");
userTwo.getEmployeeInfo();
