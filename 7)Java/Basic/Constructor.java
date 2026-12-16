/*
 * A constructor initializes an object when it is created with new.
 * Its name must match the class name, and it has no return type.
 * Constructors can have access modifiers, but cannot be static, final, or abstract.
 */

public class Constructor {
 public static void main(String[] args) {
  Student defaultStudent = new Student();
  Student namedStudent = new Student("Amina", 20);
  Student copiedStudent = new Student(namedStudent);

  System.out.println("No-argument constructor:");
  defaultStudent.displayDetails();

  System.out.println("\nParameterized constructor:");
  namedStudent.displayDetails();

  System.out.println("\nCopy constructor:");
  copiedStudent.displayDetails();
 }
}

class Student {
 private final String name;
 private final int age;

 // default : automatically provided by JVM
 // No-argument constructor : initializes a object(student) with default values
 Student() {
  this("Unknown", 0);
 }

 // Parameterized constructor.
 Student(String name, int age) {
  this.name = name;
  this.age = age;
 }

 // Copy constructor; copies values from another object of same class.
 Student(Student original) {
  this(original.name, original.age);
 }

 /*
  * Constructor chaining: a constructor calls another constructor with this(...).
  */
 Student(String name) {
  this(name, 0); // look line 30-32, it call that constructor
 }

 void displayDetails() {
  System.out.println("Name: " + name + ", Age: " + age);
 }
}
