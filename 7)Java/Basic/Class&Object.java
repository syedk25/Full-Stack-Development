public class oops {
 public static void main(String[] args) {
  MyClass obj1 = new MyClass("syed");
  obj1.printName();
  MyClass obj2 = new MyClass("mahatheer");
  obj2.printName();
 }
}

class MyClass {
 String name;

 MyClass(String name) {
  this.name = name;
 }

 public void printName() {
  System.out.println("Name : " + this.name);
 }
}