// Offline tutor knowledge base.
// Each entry: id, subject id (for subject-aware answers), title, trigger keys,
// and a markdown-like body. Code blocks are written as ```lang ... ```.

const C = (lang, src) => ['```' + lang, ...src.split('\n'), '```'];
const K = (id, subject, title, keys, ...lines) => ({ id, subject, title, keys, body: lines.flat().join('\n') });

export const kbCore = [
  // ---------------- C ----------------
  K('c-basics', 'cprog', 'C program basics', ['structure of c', 'structure of a c program', 'first c program', 'hello world in c', 'printf', 'scanf', 'c basics', 'c language basics', 'syntax of c'],
    '### Structure of a C program',
    'Every C program has these parts:',
    '- Header files, for example `#include <stdio.h>`',
    '- `main()` function, where execution starts',
    '- Variable declarations and statements',
    '- `return 0;` tells the OS the program ended normally',
    C('c', `#include <stdio.h>

int main() {
    int roll;
    printf("Enter your roll number: ");
    scanf("%d", &roll);
    printf("Hello Aman! Roll number is %d\\n", roll);
    return 0;
}`),
    '**Common format specifiers:** `%d` int, `%f` float, `%c` char, `%s` string.',
    '**Remember:** `scanf` needs the `&` address operator. `printf` does not.'),

  K('c-loops', 'cprog', 'Loops in C (for, while, do-while)', ['loop in c', 'loops in c', 'for loop in c', 'while loop in c', 'do while', 'for loop', 'c loop', 'factorial', 'factorial program in c', 'multiplication table', 'multiplication table in c'],
    '### Loops in C',
    '- `for` — use when the number of repetitions is known.',
    '- `while` — use when the condition is checked before each repeat.',
    '- `do-while` — runs the body at least once, because the condition is checked after the body.',
    '**Factorial using a for loop:**',
    C('c', `#include <stdio.h>

int main() {
    int n, i;
    long fact = 1;
    printf("Enter a number: ");
    scanf("%d", &n);
    for (i = 1; i <= n; i++) {
        fact = fact * i;
    }
    printf("Factorial of %d = %ld\\n", n, fact);
    return 0;
}`),
    '**Multiplication table using while:**',
    C('c', `int i = 1;
while (i <= 10) {
    printf("%d x %d = %d\\n", n, i, n * i);
    i++;
}`)),

  K('c-conditional', 'cprog', 'if-else and switch in C', ['if else in c', 'switch in c', 'even odd in c', 'even or odd', 'if else', 'switch case', 'greatest of three', 'conditional statement'],
    '### Decision making in C',
    '- `if` runs a block when a condition is true.',
    '- `if-else` chooses between two blocks.',
    '- `else-if` ladder checks many conditions in order.',
    '- `switch` compares one integer or char value with many `case` labels.',
    C('c', `#include <stdio.h>

int main() {
    int n;
    printf("Enter a number: ");
    scanf("%d", &n);
    if (n % 2 == 0)
        printf("%d is even\\n", n);
    else
        printf("%d is odd\\n", n);
    return 0;
}`),
    '**switch example:**',
    C('c', `switch (choice) {
    case 1: printf("Add"); break;
    case 2: printf("Subtract"); break;
    default: printf("Invalid choice");
}`),
    'Do not forget `break;` in each case, or the cases will fall through.'),

  K('c-array', 'cprog', 'Arrays in C', ['array in c', 'c array', 'largest element in array', 'sum of array', '2d array', 'matrix in c', 'array program'],
    '### Arrays in C',
    'An array stores many values of the same type under one name. Indexing starts at 0.',
    '`int a[5];` creates 5 integers: `a[0]` to `a[4]`.',
    '**Largest element in an array:**',
    C('c', `#include <stdio.h>

int main() {
    int a[5] = {12, 45, 7, 89, 23};
    int i, max = a[0];
    for (i = 1; i < 5; i++) {
        if (a[i] > max)
            max = a[i];
    }
    printf("Largest = %d\\n", max);
    return 0;
}`),
    '**Sum and average:** loop over the array, add each `a[i]` to `sum`, then `avg = sum / n` (use `float` for the average).',
    '**Strings** are char arrays ending with the null character `\\0`. Include `<string.h>` for `strlen`, `strcpy`, `strcmp`, `strcat`.'),

  K('c-pointer', 'cprog', 'Pointers, call by value and call by reference', ['pointer in c', 'c pointer', 'call by reference', 'call by value', 'pointer', 'swap using pointer', 'address operator'],
    '### Pointers in C',
    'A pointer is a variable that stores the **address** of another variable.',
    '- `int *p;` declares a pointer to int.',
    '- `p = &x;` stores the address of x in p.',
    '- `*p` gives the value at that address (dereference).',
    '**Call by value vs call by reference:**',
    '- Call by value: a copy of the argument is passed. Changes inside the function do not affect the original.',
    '- Call by reference: the address is passed. Changes inside the function change the original.',
    C('c', `void swap(int *a, int *b) {
    int t = *a;
    *a = *b;
    *b = t;
}
// call: swap(&x, &y);`),
    'In `scanf("%d", &n)`, `&n` is the address of n, so scanf can change it. That is call by reference in action.'),

  K('c-recursion', 'cprog', 'Functions and recursion in C', ['recursion in c', 'recursive function', 'function in c', 'c function', 'factorial using recursion', 'fibonacci using recursion', 'recursion', 'c functions'],
    '### Functions and recursion',
    'A function is a block of code with a name that does one job. A recursive function calls itself.',
    'Every recursion needs:',
    '- A **base case** that stops the calls.',
    '- A **recursive step** that moves toward the base case.',
    C('c', `int factorial(int n) {
    if (n == 0 || n == 1)   /* base case */
        return 1;
    return n * factorial(n - 1);   /* recursive step */
}

int main() {
    printf("%d", factorial(5));   /* 120 */
    return 0;
}`),
    '**Fibonacci:** `if (n <= 1) return n; return fib(n-1) + fib(n-2);`',
    '**Three parts of a function:** declaration (prototype), definition, and call.'),

  K('c-struct-file', 'cprog', 'Structures and file handling in C', ['structure in c', 'structures in c', 'struct in c', 'union in c', 'unions', 'file handling in c', 'file in c', 'fopen', 'structure vs union', 'fprintf', 'fscanf'],
    '### Structures',
    'A `struct` groups variables of different data types under one name. A `union` does the same, but all members share the same memory, so only one member is valid at a time.',
    C('c', `struct Student {
    int roll;
    char name[30];
    float marks;
};

int main() {
    struct Student s = {1, "Aman", 82.5};
    printf("%d %s %.2f", s.roll, s.name, s.marks);
    return 0;
}`),
    '### File handling',
    '- `fopen("data.txt", "w")` opens a file for writing. Modes: `r` read, `w` write (erases old data), `a` append, `r+`, `w+`.',
    '- `fprintf(fp, "%d %s", roll, name)` writes formatted data.',
    '- `fscanf(fp, "%d %s", &roll, name)` reads formatted data.',
    '- `fclose(fp)` closes the file and saves the data.',
    C('c', `FILE *fp = fopen("student.txt", "w");
if (fp == NULL) { printf("File error"); return 1; }
fprintf(fp, "%d %s %.2f\\n", 1, "Aman", 82.5);
fclose(fp);`)),

  // ---------------- C++ ----------------
  K('cpp-class', 'cpp', 'Classes, objects and constructors in C++', ['class in c++', 'c++ class', 'cpp class', 'constructor in c++', 'constructor', 'object in c++', 'c++ basics', 'destructor'],
    '### Class and object',
    'A class is a blueprint. An object is a real thing made from that blueprint. Data and functions inside a class are called members.',
    'A **constructor** has the same name as the class and runs when an object is created. A **destructor** (`~ClassName()`) runs when the object is destroyed.',
    C('cpp', `#include <iostream>
using namespace std;

class Student {
    int roll;
    string name;
public:
    Student() { roll = 0; name = "Unknown"; }              // default
    Student(int r, string n) { roll = r; name = n; }       // parameterized
    void display() { cout << roll << " " << name << endl; }
    ~Student() { cout << "Object destroyed" << endl; }
};

int main() {
    Student s1;
    Student s2(1, "Aman");
    s1.display();
    s2.display();
    return 0;
}`),
    '**Key words:** `public` (open), `private` (hidden, default for class), `protected` (for derived classes).'),

  K('cpp-inheritance', 'cpp', 'Inheritance in C++', ['inheritance in c++', 'c++ inheritance', 'inheritance', 'single inheritance', 'multilevel inheritance', 'multiple inheritance', 'types of inheritance', 'virtual base class'],
    '### Inheritance in C++',
    'Inheritance lets a new class reuse the members of an existing class. The old class is the **base** class, the new one is the **derived** class.',
    '**Types:** single, multiple, multilevel, hierarchical and hybrid.',
    '```cpp',
    '#include <iostream>',
    'using namespace std;',
    '',
    'class Person {',
    'protected:',
    '    string name;',
    'public:',
    '    void setName(string n) { name = n; }',
    '};',
    '',
    'class Student : public Person {',
    '    int roll;',
    'public:',
    '    void setRoll(int r) { roll = r; }',
    '    void show() { cout << name << " " << roll << endl; }',
    '};',
    '',
    'int main() {',
    '    Student s;',
    '    s.setName("Aman");',
    '    s.setRoll(1);',
    '    s.show();',
    '    return 0;',
    '}',
    '```',
    'In multiple inheritance, if two base classes share a common base, use `virtual` inheritance (`class B : virtual public A`) to avoid the diamond problem.'),

  K('cpp-polymorphism', 'cpp', 'Polymorphism, virtual functions and operator overloading', ['virtual function', 'runtime polymorphism', 'function overloading', 'operator overloading', 'polymorphism', 'overloading', 'abstract class', 'pure virtual'],
    '### Polymorphism in C++',
    'Polymorphism means "one name, many forms".',
    '- **Compile-time:** function overloading and operator overloading.',
    '- **Run-time:** virtual functions and method overriding.',
    'A **virtual function** is declared in the base class and redefined in the derived class. The function of the actual object type is called at run time.',
    '```cpp',
    'class Shape {',
    'public:',
    '    virtual void area() { cout << "No area" << endl; }',
    '};',
    '',
    'class Circle : public Shape {',
    '    float r = 2;',
    'public:',
    '    void area() { cout << "Circle area = " << 3.14 * r * r << endl; }',
    '};',
    '',
    'int main() {',
    '    Shape *p = new Circle();',
    '    p->area();   // Circle area = 12.56',
    '    return 0;',
    '}',
    '```',
    'A **pure virtual function** looks like `virtual void draw() = 0;`. A class with at least one pure virtual function is an **abstract class** and cannot be made into an object.',
    '**Operator overloading example:** `Complex operator+(Complex c) { return Complex(r + c.r, i + c.i); }`'),

  K('cpp-file', 'cpp', 'File handling and templates in C++', ['file handling in c++', 'c++ file', 'ifstream', 'ofstream', 'fstream', 'template in c++', 'templates in c++', 'c++ exception'],
    '### File handling in C++',
    'Use `<fstream>` and the classes `ofstream` (write), `ifstream` (read) and `fstream` (both).',
    C('cpp', `#include <iostream>
#include <fstream>
using namespace std;

int main() {
    ofstream out("data.txt");
    out << "Hello BCA" << endl;
    out.close();

    ifstream in("data.txt");
    string line;
    while (getline(in, line))
        cout << line << endl;
    in.close();
    return 0;
}`),
    '### Templates',
    'A template writes one function or class that works for many data types.',
    '```cpp',
    'template <class T>',
    'T add(T a, T b) { return a + b; }',
    '// add(2, 3) gives 5; add(2.5, 1.5) gives 4.0',
    '```'),

  // ---------------- Java ----------------
  K('java-basics', 'java', 'Java basics, JVM and bytecode', ['java program', 'structure of java', 'jvm', 'features of java', 'bytecode', 'jdk', 'jre', 'hello world in java', 'java basics', 'platform independent'],
    '### Java basics',
    '- **JDK** = development kit (compiler + JRE + tools). **JRE** = runtime environment. **JVM** = Java Virtual Machine that runs bytecode.',
    '- `javac Hello.java` compiles source into **bytecode** (`Hello.class`).',
    '- `java Hello` runs the bytecode on the JVM. Bytecode is the same on every system, so Java is **platform independent** ("write once, run anywhere").',
    C('java', `public class Hello {
    public static void main(String[] args) {
        int a = 10, b = 20;
        System.out.println("Sum = " + (a + b));
    }
}`),
    '**Features of Java:** simple, object-oriented, platform independent, secure, robust, multithreaded, portable, garbage collected.',
    '**File name rule:** a public class name must match the file name (`Hello` in `Hello.java`).'),

  K('java-class', 'java', 'Classes, objects and constructors in Java', ['class in java', 'java class', 'constructor in java', 'student class in java', 'object in java', 'java program example', 'this keyword'],
    '### Class and object in Java',
    C('java', `class Student {
    int roll;
    String name;
    float marks;

    Student(int roll, String name, float marks) {   // constructor
        this.roll = roll;
        this.name = name;
        this.marks = marks;
    }

    void display() {
        System.out.println(roll + " " + name + " " + marks);
    }

    public static void main(String[] args) {
        Student s1 = new Student(1, "Aman", 82.5f);
        s1.display();
    }
}`),
    '`this` refers to the current object. It is used when a parameter has the same name as a field.',
    '**Overloading:** two methods with the same name but different parameter lists.'),

  K('java-inherit-interface', 'java', 'Inheritance, abstract class and interface in Java', ['inheritance in java', 'interface in java', 'abstract class', 'java inheritance', 'extends', 'implements', 'abstract vs interface', 'method overriding'],
    '### Inheritance in Java',
    'Use `extends` for classes and `implements` for interfaces. Java does not support multiple inheritance of classes, but a class can implement many interfaces.',
    C('java', `class Shape {
    void area() { System.out.println("Shape area"); }
}

class Circle extends Shape {
    double r = 2;
    void area() { System.out.println("Area = " + (3.14 * r * r)); }
}

public class Main {
    public static void main(String[] args) {
        Shape s = new Circle();   // upcasting
        s.area();                 // Area = 12.56
    }
}`),
    '**Abstract class vs interface:**',
    '- Abstract class: can have abstract and normal methods, fields and constructors. A class extends only one abstract class.',
    '- Interface: a contract of methods. A class can implement many interfaces. Since Java 8 it can also have default and static methods.'),

  K('java-exception', 'java', 'Exception handling in Java', ['exception handling in java', 'java exception', 'try catch', 'finally', 'throw', 'throws', 'checked exception', 'exception in java', 'nullpointerexception'],
    '### Exception handling in Java',
    'An exception is an unwanted event that stops normal execution. Java uses the class hierarchy: `Throwable` → `Error` and `Exception` → `RuntimeException`, `IOException` and others.',
    '- `try` — code that may throw an exception.',
    '- `catch` — handles the exception.',
    '- `finally` — always runs (for cleanup).',
    '- `throw` — throws an exception object manually.',
    '- `throws` — declares that a method may throw an exception.',
    C('java', `public class Test {
    public static void main(String[] args) {
        try {
            int a = 10, b = 0;
            System.out.println(a / b);
        } catch (ArithmeticException e) {
            System.out.println("Cannot divide by zero: " + e.getMessage());
        } finally {
            System.out.println("This always runs");
        }
    }
}`),
    '**Checked** exceptions are checked at compile time (`IOException`, `SQLException`). **Unchecked** exceptions occur at run time (`NullPointerException`, `ArithmeticException`, `ArrayIndexOutOfBoundsException`).'),

  K('java-thread', 'java', 'Multithreading in Java', ['thread in java', 'multithreading', 'runnable', 'java thread', 'thread life cycle', 'synchronization', 'sleep', 'thread program'],
    '### Multithreading in Java',
    'A thread is a single path of execution. Multithreading runs two or more threads at the same time.',
    '**Ways to create a thread:**',
    '1. Extend the `Thread` class and override `run()`.',
    '2. Implement the `Runnable` interface and pass it to `new Thread(obj)`.',
    C('java', `class MyThread extends Thread {
    public void run() {
        for (int i = 1; i <= 3; i++) {
            System.out.println("Thread running: " + i);
            try { Thread.sleep(500); } catch (InterruptedException e) {}
        }
    }
}

public class Main {
    public static void main(String[] args) {
        MyThread t = new MyThread();
        t.start();   // calls run() in a new thread
    }
}`),
    '**Life cycle:** New → Runnable → Running → Waiting/Blocked → Terminated.',
    '`synchronized` makes a method or block safe when two threads use shared data.'),

  K('java-collections', 'java', 'Strings, ArrayList and HashMap in Java', ['arraylist', 'hashmap', 'collection', 'string in java', 'stringbuffer', 'java string', 'vowels', 'java array'],
    '### Strings',
    '- `String` is immutable (cannot be changed). `StringBuffer` and `StringBuilder` are mutable.',
    '- `length()`, `charAt(i)`, `substring()`, `equals()`, `toUpperCase()`, `concat()`.',
    C('java', `String s = "BCA Aman";
int vowels = 0;
for (int i = 0; i < s.length(); i++) {
    char c = Character.toLowerCase(s.charAt(i));
    if (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u')
        vowels++;
}
System.out.println("Vowels = " + vowels);`),
    '**ArrayList and HashMap:**',
    C('java', `ArrayList<String> list = new ArrayList<>();
list.add("Aman");
list.add("BCA");
System.out.println(list.get(0));       // Aman

HashMap<Integer, String> map = new HashMap<>();
map.put(1, "Aman");
System.out.println(map.get(1));        // Aman`),
    '`ArrayList` is a growable array with index access. `HashMap` stores key-value pairs with fast lookup by key.'),

  // ---------------- Python ----------------
  K('py-basics', 'python', 'Python basics and data structures', ['features of python', 'python basics', 'hello world in python', 'list vs tuple', 'python data types', 'list tuple dictionary', 'python syntax'],
    '### Python basics',
    'Python is an interpreted, high-level, dynamically typed language. It is easy to read and has a large standard library.',
    C('python', `name = "Aman"
marks = 82.5
print("Hello", name, "your marks are", marks)

# list: ordered, changeable
subjects = ["CF", "C", "Web"]
subjects.append("Java")

# tuple: ordered, cannot be changed
point = (3, 4)

# dictionary: key -> value
student = {"roll": 1, "name": "Aman"}
print(student["name"])
`),
    '**List vs tuple vs dictionary:** lists use `[]` and are mutable; tuples use `()` and are immutable; dictionaries store key-value pairs with `{}` and are accessed by key.',
    '**Features:** simple syntax, interpreted, platform independent, free and open source, rich libraries, supports OOP and modules.'),

  K('py-control', 'python', 'Loops and conditions in Python', ['loop in python', 'for loop in python', 'while loop in python', 'python loop', 'prime in python', 'table in python', 'if else in python', 'python conditions'],
    '### Control flow in Python',
    'Python uses indentation (usually 4 spaces) instead of braces.',
    C('python', `# Prime check
n = int(input("Enter a number: "))
if n < 2:
    print(n, "is not prime")
else:
    is_prime = True
    for i in range(2, int(n ** 0.5) + 1):
        if n % i == 0:
            is_prime = False
            break
    print(n, "is prime" if is_prime else "is not prime")

# Multiplication table
for i in range(1, 11):
    print(n, "x", i, "=", n * i)
`),
    '`range(1, 5)` gives 1, 2, 3, 4 (the stop value is not included). Use `elif` for else-if.'),

  K('py-sort', 'python', 'Sorting lists in Python (bubble sort)', ['bubble sort', 'sort a list in python', 'python sorting', 'sort in python', 'sorting in python', 'python list sort'],
    '### Sorting a list in Python',
    '**Easy way: the built-in sort.**',
    C('python', `nums = [45, 12, 78, 34, 23]
nums.sort()                 # ascending, changes the list
print(nums)                 # [12, 23, 34, 45, 78]
print(sorted(nums, reverse=True))   # new list, descending
`),
    '**Bubble sort written by hand (for exams):**',
    C('python', `nums = [45, 12, 78, 34, 23]
n = len(nums)
for i in range(n - 1):
    for j in range(n - 1 - i):
        if nums[j] > nums[j + 1]:
            nums[j], nums[j + 1] = nums[j + 1], nums[j]
    print("After pass", i + 1, ":", nums)
print("Sorted:", nums)
`),
    'Bubble sort compares adjacent pairs and swaps them if they are out of order. After pass k, the largest k elements are in their final places. Time complexity: O(n²).'),

  K('py-list-dict', 'python', 'Lists, dictionaries and strings in Python', ['list in python', 'dictionary in python', 'python list', 'python dictionary', 'python tuple', 'frequency', 'python string', 'sum of list'],
    '### Lists and dictionaries',
    '**Sum, average and largest of a list:**',
    C('python', `nums = [45, 12, 78, 34, 23]
print("Sum =", sum(nums))
print("Average =", sum(nums) / len(nums))
print("Largest =", max(nums))
print("Smallest =", min(nums))
print("Sorted =", sorted(nums))
`),
    '**Word frequency using a dictionary:**',
    C('python', `text = "bca is easy and bca is useful"
words = text.split()
freq = {}
for w in words:
    freq[w] = freq.get(w, 0) + 1
for k, v in freq.items():
    print(k, ":", v)
`),
    '**Useful methods:** `append`, `insert`, `remove`, `pop`, `sort`, `reverse`, `keys()`, `values()`, `items()`, `get()`.'),

  K('py-functions', 'python', 'Functions and modules in Python', ['function in python', 'def in python', 'python function', 'lambda', 'module', 'python modules', 'vowels and consonants'],
    '### Functions in Python',
    'A function is defined with `def` and may take arguments and return a value.',
    C('python', `def count_vowels(s):
    vowels = "aeiouAEIOU"
    v = c = 0
    for ch in s:
        if ch.isalpha():
            if ch in vowels:
                v += 1
            else:
                c += 1
    return v, c

v, c = count_vowels("BCA Study Assistant")
print("Vowels:", v, "Consonants:", c)
`),
    '**Types of arguments:** positional, default (`def f(a, b=2)`), keyword (`f(b=5, a=1)`). A **lambda** is a small anonymous function: `square = lambda x: x * x`.',
    '**Modules:** use `import math` then `math.sqrt(16)`, or `from random import randint`. A file with `.py` code is itself a module.'),

  K('py-file-exception', 'python', 'File handling and exceptions in Python', ['file handling in python', 'python file', 'try except', 'exception in python', 'python exception', 'python classes', 'python oop', 'read file python', 'write file python'],
    '### Files in Python',
    'Modes: `"r"` read, `"w"` write (overwrites), `"a"` append. The `with` statement closes the file automatically.',
    C('python', `# Write
with open("students.txt", "w") as f:
    f.write("1 Aman 82\\n")
    f.write("2 Riya 91\\n")

# Read
with open("students.txt", "r") as f:
    for line in f:
        print(line.strip())
`),
    '### Exceptions',
    C('python', `try:
    n = int(input("Enter a number: "))
    print(10 / n)
except ValueError:
    print("Please enter digits only")
except ZeroDivisionError:
    print("Cannot divide by zero")
else:
    print("No error occurred")
finally:
    print("Done")
`),
    '`raise ValueError("Invalid marks")` throws your own error. `class MyError(Exception): pass` creates a custom exception.'),

  // ---------------- DBMS / SQL ----------------
  K('sql-select', 'dbms', 'SQL SELECT, WHERE, GROUP BY and aggregate functions', ['sql', 'select query', 'select statement', 'where clause', 'sql query', 'order by', 'group by', 'having', 'sql aggregate', 'count in sql', 'sql select'],
    '### SQL SELECT',
    'Basic form: `SELECT columns FROM table WHERE condition ORDER BY column;`',
    'Table: `Student(roll, name, marks, city)`',
    C('sql', `-- All students
SELECT * FROM Student;

-- Students with marks above 75
SELECT name, marks FROM Student WHERE marks > 75;

-- Sorted by marks (highest first)
SELECT name, marks FROM Student ORDER BY marks DESC;

-- Count students in each city
SELECT city, COUNT(*) AS total
FROM Student
GROUP BY city
HAVING COUNT(*) > 1;

-- Student with the highest marks
SELECT * FROM Student WHERE marks = (SELECT MAX(marks) FROM Student);
`),
    '**Aggregate functions:** `COUNT()`, `SUM()`, `AVG()`, `MAX()`, `MIN()`.',
    '`WHERE` filters rows before grouping. `HAVING` filters groups after `GROUP BY`.'),

  K('sql-join', 'dbms', 'SQL joins', ['sql join', 'join', 'inner join', 'left join', 'right join', 'outer join', 'joins in sql', 'foreign key join'],
    '### Joins in SQL',
    'A join combines rows from two tables using a related column (usually a foreign key and primary key).',
    '- **INNER JOIN:** only rows that match in both tables.',
    '- **LEFT JOIN:** all rows of the left table, plus matches from the right table (NULL if no match).',
    '- **RIGHT JOIN:** all rows of the right table, plus matches from the left.',
    '- **FULL JOIN:** all rows from both tables.',
    C('sql', `SELECT s.name, c.course_name
FROM Student s
INNER JOIN Course c ON s.course_id = c.course_id;

SELECT s.name, c.course_name
FROM Student s
LEFT JOIN Course c ON s.course_id = c.course_id;
`),
    'A **self join** joins a table with itself, for example to find the manager of each employee.'),

  K('sql-ddl-dml', 'dbms', 'DDL and DML commands', ['create table', 'ddl', 'dml', 'insert into', 'update query', 'delete query', 'alter table', 'drop table', 'sql commands', 'truncate'],
    '### SQL command groups',
    '- **DDL:** `CREATE`, `ALTER`, `DROP`, `TRUNCATE` — define and change structures.',
    '- **DML:** `INSERT`, `UPDATE`, `DELETE` — change data.',
    '- **DQL:** `SELECT` — retrieve data.',
    '- **DCL:** `GRANT`, `REVOKE` — permissions.',
    '- **TCL:** `COMMIT`, `ROLLBACK`, `SAVEPOINT` — transactions.',
    C('sql', `CREATE TABLE Student (
    roll INT PRIMARY KEY,
    name VARCHAR(50) NOT NULL,
    marks INT CHECK (marks BETWEEN 0 AND 100),
    city VARCHAR(30)
);

INSERT INTO Student VALUES (1, 'Aman', 82, 'Varanasi');

UPDATE Student SET marks = 90 WHERE roll = 1;

DELETE FROM Student WHERE roll = 1;

ALTER TABLE Student ADD email VARCHAR(60);

DROP TABLE Student;
`),
    '`TRUNCATE` removes all rows but keeps the table. `DROP` removes the table itself.'),

  K('dbms-normalization', 'dbms', 'Normalization and normal forms', ['normalization', 'normalisation', '1nf', '2nf', '3nf', 'bcnf', 'normal form', 'functional dependency', 'anomaly', 'normalization in dbms'],
    '### Normalization',
    'Normalization organizes tables to remove **insertion, deletion and update anomalies** and to reduce data redundancy.',
    '- **1NF:** every cell holds a single atomic value. No repeating groups or multi-valued attributes.',
    '- **2NF:** in 1NF and no **partial dependency** — no non-key attribute depends on only part of a composite primary key.',
    '- **3NF:** in 2NF and no **transitive dependency** — no non-key attribute depends on another non-key attribute.',
    '- **BCNF:** for every functional dependency X → Y, X is a super key.',
    '**Example:** `Student(roll, name, subject, teacher)` where a student takes many subjects. `roll → name` is a partial dependency, so split into `Student(roll, name)` and `Marks(roll, subject, teacher)`.',
    '**Functional dependency:** X → Y means each value of X gives exactly one value of Y.'),

  K('dbms-keys', 'dbms', 'Keys in DBMS', ['primary key', 'candidate key', 'foreign key', 'super key', 'keys in dbms', 'alternate key', 'composite key'],
    '### Keys in DBMS',
    '- **Super key:** any set of attributes that uniquely identifies each row.',
    '- **Candidate key:** a minimal super key (no extra attributes). A table can have many.',
    '- **Primary key:** the candidate key chosen to identify rows. It is unique and NOT NULL.',
    '- **Alternate key:** a candidate key not chosen as the primary key.',
    '- **Foreign key:** an attribute in one table that refers to the primary key of another table. It enforces referential integrity.',
    '- **Composite key:** a primary key made from two or more attributes.',
    'Example: `Student(roll, name, email)`. `roll` and `email` are candidate keys. If `roll` is the primary key, `email` is the alternate key.'),

  K('dbms-acid', 'dbms', 'Transactions and ACID properties', ['acid', 'acid properties', 'transaction', 'concurrency', 'deadlock in dbms', 'rollback', 'commit', 'transaction in dbms'],
    '### Transactions and ACID properties',
    'A transaction is one logical unit of work, such as transferring money from one account to another.',
    '- **Atomicity:** all operations happen or none happen.',
    '- **Consistency:** the database moves from one valid state to another.',
    '- **Isolation:** transactions running at the same time do not interfere with each other.',
    '- **Durability:** once committed, changes survive crashes.',
    '**Transaction states:** active → partially committed → committed, or active → failed → aborted.',
    '**Concurrency problems:** dirty read, lost update, unrepeatable read, phantom read. Locks (shared and exclusive) prevent these.'),

  K('dbms-er', 'dbms', 'ER model, DBMS vs file system', ['er diagram', 'entity relationship', 'entity', 'relationship', 'attribute', 'dbms vs file system', 'file system vs dbms', 'weak entity', 'cardinality', 'dbms architecture'],
    '### ER model',
    'An ER diagram shows the data of a system as entities, attributes and relationships.',
    '- **Entity:** a real-world thing, drawn as a rectangle (for example Student).',
    '- **Attribute:** a property of an entity, drawn as an oval. Types: simple, composite, derived, multi-valued, key.',
    '- **Relationship:** a link between entities, drawn as a diamond (for example Student *enrolls in* Course).',
    '- **Cardinality:** 1:1, 1:N, M:N.',
    '**DBMS vs file system:** a DBMS reduces redundancy, controls data sharing and concurrency, gives security, backup and recovery, enforces integrity and supports queries. A file system stores data in separate files with little control.'),

  // ---------------- PHP ----------------
  K('php-basics', 'php', 'PHP basics', ['php', 'php program', 'php basics', 'hello world in php', 'features of php', 'php variables', 'php syntax', 'php array', 'php loop', 'php function'],
    '### PHP basics',
    'PHP (Hypertext Preprocessor) is a server-side scripting language. The server runs the PHP code and sends plain HTML to the browser.',
    C('php', `<?php
// Variables start with $
$name = "Aman";
$marks = [75, 82, 91];

echo "Hello " . $name . "<br>";

// Sum of an array using a loop
$sum = 0;
foreach ($marks as $m) {
    $sum += $m;
}
echo "Total = " . $sum . " Average = " . $sum / count($marks);
?>`),
    '**Features:** open source, runs on many servers, easy to learn, connects with MySQL, supports forms, sessions, cookies and file handling.',
    '**Arrays:** indexed (`$a = [1, 2, 3]`), associative (`$s = ["name" => "Aman"]`), multidimensional.',
    '**String functions:** `strlen`, `strpos`, `str_replace`, `strtolower`, `strtoupper`, `trim`, `implode`, `explode`.'),

  K('php-form', 'php', 'PHP forms and superglobals', ['php form', 'post in php', 'get in php', 'php form handling', 'php post', 'php get', 'superglobal', 'php validation', 'php request'],
    '### Handling forms in PHP',
    '`$_GET` holds data sent in the URL (method="get"). `$_POST` holds data sent in the request body (method="post"). `$_REQUEST` holds both. `$_SERVER` gives server details.',
    C('php', `<!-- form.html -->
<form method="post" action="welcome.php">
    Name: <input type="text" name="name">
    Email: <input type="email" name="email">
    <input type="submit" value="Send">
</form>`),
    C('php', `<?php
// welcome.php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $name = htmlspecialchars($_POST["name"]);
    $email = htmlspecialchars($_POST["email"]);
    if (empty($name) || empty($email)) {
        echo "All fields are required";
    } else {
        echo "Hello " . $name . ", your email is " . $email;
    }
}
?>`),
    '**GET vs POST:** GET shows data in the URL and is limited in size; POST hides data from the URL and is used for logins and large forms.'),

  K('php-mysql', 'php', 'PHP with MySQL', ['php mysql', 'php database', 'mysqli', 'connect php to mysql', 'php insert', 'php select', 'crud in php', 'php database connection'],
    '### PHP + MySQL with mysqli',
    C('php', `<?php
$conn = mysqli_connect("localhost", "root", "", "bca");

if (!$conn) {
    die("Connection failed: " . mysqli_connect_error());
}

// Insert a record
$sql = "INSERT INTO student (roll, name, marks) VALUES (1, 'Aman', 82)";
mysqli_query($conn, $sql);

// Read records
$result = mysqli_query($conn, "SELECT * FROM student");
while ($row = mysqli_fetch_assoc($result)) {
    echo $row["roll"] . " " . $row["name"] . " " . $row["marks"] . "<br>";
}

mysqli_close($conn);
?>`),
    'Replace `INSERT` with `UPDATE ... WHERE`, `DELETE ... WHERE` or `SELECT` to complete CRUD. Always escape user input, or use prepared statements, to stop SQL injection.'),

  K('php-session', 'php', 'Sessions and cookies in PHP', ['session in php', 'cookie in php', 'php session', 'login in php', 'php cookie', 'sessions and cookies', 'php file'],
    '### Sessions and cookies',
    '- **Cookie:** a small file stored on the **browser**. Set with `setcookie("user", "Aman", time() + 3600);` and read with `$_COOKIE["user"]`.',
    '- **Session:** data stored on the **server**. The browser keeps only a session ID. Start with `session_start();` and use `$_SESSION["user"] = "Aman";`.',
    '- Sessions are safer for logins. Cookies are used for "remember me" and preferences.',
    C('php', `<?php
session_start();
$_SESSION["user"] = "Aman";
echo "Logged in as " . $_SESSION["user"];

// Logout
session_unset();
session_destroy();
?>`),
    '**File handling:** `$fp = fopen("data.txt", "w"); fwrite($fp, "Hello"); fclose($fp);` and `file_get_contents("data.txt")` to read.'),
];
