/**
 * AbstractClass:
 *  --> Can contain both abstract & non-abstract methods
 *  --> partial abstraction
 *  --> Cannot be instantiated directly
 * 
 * Interface :
 *  --> Can contain abstract and default/static/private methods
 *  --> full abstraction (for abstract methods)
 *  --> Cannot be instantiated directly
 */

class AbstractClassAndInterface {
    public static void main(String[] args) {
        Animal dog = new Dog("Buddy");
        dog.makeSound();
        dog.sleep();
        dog.displayInfo();
    }
}

/* AbstractClass */
abstract class Animal {
    private final String name;

    Animal(String name) {
        this.name = name;
    }

    public abstract void makeSound();

    public void sleep() {
        System.out.println(name + " is sleeping.");
    }

    public void displayInfo() {
        System.out.println("Name: " + name);
    }
}

/* Interface */
interface Pet {
    void play();
}

class Dog extends Animal implements Pet {
    Dog(String name) {
        super(name);
    }

    @Override
    public void makeSound() {
        System.out.println("Woof!");
    }

    @Override
    public void play() {
        System.out.println("The dog is playing.");
    }
}