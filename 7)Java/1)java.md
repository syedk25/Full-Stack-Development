# What is java ?

--> object oriented programming language

--> developed by the ' james gosling ' at sun microsystem at 1995

--> the first programming language enabl, platform independent appliations development

# Architecture ?

```mermaid

flowchart TD
    subgraph JDK["JDK - Java Development Kit"]
        Tools["Development tools<br/>javac / javadoc / jar"]

        subgraph JRE["Runtime environment (JRE concept)"]
            Libraries["Java class libraries"]

            subgraph JVM["JVM - Java Virtual Machine"]
                Loader["Class loader"]
                Verifier["Bytecode verifier"]

                subgraph Engine["Execution engine"]
                    Interpreter["Interpreter"]
                    JIT["JIT compiler"]
                end

                GC["Garbage collector"]

                Loader --> Verifier --> Interpreter
                Interpreter -->|Frequently executed code| JIT
            end
        end
    end

    style JDK fill:#f8fafc,stroke:#334155,stroke-width:2px,color:#0f172a
    style JRE fill:#eff6ff,stroke:#3b82f6,stroke-width:2px,color:#1e3a8a
    style JVM fill:#ecfeff,stroke:#0891b2,stroke-width:2px,color:#164e63
    style Engine fill:#f0fdf4,stroke:#22c55e,stroke-width:1px,color:#14532d

    classDef tools fill:#dbeafe,color:#1e3a8a,stroke:#3b82f6
    classDef runtime fill:#e0f2fe,color:#0c4a6e,stroke:#0284c7
    classDef jvmPart fill:#dcfce7,color:#14532d,stroke:#22c55e
    classDef memory fill:#f1f5f9,color:#334155,stroke:#64748b

    class Tools tools
    class Libraries runtime
    class Loader,Verifier,Interpreter,JIT jvmPart
    class GC memory
```

## JDK :

Java development kit used by the developers to develop app

    Contain tools, libraries and compilers. such as ( java, javac, javadoc, jar) to run and debug app

## JRE :

    Java Runtime Environment used by the end users to run app

    Contain ( class, libraries ) to run app

## JVM :

    Java Virtual Machine execute code, core execution engine

    Convert byte-code into platform specific  code

## 1) Class Loader

    --> Load required classes into memory

## 2) Byte code verifier

    --> Verify the byte code

## 3) InterPreter

    --> convert byte code into machine specific code

## 4) JIT Compiler

    --> convert the entire byte code into machine specific code

    --> Whenever interpreter sees the repeated code, instead of 			  converting, JIT provide the direct native code.

    --> It improve the performance

## 5) Garbage Collector

    ---> Automatically identify and recliam the unused objects references memory space.

# Working Flow ?

```mermaid
flowchart LR
    A["Source code
(hello.java)"] --compiler--> B["byte-code
(hello.class)"] -->c["JVM"] --> d["platform specific code"]
```

# Features;

###### 1) platform independent:

    java code compiled on linux can run on mac or windows via JVM

###### 2) Object Oriented;

    Java is fully object oriented programming language

    It support all concepts ( class, object, encapsulation, inheritance, abstraction, polymorpism)

###### 3) Security;

    To improve the security java ( incorporates byte-code verifier, Avoided pointer, Exception handling )

###### 4) MultiThreading

    java program devided into multiple parts called thread

    power to execute multiple thread simulteneously, ( parallaly )

###### 5) Garbage Collector;

    Automatic memory management system, Reclaim unused memory occupied by objects.

    To avoid the memory leak and keep efficient
