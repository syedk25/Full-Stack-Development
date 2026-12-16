/*
1 What is stream() in Java?
*  --> Used to process collections. (List, Set, Map)
   --> .stream() : converts a collection into stream
   --> supports different operations:
*         filter : selects matching elements and returns another stream
*         map : transforms each element and returns another stream
*         reduce : combines elements into one result
*         forEach : performs an action for each element
*         sorted : sort small to large, return 
*    )
   --> Stream operations do not change the original collection.
 */

import java.util.Arrays;
import java.util.List;
import java.util.stream.Collectors;

public class Stream {
 public static void main(String[] args) {
  List<Integer> numbers = Arrays.asList(1, 4, 3, 2, 5);
  System.out.println("Number :" + numbers);

  /* filter */
  List<Integer> evenNumbers = numbers.stream().filter(number -> number % 2 == 0)
    .collect(Collectors.toList()); // collect the values & return as list
  System.out.println("\nEven Numbers : " + evenNumbers);

  /* map */
  List<Integer> multipliedNumbers = numbers.stream().map(num -> num * 2)
    .collect(Collectors.toList());
  System.out.println("Multiply by 2 : " + multipliedNumbers);

  /* reduce */
  int total = numbers.stream()
    .reduce(0, (sum, num) -> sum + num);
  System.out.println("Sum of Numbers : " + total);

  /* forEach */
  System.out.println("\nEven Numbers:");
  numbers.stream().filter(number -> number % 2 == 0)
    .forEach(number -> System.out.println(number));

  /* sorted */
  List<Integer> sortedNumbers = numbers.stream().sorted()
    .collect(Collectors.toList());
  System.out.println("\nSorted Numbers : " + sortedNumbers);

  /* anyMatch : checks if any element matches the given condition */
    boolean hasEven = numbers.stream().anyMatch(num -> num % 2 == 0);
    System.out.println("\nAny even number present? " + hasEven);
 
  /* findFirst : returns the first matching element wrapped in an Optional */
  numbers.stream().filter(number -> number > 3).findFirst()
    .ifPresent(number -> System.out.println("\nFirst number greater than 3: " + number));
 }
}
