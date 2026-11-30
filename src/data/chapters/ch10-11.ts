import type { SlideData } from "@/data/slides";

export const CHAPTER_10_TO_11_SLIDES: SlideData[] = [
  /* ==================== CHAPTER 10: OBJECT-ORIENTED PROGRAMMING (OOP) ==================== */
  {
    id: "ch10-intro",
    moduleId: "ch10",
    layout: "module-intro",
    badge: "Chapter 10 · Overview",
    title: "10. Object-Oriented Programming (OOP)",
    lead: "Model real-world entities cleanly using classes, objects, attributes, methods, constructors (`__init__`), encapsulation, inheritance, and polymorphism.",
    moduleIntro: {
      goal: "Design reusable classes with `__init__`, protect internal state with encapsulation, reuse code via inheritance, and write flexible polymorphic methods.",
      whyItMatters: "OOP powers almost every large Python framework — Django models, pandas DataFrames, and PyTorch neural networks are all built with classes.",
      definitions: [
        {
          term: "Class & Object",
          badge: "Blueprint → Instance",
          meaning: "A `class` is the reusable blueprint; an object is a real instance created from it.",
          exampleHint: 's1 = Student("Dara")',
          tone: "blue",
        },
        {
          term: "__init__ & self",
          badge: "Constructor",
          meaning: "`__init__` initializes each new object's attributes; `self` refers to that specific object.",
          exampleHint: "self.name = name",
          tone: "emerald",
        },
        {
          term: "Encapsulation",
          badge: "Data Safety",
          meaning: "Bundling data and methods together while protecting internal state (`_balance`) behind safe methods.",
          exampleHint: "account.deposit(50)",
          tone: "amber",
        },
        {
          term: "Inheritance & Polymorphism",
          badge: "Reuse & Flexibility",
          meaning: "Child classes inherit from a parent class (`class Dog(Animal):`) and can override methods with specialized behavior.",
          exampleHint: "super().__init__(name)",
          tone: "purple",
        },
      ],
      lessons: [
        { part: "10.1", title: "Introduction to Object-Oriented Programming" },
        { part: "10.2", title: "Classes and Objects" },
        { part: "10.3", title: "Attributes and Methods" },
        { part: "10.4", title: "Constructors (__init__)" },
        { part: "10.5", title: "Encapsulation" },
        { part: "10.6", title: "Inheritance" },
        { part: "10.7", title: "Polymorphism" },
        { part: "10.8", title: "Practical OOP Exercises" },
      ],
    },
    notes: {
      duration: "2 min",
      goal: "Introduce the 4 pillars and 8 lessons of OOP.",
      say: "Every object bundles *data* (attributes) and *behavior* (methods) into one clean package.",
      ask: "If you modeled a `Car` as a class, what are 2 attributes and 2 methods it would have?",
      watchOut: "Keep `class` (blueprint) vs `object` (instance) crystal clear.",
    },
  },
  {
    id: "ch10-1-intro-oop",
    moduleId: "ch10",
    layout: "concept-flow",
    badge: "Chapter 10 · 10.1",
    title: "10.1 Introduction to Object-Oriented Programming",
    lead: "OOP organizes code around real-world objects (Students, Orders, Accounts) rather than scattered variables and unrelated functions.",
    analogy: {
      title: "Blueprint vs Built Houses",
      text: "An architect draws ONE house blueprint (`class House`). Builders can construct 50 independent houses (`h1`, `h2`, ...) from that single blueprint — each with its own color and address.",
    },
    bullets: [
      {
        title: "Modularity",
        desc: "Each class encapsulates one clear concept and is easy to test and maintain.",
      },
      {
        title: "Reusability",
        desc: "Create unlimited objects from one class or extend existing classes via inheritance.",
      },
      {
        title: "Everything in Python Is an Object",
        desc: "Even `'hello'.upper()` and `[1, 2].append(3)` are calling methods on objects!",
      },
    ],
    flowSteps: [
      { step: "01", title: "Define Class", desc: "Write blueprint with attributes & methods.", tone: "blue" },
      { step: "02", title: "Create Objects", desc: "Instantiate independent copies.", tone: "emerald" },
      { step: "03", title: "Call Methods", desc: "Objects perform actions on their own data.", tone: "purple" },
    ],
    codeBlock: {
      title: "10.1 · oop_preview.py",
      code: `class Student:
    def __init__(self, name, score):
        self.name = name
        self.score = score

    def passed(self):
        return self.score >= 50

s1 = Student("Dara", 88)
s2 = Student("Sokha", 42)
print(s1.name, "passed?", s1.passed())
print(s2.name, "passed?", s2.passed())`,
    },
    notes: {
      duration: "3 min",
      goal: "Build intuition for OOP before diving into syntax details.",
      say: "Notice `s1` and `s2` share the same `Student` blueprint, yet hold completely independent names and scores.",
      ask: "How is `s1.passed()` cleaner than passing separate lists of names and scores around?",
      watchOut: "Reassure students that `self` will become second nature after 2 slides.",
    },
  },
  {
    id: "ch10-2-classes-objects",
    moduleId: "ch10",
    layout: "split-code",
    badge: "Chapter 10 · 10.2",
    title: "10.2 Classes and Objects",
    lead: "Define a class with `class PascalCaseName:` and instantiate objects by calling the class like a function.",
    syntaxAnatomy: {
      title: "Anatomy of Class & Instantiation",
      parts: [
        { token: "class", label: "Keyword", explain: "Declares a new blueprint", tone: "purple" },
        { token: "Book", label: "Class Name", explain: "PascalCase convention (capitalized)", tone: "blue" },
        { token: "book1 = Book(...)", label: "Object", explain: "Creates an independent instance", tone: "emerald" },
        { token: "isinstance(book1, Book)", label: "Check", explain: "Confirms object's class type", tone: "amber" },
      ],
    },
    points: [
      {
        tag: "PascalCase",
        title: "Naming Convention",
        desc: "Classes use `PascalCase` (`BankAccount`), while objects/variables use `snake_case` (`my_account`).",
      },
      {
        tag: "Independent State",
        title: "Separate Memory",
        desc: "Changing an attribute on `car1` never alters `car2`.",
      },
    ],
    codeBlock: {
      title: "10.2 · classes_objects.py",
      code: `class Car:
    wheels = 4  # class attribute shared by all cars

    def __init__(self, brand, color):
        self.brand = brand
        self.color = color

car1 = Car("Toyota", "White")
car2 = Car("Honda", "Blue")

print(car1.brand, car1.color, "| Wheels:", car1.wheels)
print(car2.brand, car2.color, "| Is Car?", isinstance(car2, Car))`,
    },
    notes: {
      duration: "3 min",
      goal: "Show class definition, instantiation, and class vs instance attributes.",
      say: "All cars share `wheels = 4`, while each car stores its own `brand` and `color`.",
      ask: "What does `isinstance(car1, Car)` return?",
      watchOut: "Remind students to capitalize class names (`Car`, not `car`).",
    },
  },
  {
    id: "ch10-3-attributes-methods",
    moduleId: "ch10",
    layout: "split-code",
    badge: "Chapter 10 · 10.3",
    title: "10.3 Attributes and Methods",
    lead: "Attributes store an object's data (`self.title`). Methods are functions defined inside a class that operate on `self`.",
    points: [
      {
        tag: "Attributes",
        title: "What an Object HAS",
        desc: "Accessed with dot notation: `product.name`, `product.price`.",
      },
      {
        tag: "Methods",
        title: "What an Object DOES",
        desc: "First parameter is always `self` — Python passes the calling object automatically.",
      },
      {
        tag: "__str__",
        title: "Clean String Display",
        desc: "Define `__str__(self)` so `print(obj)` shows a clean, human-readable summary.",
      },
    ],
    codeBlock: {
      title: "10.3 · attributes_methods.py",
      code: `class Product:
    def __init__(self, name, price):
        self.name = name
        self.price = price

    def apply_discount(self, percent):
        self.price *= (1 - percent / 100)

    def __str__(self):
        return f"{self.name}: \${self.price:.2f}"

item = Product("Keyboard", 50.0)
print("Before:", item)
item.apply_discount(20)
print("After 20% off:", item)`,
    },
    notes: {
      duration: "4 min",
      goal: "Show how methods read and update `self` attributes and how `__str__` works.",
      say: "When you call `item.apply_discount(20)`, Python automatically passes `item` as `self` and `20` as `percent`.",
      ask: "Why must `__str__` use `return` instead of `print()`?",
      watchOut: "Forgetting `self` as the first parameter of a method causes a `TypeError`.",
    },
  },
  {
    id: "ch10-4-constructors",
    moduleId: "ch10",
    layout: "step-tracer",
    badge: "Chapter 10 · 10.4",
    title: "10.4 Constructors (__init__)",
    lead: "`__init__` (double underscores on both sides) runs automatically every time a new object is created, setting up its initial state.",
    rules: [
      {
        label: "Auto-Called",
        text: "You never call `__init__` manually — calling `Counter(10)` triggers it automatically.",
      },
      {
        label: "Default Values",
        text: "Constructors support default arguments like `def __init__(self, start=0):`.",
      },
      {
        label: "self.attr",
        text: "Always attach attributes to `self` (`self.count = start`) so they persist on the object.",
      },
    ],
    tracer: {
      title: "10.4 · constructor_trace.py",
      code: `class Counter:
    def __init__(self, start=0):
        self.count = start

    def increment(self):
        self.count += 1

c1 = Counter(10)
c2 = Counter()
c1.increment()
print("c1:", c1.count, "| c2:", c2.count)`,
    },
    notes: {
      duration: "4 min",
      goal: "Trace `__init__` execution and show independent object instances.",
      say: "Notice `c1` starts at `10` and becomes `11`, while `c2` uses the default `0` and stays untouched.",
      ask: "What happens if you accidentally write `count = start` instead of `self.count = start`?",
      watchOut: "Double underscore spelling: `__init__`, not `_init_`.",
    },
  },
  {
    id: "ch10-5-encapsulation",
    moduleId: "ch10",
    layout: "split-code",
    badge: "Chapter 10 · 10.5",
    title: "10.5 Encapsulation",
    lead: "Encapsulation protects an object's internal data by prefixing internal attributes with `_` and providing validated methods to read or update them.",
    points: [
      {
        tag: "Protected State",
        title: "Single Underscore `_balance`",
        desc: "Signals to other developers: 'Do not modify this directly — use the public methods!'",
      },
      {
        tag: "Validation",
        title: "Enforce Business Rules",
        desc: "`deposit()` and `withdraw()` reject negative amounts or overdrafts in one safe place.",
      },
      {
        tag: "Getter Method",
        title: "Controlled Read Access",
        desc: "`get_balance()` exposes the current balance cleanly without exposing internals.",
      },
    ],
    codeBlock: {
      title: "10.5 · encapsulation.py",
      code: `class BankAccount:
    def __init__(self, owner, balance=0):
        self.owner = owner
        self._balance = balance  # internal attribute

    def deposit(self, amount):
        if amount > 0:
            self._balance += amount

    def withdraw(self, amount):
        if 0 < amount <= self._balance:
            self._balance -= amount
            return True
        return False

    def get_balance(self):
        return self._balance

acc = BankAccount("Dara", 100)
acc.deposit(50)
ok = acc.withdraw(200)
print("Withdraw $200 allowed?", ok)
print("Safe balance:", acc.get_balance())`,
    },
    notes: {
      duration: "4 min",
      goal: "Explain why encapsulation prevents invalid states (like negative bank balances).",
      say: "Because withdrawals must go through `withdraw()`, the account can never accidentally drop below zero.",
      ask: "What happens if we try `acc.deposit(-50)`?",
      watchOut: "Mention Python also has double-underscore name mangling (`__attr`) and `@property` as next steps.",
    },
  },
  {
    id: "ch10-6-inheritance",
    moduleId: "ch10",
    layout: "split-code",
    badge: "Chapter 10 · 10.6",
    title: "10.6 Inheritance",
    lead: "A child class inherits attributes and methods from a parent class using `class Child(Parent):`, avoiding duplicate code.",
    points: [
      {
        tag: "Parent → Child",
        title: "`class Dog(Animal):`",
        desc: "The child automatically gets all methods of the parent and can add new ones.",
      },
      {
        tag: "super()",
        title: "Reuse Parent Constructor",
        desc: "`super().__init__(name)` runs the parent's setup before adding child-specific attributes.",
      },
      {
        tag: "Override",
        title: "Customize Behavior",
        desc: "Redefine a parent method in the child class to specialize how it behaves.",
      },
    ],
    codeBlock: {
      title: "10.6 · inheritance.py",
      code: `class Person:
    def __init__(self, name):
        self.name = name

    def greet(self):
        return f"Hi, I am {self.name}."

class Instructor(Person):
    def __init__(self, name, subject):
        super().__init__(name)
        self.subject = subject

    def greet(self):
        return f"Hi, I am {self.name}, teaching {self.subject}."

p = Person("Mina")
t = Instructor("Ratha", "Python")
print(p.greet())
print(t.greet())`,
    },
    notes: {
      duration: "4 min",
      goal: "Teach `class Child(Parent):`, `super()`, and method overriding.",
      say: "Notice `Instructor` reuses `Person.__init__` via `super()` and specializes `greet()`.",
      ask: "Is `isinstance(t, Person)` True or False? (True — every Instructor is a Person!)",
      watchOut: "Don't pass `self` inside `super().__init__(name)` — Python handles it automatically.",
    },
  },
  {
    id: "ch10-7-polymorphism",
    moduleId: "ch10",
    layout: "split-code",
    badge: "Chapter 10 · 10.7",
    title: "10.7 Polymorphism",
    lead: "Polymorphism ('many forms') lets different classes share the same method name so one clean loop works across all of them.",
    points: [
      {
        tag: "Same Interface",
        title: "Shared Method Name",
        desc: "`Rectangle`, `Circle`, and `Square` can each implement `.area()` differently.",
      },
      {
        tag: "Zero if-chains",
        title: "Clean Extensible Code",
        desc: "Loop over `shapes` and call `shape.area()` without checking `if type == ...`!",
      },
      {
        tag: "Duck Typing",
        title: "Python's Superpower",
        desc: "In Python, any object that implements `.area()` works seamlessly — even without a shared parent.",
      },
    ],
    codeBlock: {
      title: "10.7 · polymorphism.py",
      code: `class Rectangle:
    def __init__(self, w, h):
        self.w = w
        self.h = h
    def area(self):
        return self.w * self.h

class Circle:
    def __init__(self, r):
        self.r = r
    def area(self):
        return 3.14 * self.r * self.r

shapes = [Rectangle(4, 5), Circle(3)]
for shape in shapes:
    print(f"Area: {shape.area():.2f}")`,
    },
    notes: {
      duration: "4 min",
      goal: "Demonstrate clean polymorphism with a single loop calling `.area()` on different classes.",
      say: "Adding a `Triangle` class tomorrow requires zero changes to the `for shape in shapes:` loop!",
      ask: "What built-in Python function is polymorphic across strings, lists, and dicts? (`len()`!)",
      watchOut: "Highlight how polymorphism removes messy `if/elif` type checks.",
    },
  },
  {
    id: "ch10-8-practical-exercises",
    moduleId: "ch10",
    layout: "exercise",
    badge: "Chapter 10 · 10.8 · Exercise",
    title: "10.8 Practical OOP Exercises: Build a Book Class",
    lead: "Create a `Book` class with `__init__`, an `is_long()` method, and `__str__` formatting.",
    task: "Complete `Book` storing `self.title`, `self.author`, and `self.pages`. Make `is_long(self)` return `True` if `self.pages >= 300`, and `__str__(self)` return `f'{self.title} by {self.author} ({self.pages}p)'`.",
    expectedOutput: "Python 101 by Dara (220p)\nLong book? False\nClean Code by Mina (340p)\nLong book? True",
    starterCode: `class Book:
    def __init__(self, title, author, pages):
        # save attributes on self
        pass

    def is_long(self):
        return False

    def __str__(self):
        return ""

b1 = Book("Python 101", "Dara", 220)
b2 = Book("Clean Code", "Mina", 340)
print(b1)
print("Long book?", b1.is_long())
print(b2)
print("Long book?", b2.is_long())`,
    hint: "In `__init__`: `self.title = title`, `self.author = author`, `self.pages = pages`. In `is_long`: `return self.pages >= 300`. In `__str__`: `return f'{self.title} by {self.author} ({self.pages}p)'`.",
    solutionCode: `class Book:
    def __init__(self, title, author, pages):
        self.title = title
        self.author = author
        self.pages = pages

    def is_long(self):
        return self.pages >= 300

    def __str__(self):
        return f"{self.title} by {self.author} ({self.pages}p)"

b1 = Book("Python 101", "Dara", 220)
b2 = Book("Clean Code", "Mina", 340)
print(b1)
print("Long book?", b1.is_long())
print(b2)
print("Long book?", b2.is_long())`,
    notes: {
      duration: "5 min",
      goal: "Consolidate `__init__`, `self`, methods, and `__str__`.",
      say: "Remember `print(b1)` automatically calls `b1.__str__()`.",
      ask: "How would you create an `EBook(Book)` subclass that adds `file_size_mb`?",
      watchOut: "Check that `self.` is used on every attribute.",
    },
  },

  /* ==================== CHAPTER 11: PYTHON LIBRARIES ==================== */
  {
    id: "ch11-intro",
    moduleId: "ch11",
    layout: "module-intro",
    badge: "Chapter 11 · Overview",
    title: "11. Python Libraries",
    lead: "Unlock Python's massive ecosystem — manage libraries with `pip`, master built-in tools (`math`, `random`, `datetime`), and explore `requests`, `numpy`, `pandas`, and `matplotlib`.",
    moduleIntro: {
      goal: "Understand how Python libraries and packages are organized, manage dependencies with `pip`, use built-in libraries, and work with industry-standard data and web libraries.",
      whyItMatters: "Python's superpower isn't just the language — it's the ecosystem of battle-tested libraries that let you fetch APIs, analyze datasets, and plot charts in minutes.",
      definitions: [
        {
          term: "Library / Package",
          badge: "Ecosystem",
          meaning: "A collection of modules bundled together to solve a domain (web, math, data, charts).",
          exampleHint: "import pandas as pd",
          tone: "blue",
        },
        {
          term: "Standard Library",
          badge: "Built-in",
          meaning: "Modules pre-installed with Python: `math`, `random`, `datetime`, `csv`, `json`.",
          exampleHint: "import datetime",
          tone: "emerald",
        },
        {
          term: "requests & numpy",
          badge: "Web & Arrays",
          meaning: "`requests` simplifies HTTP API calls; `numpy` powers ultra-fast numerical arrays.",
          exampleHint: "pip install requests numpy",
          tone: "purple",
        },
        {
          term: "pandas & matplotlib",
          badge: "Data & Charts",
          meaning: "`pandas` handles tabular DataFrames; `matplotlib` creates line, bar, and scatter charts.",
          exampleHint: "pip install pandas matplotlib",
          tone: "amber",
        },
      ],
      lessons: [
        { part: "11.1", title: "Introduction to Python Libraries and Packages" },
        { part: "11.2", title: "Installing and Managing Libraries Using pip" },
        { part: "11.3", title: "Working with Built-in Libraries (math, random, datetime)" },
        { part: "11.4", title: "Working with External Libraries (requests, numpy)" },
        { part: "11.5", title: "Data Processing with pandas" },
        { part: "11.6", title: "Data Visualization with matplotlib" },
      ],
    },
    notes: {
      duration: "2 min",
      goal: "Introduce Chapter 11 — bridging core Python to real-world data & web development.",
      say: "Everything you learned in Chapters 1–10 (lists, dicts, loops, functions, classes) is the exact foundation used by these libraries!",
      ask: "Which library are you most excited to try in your first project?",
      watchOut: "Remind students external libraries are installed in their local VS Code terminal using `pip`.",
    },
  },
  {
    id: "ch11-1-intro-libraries",
    moduleId: "ch11",
    layout: "type-cards",
    badge: "Chapter 11 · 11.1",
    title: "11.1 Introduction to Python Libraries and Packages",
    lead: "Understanding how modules, packages, and libraries fit together helps you navigate any Python project with confidence.",
    cards: [
      {
        pill: "Module",
        accent: "blue",
        example: "utils.py",
        desc: "A single `.py` file containing functions, classes, and constants.",
        tip: "The smallest reusable unit in Python.",
      },
      {
        pill: "Package",
        accent: "emerald",
        example: "my_pkg/\n  __init__.py\n  helpers.py",
        desc: "A folder grouping multiple related modules together.",
        tip: "Allows structured imports like `from my_pkg import helpers`.",
      },
      {
        pill: "Library",
        accent: "purple",
        example: "numpy · pandas · requests",
        desc: "A complete collection of packages published for a specific purpose.",
        tip: "Over 500,000+ libraries are hosted free on PyPI.org.",
      },
      {
        pill: "Standard vs External",
        accent: "amber",
        example: "Built-in: math, csv\nExternal: pip install ...",
        desc: "Standard libraries ship with Python; external libraries are installed via `pip`.",
        tip: "Check the Standard Library before installing an extra dependency.",
      },
    ],
    notes: {
      duration: "3 min",
      goal: "Clarify module vs package vs library and Standard Library vs PyPI.",
      say: "Think of a module as a page, a package as a chapter, and a library as a full reference book.",
      ask: "Is `csv` part of the Standard Library or an external library? (Standard Library!)",
      watchOut: "Keep definitions crisp and practical.",
    },
  },
  {
    id: "ch11-2-pip-management",
    moduleId: "ch11",
    layout: "compare",
    badge: "Chapter 11 · 11.2",
    title: "11.2 Installing and Managing Libraries Using pip",
    lead: "Combine a project virtual environment (`.venv`) with `pip` commands to install, upgrade, pin, and uninstall packages cleanly.",
    columns: [
      {
        title: "Daily pip Commands",
        tone: "blue",
        rule: "Terminal / VS Code",
        example: `# Install one or more libraries
pip install requests numpy pandas matplotlib

# Upgrade or uninstall
pip install --upgrade pandas
pip uninstall requests

# Inspect version & details
pip show numpy`,
        desc: "Run these inside your activated virtual environment in VS Code's terminal.",
      },
      {
        title: "Reproducible Environments",
        tone: "emerald",
        rule: "Team Best Practice",
        example: `# 1. Create & activate isolated env
python3 -m venv .venv
source .venv/bin/activate

# 2. Export exact versions
pip freeze > requirements.txt

# 3. Recreate on any machine
pip install -r requirements.txt`,
        desc: "Guarantees your project runs with the exact same library versions on every laptop.",
      },
    ],
    notes: {
      duration: "3 min",
      goal: "Give students a clean cheat sheet for managing real Python environments.",
      say: "Always activate `.venv` before running `pip install` so your global Python stays clean.",
      ask: "What file lists all dependencies for a Python project? (`requirements.txt`)",
      watchOut: "Remind Windows users to run `.venv\\Scripts\\activate`.",
    },
  },
  {
    id: "ch11-3-builtin-libraries",
    moduleId: "ch11",
    layout: "split-code",
    badge: "Chapter 11 · 11.3",
    title: "11.3 Working with Built-in Libraries (math, random, datetime)",
    lead: "Combine `math`, `random`, and `datetime` to solve geometry, simulations, and date formatting without installing anything.",
    points: [
      {
        tag: "math",
        title: "Precision Math",
        desc: "`math.pi`, `math.sqrt()`, `math.ceil()`, `math.floor()`, and `math.factorial()`.",
      },
      {
        tag: "random",
        title: "Simulations & Sampling",
        desc: "`random.randint(1, 6)` for dice rolls and `random.choice(items)` for random picks.",
      },
      {
        tag: "datetime",
        title: "Dates & Formatting",
        desc: "`datetime.date.today()` with `.year`, `.month`, `.day`, and `.strftime()`.",
      },
    ],
    codeBlock: {
      title: "11.3 · builtin_libs.py",
      code: `import math
import random
import datetime

radius = 5
circle_area = math.pi * (radius ** 2)
dice = [random.randint(1, 6) for _ in range(3)]
today = datetime.date.today()

print(f"Circle area (r=5): {circle_area:.2f}")
print("5! =", math.factorial(5))
print("3 dice rolls:", dice)
print("Report date:", today.strftime("%d/%m/%Y"))`,
    },
    notes: {
      duration: "4 min",
      goal: "Run all three built-in libraries together in one practical script.",
      say: "Click Run multiple times to see fresh dice rolls while math and date outputs stay exact.",
      ask: "How would you format today's date as `2026-11-30`?",
      watchOut: "Point out `%Y` (4-digit year) vs `%m` (month) vs `%d` (day).",
    },
  },
  {
    id: "ch11-4-external-requests-numpy",
    moduleId: "ch11",
    layout: "compare",
    badge: "Chapter 11 · 11.4",
    title: "11.4 Working with External Libraries (requests, numpy)",
    lead: "`requests` makes fetching JSON from web APIs effortless, while `numpy` brings vectorized high-speed math arrays to Python.",
    columns: [
      {
        title: "requests — Web APIs",
        tone: "blue",
        rule: "pip install requests",
        example: `import requests

url = "https://api.github.com/repos/python/cpython"
res = requests.get(url, timeout=10)

if res.status_code == 200:
    data = res.json()
    print("Stars:", data["stargazers_count"])`,
        desc: "Handles HTTP GET/POST, headers, timeouts, and `.json()` parsing in 3 lines.",
      },
      {
        title: "numpy — Fast Numeric Arrays",
        tone: "purple",
        rule: "pip install numpy",
        example: `import numpy as np

scores = np.array([78, 85, 92, 88, 95])
curved = scores + 5  # vectorized math!

print("Mean:", np.mean(scores))
print("Curved:", curved)`,
        desc: "Performs math on entire arrays at C speed without writing Python loops.",
      },
    ],
    codeBlock: {
      title: "11.4 · api_and_array_logic.py",
      code: `# Pure-Python preview of the exact same JSON & array stats!
api_response = {"repo": "cpython", "stars": 64200, "language": "Python"}
scores = [78, 85, 92, 88, 95]

mean_score = sum(scores) / len(scores)
curved = [s + 5 for s in scores]

print(f"Repo: {api_response['repo']} ({api_response['stars']} stars)")
print(f"Mean score: {mean_score:.1f} | Curved: {curved}")`,
    },
    notes: {
      duration: "4 min",
      goal: "Show idiomatic `requests` and `numpy` patterns students will run in VS Code.",
      say: "Notice how `numpy` lets you write `scores + 5` directly on an entire array — no loop needed!",
      ask: "Why should you always check `res.status_code == 200` (or `res.raise_for_status()`)?",
      watchOut: "Always include `timeout=10` in `requests.get()` in production code.",
    },
  },
  {
    id: "ch11-5-pandas",
    moduleId: "ch11",
    layout: "compare",
    badge: "Chapter 11 · 11.5",
    title: "11.5 Data Processing with pandas",
    lead: "`pandas` introduces the `DataFrame` — a programmable spreadsheet table for loading CSVs, filtering rows, grouping, and computing summaries.",
    columns: [
      {
        title: "Load & Inspect CSV",
        tone: "blue",
        rule: "pip install pandas",
        example: `import pandas as pd

df = pd.read_csv("students.csv")
print(df.head())        # first 5 rows
print(df.describe())    # count, mean, min, max`,
        desc: "One line loads an entire CSV into a labeled DataFrame with typed columns.",
      },
      {
        title: "Filter, Add Column & Group",
        tone: "emerald",
        rule: "Table Operations",
        example: `top = df[df["score"] >= 85]
df["passed"] = df["score"] >= 50
avg_by_grade = df.groupby("grade")["score"].mean()

top.to_csv("top_students.csv", index=False)`,
        desc: "Filter rows, derive new columns, aggregate with `.groupby()`, and export cleanly.",
      },
    ],
    codeBlock: {
      title: "11.5 · dataframe_preview.py",
      code: `# Live table filter & summary using our virtual students.csv!
import csv

with open("students.csv", "r") as f:
    rows = list(csv.reader(f))[1:]

top_students = [(name, int(score)) for name, score, _ in rows if int(score) >= 85]
avg = sum([int(score) for _, score, _ in rows]) / len(rows)

print("Top students (>= 85):", top_students)
print(f"Class average: {avg:.1f}")`,
    },
    notes: {
      duration: "4 min",
      goal: "Introduce `pandas.DataFrame`, `read_csv`, boolean filtering, and `groupby`.",
      say: "If you know Excel tables, `pandas` is Excel supercharged with Python automation.",
      ask: "What does `index=False` do when calling `to_csv()`? (Avoids writing an extra row-number column.)",
      watchOut: "Remind students to install pandas locally via `pip install pandas`.",
    },
  },
  {
    id: "ch11-6-matplotlib",
    moduleId: "ch11",
    layout: "compare",
    badge: "Chapter 11 · 11.6",
    title: "11.6 Data Visualization with matplotlib",
    lead: "`matplotlib.pyplot` turns numbers into clear line charts, bar charts, and scatter plots ready for reports and dashboards.",
    columns: [
      {
        title: "Bar & Line Chart with pyplot",
        tone: "amber",
        rule: "pip install matplotlib",
        example: `import matplotlib.pyplot as plt

months = ["Jan", "Feb", "Mar", "Apr"]
sales  = [120, 155, 190, 230]

plt.bar(months, sales, color="#2563EB")
plt.title("Monthly Python Course Signups")
plt.xlabel("Month")
plt.ylabel("Students")
plt.savefig("signups.png", dpi=150)
plt.show()`,
        desc: "Label your title and axes clearly, then save high-res PNGs with `plt.savefig()`.",
      },
      {
        title: "Common Chart Types",
        tone: "purple",
        rule: "Pick the Right Visual",
        example: `plt.plot(x, y)     # Trend over time
plt.bar(x, y)      # Compare categories
plt.scatter(x, y)  # Relationship (X vs Y)
plt.hist(values)   # Distribution of scores`,
        desc: "Match the chart to your story: line for trends, bar for comparisons, scatter for correlations.",
      },
    ],
    codeBlock: {
      title: "11.6 · terminal_bar_chart.py",
      code: `# Live bar chart preview right in the terminal!
signups = [("Jan", 12), ("Feb", 16), ("Mar", 20), ("Apr", 24)]

print("Monthly Python Course Signups")
print("-" * 34)
for month, count in signups:
    bar = "#" * count
    print(f"{month} | {bar} ({count})")`,
    },
    notes: {
      duration: "4 min",
      goal: "Wrap up the 11-chapter course by turning data into clear visual stories with `matplotlib`.",
      say: "Congratulations on completing all 11 chapters of Python Programming! You now have the full toolkit from syntax to OOP and data libraries.",
      ask: "Which chart type would you pick to compare sales across 5 products? (`plt.bar`!)",
      watchOut: "Always call `plt.savefig()` *before* `plt.show()`, since `show()` clears the figure.",
    },
  },
];
