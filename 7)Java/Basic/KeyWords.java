public class KeyWords {
 public static void main(String[] args) {
  Student firstStudent = new Student("Amina", 20);
  Student defaultStudent = new Student();

  firstStudent.displayInfo();
  defaultStudent.displayInfo();

  System.out.println("Total students: " + Student.getStudentCount());
 }
}

class Person {
 private final String name;

 // this refers to the current object.
 Person(String name) {
  this.name = name;
 }

 void displayInfo() {
  System.out.println("Name: " + name);
 }
}

class Student extends Person {
 // static makes a member belong to the class rather than an individual object.
 // final means a value can’t be reassigned after initialization.
 private static final String SCHOOL_NAME = "Green Valley School";
 private static int studentCount = 0;
 private final int age;

 Student() {
  this("Unknown", 0);
 }

 // super refers to the parent class
 Student(String name, int age) {
  super(name);
  this.age = age;
  studentCount++;
 }

 @Override
 void displayInfo() {
  super.displayInfo();
  System.out.println("Age: " + age);
  System.out.println("School: " + SCHOOL_NAME);
 }

 static int getStudentCount() {
  return studentCount;
 }
}
