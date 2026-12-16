/*
 * lambda expression ;
 *   --> It is a short way to provide the implementation of a
 *       functional interface (an interface with exactly one abstract method).
 *   --> Anonymous function it immediately return value 
 *   --> Use {return }; if code block exceed 1 line
 * 
 * Lambda forms shown below:
 *   () -> ...             zero parameters
 *   number -> ...         one parameter
 *   (a, b) -> ...         multiple parameters
 */

import java.util.Arrays;
import java.util.List;

public class LambdaExpression {
 public static void main(String[] args) {
  List<Integer> numbers = Arrays.asList(1, 2, 3, 4, 5);

  Greeting greeting = () -> System.out.println("Hello from a lambda!");
  greeting.sayHello();

  NumberOperation doubleNumber = number -> number * 2;
  System.out.println("Double of 5: " + doubleNumber.apply(5));

  Calculator addition = (a, b) -> a + b;
  System.out.println("2 + 3 = " + addition.calculate(2, 3));

  /* loop with lambda */
  System.out.println("\nLambda with forEach:");
  numbers.forEach(number -> System.out.println(number));

 }

 @FunctionalInterface
 interface Greeting {
  void sayHello();
 }

 @FunctionalInterface
 interface NumberOperation {
  int apply(int number);
 }

 @FunctionalInterface
 interface Calculator {
  int calculate(int a, int b);
 }
}
