# OOP ; ( object oriented programming)

# 1) class :  [link](/home/syed/Projects/Full-Stack-Development/7)Java/Basic/Class&Object.java)

    Blueprint or template for creating object

    un-premitive data structure

# 2) Object : 

    Instance of the class, created from the class, new keyword used.

    Used access property of the class

    Each instances have unique identity and value

# 3) Inheritance : [ff]()

Inherits properties from another class, extend keyword used for class, implements keyword used for interface.

Types;

    1) single : a class inheits from only one super class

```mermaid
flowchart LR
   a["class parent"]--> b["class child"]
```

2. multilevel : a class inherits from one class, that class inherits from another one class

   ```mermaid
   flowchart LR
      a["class grandparent"]--> b["class parent"] -->c["class child"]
   ```
3. multiple : a class inherits from more than one class, NOT SUPPORTED

   ```mermaid
   flowchart TD
       b["class B"]
   	 a["class A"]-->c["class Z"]
   	b-->c
   ```

4) hierarchical : multipe classes inherits from same class

```mermaid
flowchart TD
   a["class parent"]--> b["class child-1"]
a-->c["class child-2"]
```

5) hybrid : combination of more than one inheritance

```mermaid
flowchart TD
  	d["class Z"]-->  b["class B"]
d-->
	 a["class A"]-->c["class C"]
```

# 4) Polymorphism :

It allow the single method To behave differently based on the object

	1) Compile Time ( Method Overloading )

		Multiple methods in a same class have same method name but different parameters.

	2) Run Time ( Method Overriding )

		A sub-class re-define it's parent class method with same signature ( name, return-type )

# 5) Encapsulation :

 	Wrapping up the data members and method functions into single unite . ( class )

	The data is not accessable from outside classes, only accessed throw its method functions ( getter, setter )

# 6) Abstraction :

	Hidding complex implementation and showing only essential features.

	Achieved throw ( abstract classes, interfaces )

	Ex : eventhandling actionlistener interface.

da

fd

f

a

flowchart TD
  	d["class Z"]-->  b["class B"]
d-->
	 a["class A"]-->c["class C"]

flowchart TD
  	d["class Z"]-->  b["class B"]
d-->
	 a["class A"]-->c["class C"]
