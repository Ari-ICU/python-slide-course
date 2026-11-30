import type { SlideData } from "@/data/slides";

export const CHAPTER_07_TO_09_SLIDES: SlideData[] = [
  /* ==================== CHAPTER 07: FUNCTIONS ==================== */
  {
    id: "ch07-intro",
    moduleId: "ch07",
    layout: "module-intro",
    badge: "Chapter 07 · Overview",
    title: "7. Functions",
    lead: "Package reusable logic into clean, named blocks with parameters, return values, default/keyword arguments, scope, lambdas, and recursion.",
    moduleIntro: {
      goal: "Design clean, modular functions using `def`, `return`, default/keyword arguments, local vs global scope, `lambda`, and basic recursion.",
      whyItMatters: "Functions turn long scripts into readable, testable building blocks that you can reuse across projects.",
      definitions: [
        {
          term: "def",
          badge: "Define",
          meaning: "Keyword used to create a reusable named function.",
          exampleHint: "def greet(name):",
          tone: "blue",
        },
        {
          term: "Parameter / Argument",
          badge: "Input",
          meaning: "Parameters are placeholders in `def`; arguments are the actual values passed when calling.",
          exampleHint: 'greet("Dara")',
          tone: "purple",
        },
        {
          term: "return",
          badge: "Output",
          meaning: "Sends a computed value back to the caller so it can be stored or reused.",
          exampleHint: "return price * 0.9",
          tone: "emerald",
        },
        {
          term: "Scope & Lambda",
          badge: "Advanced",
          meaning: "Scope controls where variables live; `lambda` creates compact 1-line anonymous functions.",
          exampleHint: "lambda x: x * 2",
          tone: "amber",
        },
      ],
      lessons: [
        { part: "7.1", title: "Introduction to Functions" },
        { part: "7.2", title: "Defining and Calling Functions" },
        { part: "7.3", title: "Function Parameters and Arguments" },
        { part: "7.4", title: "Return Values" },
        { part: "7.5", title: "Default and Keyword Arguments" },
        { part: "7.6", title: "Variable Scope" },
        { part: "7.7", title: "Lambda Functions" },
        { part: "7.8", title: "Introduction to Recursion" },
        { part: "7.9", title: "Practical Exercises" },
      ],
    },
    notes: {
      duration: "2 min",
      goal: "Introduce Chapter 7's 9 function lessons.",
      say: "Think of a function like a coffee machine: give it inputs (beans, water) and it returns an output (espresso).",
      ask: "Which built-in functions have we already used? (`print`, `len`, `int`, `range`, `type`!)",
      watchOut: "Emphasize the difference between defining a function and calling it.",
    },
  },
  {
    id: "ch07-1-intro-functions",
    moduleId: "ch07",
    layout: "concept-flow",
    badge: "Chapter 07 · 7.1",
    title: "7.1 Introduction to Functions",
    lead: "A function is a named, reusable block of code that performs one clear job. Write it once, call it anywhere.",
    analogy: {
      title: "Input → Machine → Output",
      text: "Just like a calculator button, you don't rewrite the math formula every time — you pass inputs in and receive the result back.",
    },
    bullets: [
      {
        title: "Reusability",
        desc: "Avoid copying and pasting the same logic in 10 places.",
      },
      {
        title: "Readability",
        desc: "Descriptive names like `calculate_tax(amount)` explain intent immediately.",
      },
      {
        title: "Easier Debugging",
        desc: "Fix a bug once inside the function, and every caller gets the fix.",
      },
    ],
    flowSteps: [
      { step: "01", title: "Inputs", desc: "Pass arguments inside `( ... )`.", tone: "blue" },
      { step: "02", title: "Process", desc: "Function body runs its steps.", tone: "amber" },
      { step: "03", title: "Output", desc: "`return` hands back the result.", tone: "emerald" },
    ],
    codeBlock: {
      title: "7.1 · why_functions.py",
      code: `def apply_discount(price, percent):
    return price * (1 - percent / 100)

print("Shirt:", apply_discount(25, 10))
print("Shoes:", apply_discount(80, 20))`,
    },
    notes: {
      duration: "3 min",
      goal: "Motivate why functions are essential for clean software.",
      say: "One `apply_discount` function cleanly serves every product in a store.",
      ask: "What if the store adds a 3rd item? How many lines do we need?",
      watchOut: "Keep functions small and focused on one responsibility.",
    },
  },
  {
    id: "ch07-2-defining-calling",
    moduleId: "ch07",
    layout: "split-code",
    badge: "Chapter 07 · 7.2",
    title: "7.2 Defining and Calling Functions",
    lead: "Use `def name():` to define a function. Nothing inside runs until you call it with `name()`.",
    syntaxAnatomy: {
      title: "Anatomy of a Function Definition",
      parts: [
        { token: "def", label: "Keyword", explain: "Declares a new function", tone: "purple" },
        { token: "say_hello", label: "Name", explain: "snake_case verb describing the job", tone: "blue" },
        { token: "():", label: "Params + Colon", explain: "Inputs (optional) + start of body", tone: "amber" },
        { token: "    print(...)", label: "Body", explain: "Indented code that runs when called", tone: "emerald" },
      ],
    },
    points: [
      {
        tag: "Define First",
        title: "Order Matters",
        desc: "Always define a function with `def` before calling it in your script.",
      },
      {
        tag: "Call with ()",
        title: "Parentheses Trigger Execution",
        desc: "`say_hello()` runs the function; writing `say_hello` without `()` just references it.",
      },
    ],
    codeBlock: {
      title: "7.2 · def_and_call.py",
      code: `def show_banner():
    print("========================")
    print("  PYTHON COURSE PORTAL  ")
    print("========================")

# Call the function twice
show_banner()
print("Welcome back, student!")
show_banner()`,
    },
    notes: {
      duration: "3 min",
      goal: "Make `def` vs calling unmistakable.",
      say: "Defining a function is like writing a recipe; calling `show_banner()` is actually cooking it.",
      ask: "What prints if we comment out both `show_banner()` calls?",
      watchOut: "Forgetting `()` when calling a function is a common slip.",
    },
  },
  {
    id: "ch07-3-parameters-arguments",
    moduleId: "ch07",
    layout: "split-code",
    badge: "Chapter 07 · 7.3",
    title: "7.3 Function Parameters and Arguments",
    lead: "Parameters are variables listed inside `def (...)`. Arguments are the concrete values you pass in when calling the function.",
    points: [
      {
        tag: "Positional",
        title: "Matched by Order",
        desc: "In `greet('Dara', 'Python')`, `'Dara'` binds to the 1st parameter and `'Python'` to the 2nd.",
      },
      {
        tag: "Exact Count",
        title: "Match Required Params",
        desc: "Passing too few or too many positional arguments raises a `TypeError`.",
      },
      {
        tag: "Clear Names",
        title: "Self-Documenting",
        desc: "Name parameters clearly (`width, height`) instead of vague letters (`a, b`).",
      },
    ],
    codeBlock: {
      title: "7.3 · params_args.py",
      code: `def introduce(name, course, level):
    print(f"{name} is learning {course} ({level}).")

introduce("Dara", "Python", "Beginner")
introduce("Mina", "Data Science", "Intermediate")`,
    },
    notes: {
      duration: "3 min",
      goal: "Clarify parameter vs argument terminology and positional matching.",
      say: "Notice how changing the arguments produces completely different output from the same 2-line function.",
      ask: "What happens if we call `introduce('Dara', 'Python')` with only 2 arguments?",
      watchOut: "Highlight `TypeError: missing 1 required positional argument`.",
    },
  },
  {
    id: "ch07-4-return-values",
    moduleId: "ch07",
    layout: "compare",
    badge: "Chapter 07 · 7.4",
    title: "7.4 Return Values",
    lead: "`return` hands a value back to the caller and immediately exits the function. Never confuse `return` with `print()`!",
    columns: [
      {
        title: "Using return (Reusable)",
        tone: "emerald",
        rule: "Sends Value Back",
        example: `def add(a, b):
    return a + b

total = add(10, 5)
print(total * 2)  # 30`,
        desc: "You can store the result, do more math on it, or pass it to another function.",
      },
      {
        title: "Only print() (Returns None)",
        tone: "red",
        rule: "Cannot Reuse Value",
        example: `def add_bad(a, b):
    print(a + b)

total = add_bad(10, 5)
print(total)  # None!`,
        desc: "`print()` only displays to the screen — the variable `total` receives `None`.",
      },
    ],
    codeBlock: {
      title: "7.4 · return_values.py",
      code: `def min_and_max(numbers):
    return min(numbers), max(numbers)  # returns a tuple

low, high = min_and_max([14, 3, 29, 8])
print(f"Lowest: {low}, Highest: {high}")`,
    },
    notes: {
      duration: "4 min",
      goal: "Eliminate the #1 beginner function mistake (`print` vs `return`) and show multi-value returns.",
      say: "Functions can return multiple values as a tuple — and we unpack them cleanly on the left.",
      ask: "Does any code *after* a `return` statement inside the same block run? (No!)",
      watchOut: "Check that students use `return` in exercises that compute values.",
    },
  },
  {
    id: "ch07-5-default-keyword-args",
    moduleId: "ch07",
    layout: "split-code",
    badge: "Chapter 07 · 7.5",
    title: "7.5 Default and Keyword Arguments",
    lead: "Give parameters default values so callers can omit them, and use keyword arguments (`name=value`) for clarity in any order.",
    points: [
      {
        tag: "Default Value",
        title: "`def greet(name, greeting='Hello'):`",
        desc: "If the caller omits `greeting`, Python automatically uses `'Hello'`.",
      },
      {
        tag: "Rule",
        title: "Defaults Come Last",
        desc: "Required parameters must always come before parameters with default values.",
      },
      {
        tag: "Keyword Args",
        title: "`order(item='Latte', qty=2)`",
        desc: "Passing by parameter name makes calls crystal clear and order-independent.",
      },
    ],
    codeBlock: {
      title: "7.5 · default_keyword.py",
      code: `def create_profile(name, role="Student", country="Cambodia"):
    return f"{name} | {role} | {country}"

print(create_profile("Dara"))
print(create_profile("Mina", "Mentor"))
print(create_profile(name="Sokha", country="Japan"))`,
    },
    notes: {
      duration: "4 min",
      goal: "Teach optional default parameters and named keyword calls.",
      say: "Keyword arguments let you skip optional middle parameters cleanly, like `country='Japan'`.",
      ask: "Can you put a default parameter *before* a required parameter?",
      watchOut: "Mention that mutable defaults like `items=[]` should be avoided (use `None`).",
    },
  },
  {
    id: "ch07-6-variable-scope",
    moduleId: "ch07",
    layout: "compare",
    badge: "Chapter 07 · 7.6",
    title: "7.6 Variable Scope",
    lead: "Scope determines where a variable is visible. Variables created inside a function are local to that function.",
    columns: [
      {
        title: "Local Scope",
        tone: "blue",
        rule: "Inside Function Only",
        example: `def calc():
    tax = 0.1  # local variable
    return 100 * tax

print(calc())
# print(tax) -> NameError!`,
        desc: "`tax` exists only while `calc()` is running and cannot be read outside.",
      },
      {
        title: "Global Scope",
        tone: "amber",
        rule: "Top Level of File",
        example: `TAX_RATE = 0.1  # global constant

def calc(amount):
    return amount * TAX_RATE

print(calc(200))`,
        desc: "Functions can *read* globals, but best practice is passing values in as parameters.",
      },
    ],
    codeBlock: {
      title: "7.6 · scope_demo.py",
      code: `message = "Global greeting"

def test_scope():
    message = "Local greeting"  # new local variable
    print("Inside function:", message)

test_scope()
print("Outside function:", message)`,
    },
    notes: {
      duration: "4 min",
      goal: "Show local vs global variables and why local isolation prevents accidental bugs.",
      say: "Notice that assigning `message` inside `test_scope()` did NOT overwrite the outer global `message`.",
      ask: "Why is passing parameters better than modifying global variables?",
      watchOut: "Keep scope practical: prefer parameters + `return` over the `global` keyword.",
    },
  },
  {
    id: "ch07-7-lambda-functions",
    moduleId: "ch07",
    layout: "split-code",
    badge: "Chapter 07 · 7.7",
    title: "7.7 Lambda Functions",
    lead: "A `lambda` is a concise, single-expression anonymous function: `lambda params: expression`.",
    syntaxAnatomy: {
      title: "Anatomy of a Lambda",
      parts: [
        { token: "lambda", label: "Keyword", explain: "Starts an anonymous function", tone: "purple" },
        { token: "x, y", label: "Parameters", explain: "Comma-separated inputs (no parens)", tone: "blue" },
        { token: ":", label: "Colon", explain: "Separates inputs from the single expression", tone: "amber" },
        { token: "x + y", label: "Return Expr", explain: "Automatically returned (no `return` keyword)", tone: "emerald" },
      ],
    },
    points: [
      {
        tag: "One Expression",
        title: "Short & Inline",
        desc: "Best for tiny one-off transformations with `map()`, `filter()`, or `sorted(key=...)`.",
      },
      {
        tag: "When to Use def",
        title: "Readability First",
        desc: "If logic needs multiple lines or a name you reuse often, write a normal `def` function.",
      },
    ],
    codeBlock: {
      title: "7.7 · lambda_demo.py",
      code: `square = lambda x: x * x
print("Square of 6:", square(6))

nums = [1, 2, 3, 4, 5, 6]
doubled = list(map(lambda n: n * 2, nums))
evens = list(filter(lambda n: n % 2 == 0, nums))

print("Doubled:", doubled)
print("Evens:", evens)`,
    },
    notes: {
      duration: "4 min",
      goal: "Introduce `lambda` and demonstrate it with `map()` and `filter()`.",
      say: "Lambdas automatically return their expression — never write the `return` keyword inside a lambda.",
      ask: "How would you write `evens` as a list comprehension instead?",
      watchOut: "Compare `lambda` + `map/filter` with list comprehensions.",
    },
  },
  {
    id: "ch07-8-recursion",
    moduleId: "ch07",
    layout: "step-tracer",
    badge: "Chapter 07 · 7.8",
    title: "7.8 Introduction to Recursion",
    lead: "Recursion is when a function calls itself to break a problem into smaller versions of the same problem.",
    rules: [
      {
        label: "Base Case",
        text: "The stopping condition (e.g., `if n <= 1: return 1`). Without it, recursion runs forever!",
      },
      {
        label: "Recursive Case",
        text: "Calls itself with a smaller input (`n - 1`) that moves closer to the base case.",
      },
      {
        label: "Classic Examples",
        text: "Factorial (`5! = 5 × 4!`), Fibonacci numbers, and traversing nested folders/trees.",
      },
    ],
    tracer: {
      title: "7.8 · recursion_factorial.py",
      code: `def factorial(n):
    if n <= 1:
        return 1
    return n * factorial(n - 1)

result = factorial(4)
print("4! =", result)`,
    },
    notes: {
      duration: "4 min",
      goal: "Explain base case vs recursive case with factorial.",
      say: "`factorial(4)` computes `4 * factorial(3)` → `4 * 3 * 2 * 1 = 24`.",
      ask: "What happens if we remove `if n <= 1: return 1`?",
      watchOut: "Always check both rules: base case + shrinking input.",
    },
  },
  {
    id: "ch07-9-practical-exercises",
    moduleId: "ch07",
    layout: "exercise",
    badge: "Chapter 07 · 7.9 · Exercise",
    title: "7.9 Practical Exercises: Temperature & Discount Helper",
    lead: "Write two clean functions with `return` and default parameters.",
    task: "Complete `c_to_f(celsius)` returning `celsius * 9 / 5 + 32`, and `final_price(amount, discount=10)` returning `amount * (1 - discount / 100)`. Print the two expected lines.",
    expectedOutput: "25C = 77.0F\nFinal price: $45.00",
    starterCode: `def c_to_f(celsius):
    # return Fahrenheit value
    return 0

def final_price(amount, discount=10):
    # return discounted price
    return 0

print(f"25C = {c_to_f(25)}F")
print(f"Final price: \${final_price(50):.2f}")`,
    hint: "In `c_to_f`: `return celsius * 9 / 5 + 32`. In `final_price`: `return amount * (1 - discount / 100)`.",
    solutionCode: `def c_to_f(celsius):
    return celsius * 9 / 5 + 32

def final_price(amount, discount=10):
    return amount * (1 - discount / 100)

print(f"25C = {c_to_f(25)}F")
print(f"Final price: \${final_price(50):.2f}")`,
    notes: {
      duration: "5 min",
      goal: "Practice writing pure functions with default parameters and `return`.",
      say: "Notice `final_price(50)` uses the default `discount=10` automatically.",
      ask: "What does `final_price(50, 20)` return?",
      watchOut: "Ensure students use `return`, not `print` inside the functions.",
    },
  },

  /* ==================== CHAPTER 08: STRING MANIPULATION AND MODULES ==================== */
  {
    id: "ch08-intro",
    moduleId: "ch08",
    layout: "module-intro",
    badge: "Chapter 08 · Overview",
    title: "8. String Manipulation and Modules",
    lead: "Master string slicing, built-in string methods, and formatting — then organize and extend your code with built-in modules, custom modules, and `pip`.",
    moduleIntro: {
      goal: "Clean, slice, and format text effortlessly, import Python standard modules, create your own `.py` modules, and install third-party packages with `pip`.",
      whyItMatters: "Text processing is everywhere (user input, CSVs, web APIs), and modules let you scale from one script to real multi-file projects.",
      definitions: [
        {
          term: "String Slicing",
          badge: "text[a:b]",
          meaning: "Extracts a substring using start, stop, and optional step indices.",
          exampleHint: '"Python"[0:3] → "Pyt"',
          tone: "blue",
        },
        {
          term: "String Method",
          badge: "Immutable",
          meaning: "Built-in text helpers (`.strip()`, `.lower()`, `.split()`, `.replace()`) that return a new string.",
          exampleHint: '"  hi  ".strip() → "hi"',
          tone: "emerald",
        },
        {
          term: "Module",
          badge: ".py File",
          meaning: "Any `.py` file containing reusable functions, classes, or variables you can `import`.",
          exampleHint: "import math",
          tone: "purple",
        },
        {
          term: "pip",
          badge: "Package Manager",
          meaning: "Python's command-line installer for community libraries from PyPI.",
          exampleHint: "pip install requests",
          tone: "amber",
        },
      ],
      lessons: [
        { part: "8.1", title: "String Indexing and Slicing" },
        { part: "8.2", title: "Common String Methods" },
        { part: "8.3", title: "String Formatting" },
        { part: "8.4", title: "Introduction to Modules" },
        { part: "8.5", title: "Built-in Python Modules" },
        { part: "8.6", title: "Creating and Importing Custom Modules" },
        { part: "8.7", title: "Installing Packages with pip" },
      ],
    },
    notes: {
      duration: "2 min",
      goal: "Overview of Chapter 8: Strings + Modules + pip.",
      say: "Remember strings are immutable — methods always return a *new* string.",
      ask: "Why is splitting a big program into multiple `.py` modules helpful?",
      watchOut: "Remind students to save the result of string methods (`clean = text.strip()`).",
    },
  },
  {
    id: "ch08-1-string-indexing-slicing",
    moduleId: "ch08",
    layout: "split-code",
    badge: "Chapter 08 · 8.1",
    title: "8.1 String Indexing and Slicing",
    lead: "Strings work just like lists of characters: index from `0` (or `-1` from the end) and slice with `[start:stop:step]`.",
    points: [
      {
        tag: "Indexing",
        title: "Single Character",
        desc: "`word[0]` gets the first character; `word[-1]` gets the last character.",
      },
      {
        tag: "Slicing",
        title: "Substrings",
        desc: "`code[:3]` gets the first 3 chars; `code[-4:]` gets the last 4 chars.",
      },
      {
        tag: "Immutable",
        title: "Cannot Edit In Place",
        desc: "You cannot do `word[0] = 'J'` — build a new string instead.",
      },
    ],
    codeBlock: {
      title: "8.1 · string_slicing.py",
      code: `course = "Python Programming"

print("First char:", course[0])
print("Last char:", course[-1])
print("First word:", course[:6])
print("Second word:", course[7:])
print("Reversed:", course[::-1])`,
    },
    notes: {
      duration: "3 min",
      goal: "Apply list indexing/slicing rules directly to strings.",
      say: "Good news: everything you learned about list slicing in Chapter 6 works identically on strings!",
      ask: "What does `\"2026-11-30\"[:4]` extract?",
      watchOut: "Reinforce that strings are immutable.",
    },
  },
  {
    id: "ch08-2-string-methods",
    moduleId: "ch08",
    layout: "type-cards",
    badge: "Chapter 08 · 8.2",
    title: "8.2 Common String Methods",
    lead: "Python strings come packed with handy methods for cleaning, searching, splitting, and joining text.",
    cards: [
      {
        pill: ".strip() / .lower()",
        accent: "blue",
        example: '"  Hi  ".strip().lower()\n# "hi"',
        desc: "Removes surrounding whitespace and normalizes casing.",
        tip: "Always `.strip()` user input before comparing.",
      },
      {
        pill: ".replace()",
        accent: "emerald",
        example: '"cat".replace("c", "b")\n# "bat"',
        desc: "Replaces occurrences of a substring with new text.",
        tip: "Returns a new string; original stays unchanged.",
      },
      {
        pill: ".split()",
        accent: "amber",
        example: '"a,b,c".split(",")\n# ["a", "b", "c"]',
        desc: "Splits a string into a list of parts using a delimiter.",
        tip: "Calling `.split()` with no argument splits on whitespace.",
      },
      {
        pill: ".join()",
        accent: "purple",
        example: '"-".join(["2026", "11", "30"])\n# "2026-11-30"',
        desc: "Joins a list of strings using a separator string.",
        tip: "The exact inverse of `.split()`.",
      },
    ],
    codeBlock: {
      title: "8.2 · string_methods.py",
      code: `raw = "  dara, mina, sokha  "
cleaned = raw.strip().title()
names = [n.strip() for n in cleaned.split(",")]

print("Cleaned:", cleaned)
print("List:", names)
print("Joined:", " | ".join(names))`,
    },
    notes: {
      duration: "4 min",
      goal: "Demonstrate chaining `.strip()`, `.title()`, `.split()`, and `.join()`.",
      say: "Cleaning messy text like `'  dara, mina, sokha  '` is a daily real-world Python task.",
      ask: "What happens if you call `raw.strip()` without assigning it to a variable?",
      watchOut: "Remind students strings are immutable — `.strip()` does not modify `raw` in place.",
    },
  },
  {
    id: "ch08-3-string-formatting",
    moduleId: "ch08",
    layout: "compare",
    badge: "Chapter 08 · 8.3",
    title: "8.3 String Formatting",
    lead: "Format numbers, alignment, and variables cleanly. Modern Python prefers f-strings (`f\"...\"`) for readability and speed.",
    columns: [
      {
        title: "f-strings (Recommended)",
        tone: "emerald",
        rule: "Python 3.6+",
        example: `item = "Coffee"
price = 3.5
print(f"{item:<10} \${price:.2f}")
# Coffee     $3.50`,
        desc: "Put expressions and format specs directly inside `{...}`.",
      },
      {
        title: ".format() Method",
        tone: "blue",
        rule: "Template Reuse",
        example: `tpl = "Hello {}, score: {:.1f}"
print(tpl.format("Mina", 94.56))
# Hello Mina, score: 94.6`,
        desc: "Useful when storing a reusable template string separately.",
      },
    ],
    codeBlock: {
      title: "8.3 · formatting.py",
      code: `name = "Latte"
qty = 3
unit = 3.25
total = qty * unit

print(f"{'Item':<10} {'Qty':>4} {'Total':>8}")
print("-" * 24)
print(f"{name:<10} {qty:>4} \${total:>7.2f}")`,
    },
    notes: {
      duration: "3 min",
      goal: "Teach f-string format specifiers (`:.2f`, `<10`, `>4`).",
      say: "`:.2f` formats 2 decimal places; `<10` left-aligns in 10 spaces; `>4` right-aligns in 4 spaces.",
      ask: "How would you format `0.856` as a percentage? (`f'{0.856:.1%}'`!)",
      watchOut: "Always put the `f` right before the opening quote.",
    },
  },
  {
    id: "ch08-4-intro-modules",
    moduleId: "ch08",
    layout: "type-cards",
    badge: "Chapter 08 · 8.4",
    title: "8.4 Introduction to Modules",
    lead: "A module is simply a `.py` file containing reusable code. Python gives you three clean ways to import from a module.",
    cards: [
      {
        pill: "import mod",
        accent: "blue",
        example: "import math\nprint(math.sqrt(16))",
        desc: "Imports the entire module under its own namespace.",
        tip: "Clear where every function comes from.",
      },
      {
        pill: "from mod import fn",
        accent: "emerald",
        example: "from math import sqrt, pi\nprint(sqrt(25), pi)",
        desc: "Imports specific items directly so you don't need the module prefix.",
        tip: "Great when you only need 1 or 2 functions.",
      },
      {
        pill: "import mod as alias",
        accent: "purple",
        example: "import math as m\nprint(m.ceil(2.1))",
        desc: "Gives a module a shorter alias (like `import numpy as np`).",
        tip: "Standard convention in data science.",
      },
      {
        pill: "Avoid import *",
        accent: "red",
        example: "# Avoid:\nfrom math import *",
        desc: "Wildcard imports pollute your namespace and hide where names came from.",
        tip: "Always import explicitly!",
      },
    ],
    notes: {
      duration: "3 min",
      goal: "Teach the 3 clean import styles and why to avoid `import *`.",
      say: "You will see `import numpy as np` and `import pandas as pd` in Chapter 11 using aliases.",
      ask: "What is the advantage of `import math` over `from math import *`?",
      watchOut: "Warn never to name your own file `math.py` or `random.py` — it shadows the built-in module!",
    },
  },
  {
    id: "ch08-5-builtin-modules",
    moduleId: "ch08",
    layout: "split-code",
    badge: "Chapter 08 · 8.5",
    title: "8.5 Built-in Python Modules",
    lead: "Python's Standard Library ships with hundreds of ready-to-use modules — no installation required.",
    points: [
      {
        tag: "math",
        title: "Math Functions & Constants",
        desc: "`math.sqrt()`, `math.ceil()`, `math.floor()`, `math.factorial()`, and `math.pi`.",
      },
      {
        tag: "random",
        title: "Random Numbers & Choices",
        desc: "`random.randint(a, b)` for dice/games and `random.choice(list)` to pick a winner.",
      },
      {
        tag: "datetime",
        title: "Dates & Timestamps",
        desc: "`datetime.date.today()` and `.strftime('%Y-%m-%d')` for formatting dates.",
      },
    ],
    codeBlock: {
      title: "8.5 · builtin_modules.py",
      code: `import math
import random
import datetime

print("Square root of 81:", math.sqrt(81))
print("Lucky roll (1-6):", random.randint(1, 6))
print("Random pick:", random.choice(["Dara", "Mina", "Sokha"]))
print("Today:", datetime.date.today().strftime("%Y-%m-%d"))`,
    },
    notes: {
      duration: "4 min",
      goal: "Run `math`, `random`, and `datetime` live in the playground.",
      say: "Click Run a few times to watch `random.randint` and `random.choice` produce fresh values.",
      ask: "Which module would you check first if you needed to generate a random PIN?",
      watchOut: "Remind students `randint(1, 6)` includes BOTH endpoints 1 and 6.",
    },
  },
  {
    id: "ch08-6-custom-modules",
    moduleId: "ch08",
    layout: "compare",
    badge: "Chapter 08 · 8.6",
    title: "8.6 Creating and Importing Custom Modules",
    lead: "Save reusable functions in a separate `.py` file (e.g. `pricing.py`) in the same folder, then `import` it from `main.py`.",
    columns: [
      {
        title: "File 1: pricing.py (Your Module)",
        tone: "blue",
        rule: "Reusable Helpers",
        example: `TAX_RATE = 0.10

def add_tax(amount):
    return amount * (1 + TAX_RATE)

def format_usd(amount):
    return f"\${amount:.2f}"`,
        desc: "Holds pure, reusable business logic in one clean file.",
      },
      {
        title: "File 2: main.py (Your App)",
        tone: "emerald",
        rule: "Imports & Runs",
        example: `import pricing

subtotal = 40.0
total = pricing.add_tax(subtotal)
print("Total:", pricing.format_usd(total))`,
        desc: "Keeps your main script short and focused on high-level workflow.",
      },
    ],
    codeBlock: {
      title: "8.6 · module_pattern.py",
      code: `# Simulating clean separation of helper functions & main logic
def add_tax(amount, rate=0.10):
    return amount * (1 + rate)

def format_usd(amount):
    return f"\${amount:.2f}"

total = add_tax(40.0)
print("Total with 10% tax:", format_usd(total))`,
    },
    notes: {
      duration: "4 min",
      goal: "Show how multi-file Python projects work in VS Code.",
      say: "In VS Code, create `pricing.py` and `main.py` in the same folder — then `import pricing` works immediately!",
      ask: "What happens if `pricing.py` is in a subfolder called `utils/`? (`from utils import pricing`)",
      watchOut: "Mention `if __name__ == '__main__':` as a pro tip for runnable modules.",
    },
  },
  {
    id: "ch08-7-pip-packages",
    moduleId: "ch08",
    layout: "type-cards",
    badge: "Chapter 08 · 8.7",
    title: "8.7 Installing Packages with pip",
    lead: "`pip` installs community packages from PyPI (Python Package Index) right from your terminal.",
    cards: [
      {
        pill: "Install Package",
        accent: "blue",
        example: "pip install requests",
        desc: "Downloads and installs the latest version of a package and its dependencies.",
        tip: "On macOS/Linux you may use `pip3 install ...`.",
      },
      {
        pill: "Check Installed",
        accent: "emerald",
        example: "pip list",
        desc: "Displays every installed package and its version number.",
        tip: "Great for verifying a package is ready before importing.",
      },
      {
        pill: "Save Requirements",
        accent: "amber",
        example: "pip freeze > requirements.txt\npip install -r requirements.txt",
        desc: "Records exact versions so teammates can recreate your environment.",
        tip: "Always commit `requirements.txt` to Git.",
      },
      {
        pill: "Virtual Env (venv)",
        accent: "purple",
        example: "python3 -m venv .venv\nsource .venv/bin/activate",
        desc: "Keeps each project's packages isolated so versions never conflict.",
        tip: "On Windows activate with `.venv\\Scripts\\activate`.",
      },
    ],
    notes: {
      duration: "3 min",
      goal: "Introduce `pip` commands and virtual environments cleanly.",
      say: "Virtual environments (`.venv`) are like separate toolboxes for each project.",
      ask: "Why is `requirements.txt` essential when sharing a Python project?",
      watchOut: "Remind Windows vs macOS activation path differences.",
    },
  },

  /* ==================== CHAPTER 09: FILE HANDLING & EXCEPTION HANDLING ==================== */
  {
    id: "ch09-intro",
    moduleId: "ch09",
    layout: "module-intro",
    badge: "Chapter 09 · Overview",
    title: "9. File Handling and Exception Handling",
    lead: "Persist data to text and CSV files safely, and handle runtime errors gracefully with `try`, `except`, `else`, `finally`, and `raise`.",
    moduleIntro: {
      goal: "Open, read, write, and append text and CSV files using `with open(...)`, and protect programs against crashes using structured exception handling.",
      whyItMatters: "Real software reads files, saves user work, and handles bad input or missing files without crashing unexpectedly.",
      definitions: [
        {
          term: "with open()",
          badge: "Context Manager",
          meaning: "Opens a file and automatically closes it when the block finishes — even if an error occurs.",
          exampleHint: 'with open("notes.txt", "r") as f:',
          tone: "blue",
        },
        {
          term: "File Modes",
          badge: "r · w · a",
          meaning: "`'r'` reads, `'w'` overwrites/creates, and `'a'` appends to the end of a file.",
          exampleHint: 'open("log.txt", "a")',
          tone: "emerald",
        },
        {
          term: "Exception",
          badge: "Runtime Error",
          meaning: "An error object raised when something goes wrong (`ValueError`, `ZeroDivisionError`, `FileNotFoundError`).",
          exampleHint: "ZeroDivisionError",
          tone: "red",
        },
        {
          term: "try / except",
          badge: "Safety Net",
          meaning: "Catches specific exceptions cleanly so your program recovers instead of crashing.",
          exampleHint: "except ValueError:",
          tone: "amber",
        },
      ],
      lessons: [
        { part: "9.1", title: "Opening and Closing Files" },
        { part: "9.2", title: "Reading Files" },
        { part: "9.3", title: "Writing and Appending Files" },
        { part: "9.4", title: "Working with Text Files" },
        { part: "9.5", title: "Introduction to CSV Files" },
        { part: "9.6", title: "Understanding Errors and Exceptions" },
        { part: "9.7", title: "try, except, else, and finally" },
        { part: "9.8", title: "Raising Exceptions" },
      ],
    },
    notes: {
      duration: "2 min",
      goal: "Preview Chapter 9's File I/O and Exception Handling topics.",
      say: "Our in-browser runner even includes virtual `notes.txt` and `students.csv` files so you can run every file example live!",
      ask: "What happens if a program tries to open a file that doesn't exist?",
      watchOut: "Strongly recommend `with open(...)` over manual `.close()`.",
    },
  },
  {
    id: "ch09-1-opening-closing",
    moduleId: "ch09",
    layout: "compare",
    badge: "Chapter 09 · 9.1",
    title: "9.1 Opening and Closing Files",
    lead: "Always close files after using them to free system resources. The `with` statement closes the file automatically.",
    columns: [
      {
        title: "Recommended: with open()",
        tone: "emerald",
        rule: "Auto-Closes Safely",
        example: `with open("notes.txt", "r") as f:
    content = f.read()
# File is automatically closed here!`,
        desc: "Best practice in Python — closes the file even if an exception occurs inside the block.",
      },
      {
        title: "Manual open() & close()",
        tone: "amber",
        rule: "Easy to Forget",
        example: `f = open("notes.txt", "r")
content = f.read()
f.close()`,
        desc: "If an error happens before `f.close()`, the file handle can stay open.",
      },
    ],
    codeBlock: {
      title: "9.1 · open_close.py",
      code: `with open("notes.txt", "r") as f:
    text = f.read()

print("Read successfully! Length:", len(text), "chars")`,
    },
    notes: {
      duration: "3 min",
      goal: "Establish `with open(...) as f:` as the default habit.",
      say: "Remember the 3 modes: `'r'` read, `'w'` write (overwrites!), `'a'` append.",
      ask: "Why is `with open(...)` safer than calling `f.close()` manually?",
      watchOut: "Warn that `'w'` mode immediately erases any existing content in that file.",
    },
  },
  {
    id: "ch09-2-reading-files",
    moduleId: "ch09",
    layout: "split-code",
    badge: "Chapter 09 · 9.2",
    title: "9.2 Reading Files",
    lead: "Python offers three ways to read a file: `.read()` (all at once), `.readline()` (one line), and `.readlines()` (list of lines).",
    points: [
      {
        tag: ".read()",
        title: "Entire File as One String",
        desc: "Great for small config or text files.",
      },
      {
        tag: ".readlines()",
        title: "List of All Lines",
        desc: "Each element ends with `\\n` — use `.strip()` to clean each line.",
      },
      {
        tag: ".readline()",
        title: "One Line at a Time",
        desc: "Reads the next line each time you call it.",
      },
    ],
    codeBlock: {
      title: "9.2 · read_files.py",
      code: `with open("notes.txt", "r") as f:
    lines = f.readlines()

print("Total lines:", len(lines))
for idx, line in enumerate(lines, 1):
    print(f"Line {idx}: {line.strip()}")`,
    },
    notes: {
      duration: "3 min",
      goal: "Show `.read()`, `.readline()`, and `.readlines()` with `.strip()`.",
      say: "Always `.strip()` lines read from a file to remove the trailing newline `\\n`.",
      ask: "Why is `for line in f:` better for huge 2GB files than `f.read()`?",
      watchOut: "Forgetting `.strip()` causes double blank lines when printing.",
    },
  },
  {
    id: "ch09-3-writing-appending",
    moduleId: "ch09",
    layout: "split-code",
    badge: "Chapter 09 · 9.3",
    title: "9.3 Writing and Appending Files",
    lead: "Use mode `'w'` to create or overwrite a file, and mode `'a'` to add new lines to the end without erasing existing content.",
    points: [
      {
        tag: "Mode 'w'",
        title: "Write (Overwrites!)",
        desc: "Creates the file if missing, or clears existing content before writing.",
      },
      {
        tag: "Mode 'a'",
        title: "Append (Adds to End)",
        desc: "Preserves existing lines — ideal for logs, journals, and saving new entries.",
      },
      {
        tag: "\\n Newline",
        title: "Add Line Breaks Explicitly",
        desc: "`.write()` does NOT add a newline automatically — include `\\n` at the end.",
      },
    ],
    codeBlock: {
      title: "9.3 · write_append.py",
      code: `# 1. Write a brand-new file
with open("todo.txt", "w") as f:
    f.write("1. Review Python notes\\n")
    f.write("2. Finish exercises\\n")

# 2. Append another line
with open("todo.txt", "a") as f:
    f.write("3. Build a mini project\\n")

# 3. Verify by reading back
with open("todo.txt", "r") as f:
    print(f.read())`,
    },
    notes: {
      duration: "4 min",
      goal: "Contrast `'w'` vs `'a'` and demonstrate writing then reading back.",
      say: "Try changing `'a'` on line 7 to `'w'` and watch lines 1 and 2 disappear!",
      ask: "What happens if we forget `\\n` in `f.write(...)`?",
      watchOut: "Students often expect `f.write()` to behave like `print()` and add newlines.",
    },
  },
  {
    id: "ch09-4-working-text-files",
    moduleId: "ch09",
    layout: "split-code",
    badge: "Chapter 09 · 9.4",
    title: "9.4 Working with Text Files",
    lead: "Combine file reading with string methods to count words, search lines, and generate clean summaries.",
    points: [
      {
        tag: "Process",
        title: "Read → Split → Analyze",
        desc: "Read the text, split into lines or words, and compute statistics.",
      },
      {
        tag: "Filter",
        title: "Search for Keywords",
        desc: "Check `if 'python' in line.lower():` for case-insensitive search.",
      },
      {
        tag: "Save Report",
        title: "Write Results to a New File",
        desc: "Read from one file, transform data, and write the report to another file.",
      },
    ],
    codeBlock: {
      title: "9.4 · text_analyzer.py",
      code: `with open("notes.txt", "r") as f:
    text = f.read()

lines = [l for l in text.strip().split("\\n") if l]
words = text.split()

print("Lines:", len(lines))
print("Words:", len(words))
print("Mentions 'Python':", "python" in text.lower())`,
    },
    notes: {
      duration: "3 min",
      goal: "Show a realistic mini text-processing pipeline.",
      say: "In just 7 lines, we built a working word and line counter.",
      ask: "How could you count how many times `'python'` appears? (`text.lower().count('python')`)",
      watchOut: "Normalize case with `.lower()` before searching text.",
    },
  },
  {
    id: "ch09-5-csv-files",
    moduleId: "ch09",
    layout: "split-code",
    badge: "Chapter 09 · 9.5",
    title: "9.5 Introduction to CSV Files",
    lead: "CSV (Comma-Separated Values) is the universal spreadsheet exchange format. Python's built-in `csv` module parses rows cleanly into lists.",
    points: [
      {
        tag: "CSV Structure",
        title: "Header + Data Rows",
        desc: "Row 1 holds column names (`name,score,grade`); each line below is one record.",
      },
      {
        tag: "csv.reader()",
        title: "Read Rows as Lists",
        desc: "Each row becomes a list of strings, e.g. `['Dara', '92', 'A']`.",
      },
      {
        tag: "Convert Numbers",
        title: "CSV Cells Are Strings",
        desc: "Remember to wrap numeric columns in `int()` or `float()` before calculating.",
      },
    ],
    codeBlock: {
      title: "9.5 · read_csv.py",
      code: `import csv

with open("students.csv", "r") as f:
    rows = list(csv.reader(f))

header = rows[0]
data = rows[1:]
print("Columns:", header)

total_score = 0
for name, score, grade in data:
    total_score += int(score)
    print(f"{name}: {score} ({grade})")

print(f"Average score: {total_score / len(data):.1f}")`,
    },
    notes: {
      duration: "4 min",
      goal: "Parse a real CSV table with Python's `csv` module and compute an average.",
      say: "Notice we separate `header = rows[0]` from `data = rows[1:]`, then unpack each row cleanly.",
      ask: "Why did we write `int(score)` on line 12?",
      watchOut: "All values read by `csv.reader` start as strings!",
    },
  },
  {
    id: "ch09-6-errors-exceptions",
    moduleId: "ch09",
    layout: "type-cards",
    badge: "Chapter 09 · 9.6",
    title: "9.6 Understanding Errors and Exceptions",
    lead: "Syntax errors stop code before it runs. Exceptions happen *while* running — and Python tells you the exact type and line number.",
    cards: [
      {
        pill: "ValueError",
        accent: "amber",
        example: 'int("abc")',
        desc: "Right type, invalid value (e.g., non-numeric text passed to `int()`).",
        tip: "Very common with user input.",
      },
      {
        pill: "ZeroDivisionError",
        accent: "red",
        example: "10 / 0",
        desc: "Attempted division or modulo by zero.",
        tip: "Always guard denominators that could be `0`.",
      },
      {
        pill: "FileNotFoundError",
        accent: "blue",
        example: 'open("missing.txt")',
        desc: "Trying to read a file path that does not exist.",
        tip: "Catch it and show a friendly message.",
      },
      {
        pill: "KeyError / IndexError",
        accent: "purple",
        example: 'd["bad_key"]\nnums[99]',
        desc: "Looking up a missing dictionary key or out-of-range list index.",
        tip: "Use `.get()` for dicts or check `len()`.",
      },
    ],
    notes: {
      duration: "3 min",
      goal: "Help students read Python tracebacks calmly and recognize the top 4 exception types.",
      say: "Always read a Python error message from the bottom line up — the last line names the exact exception!",
      ask: "Which exception does `int('twenty')` raise?",
      watchOut: "Normalize errors as helpful clues, not scary failures.",
    },
  },
  {
    id: "ch09-7-try-except-else-finally",
    moduleId: "ch09",
    layout: "split-code",
    badge: "Chapter 09 · 9.7",
    title: "9.7 try, except, else, and finally",
    lead: "Handle risky operations cleanly with all 4 clauses: `try` runs risky code, `except` catches errors, `else` runs if no error occurred, and `finally` always runs.",
    points: [
      {
        tag: "try / except",
        title: "Catch Specific Errors",
        desc: "Catch `ValueError` and `ZeroDivisionError` separately for accurate messages.",
      },
      {
        tag: "else",
        title: "Runs Only on Success",
        desc: "Executes when `try` finishes with zero exceptions.",
      },
      {
        tag: "finally",
        title: "Always Executes",
        desc: "Ideal for cleanup (closing connections or printing a summary) whether or not an error happened.",
      },
    ],
    codeBlock: {
      title: "9.7 · try_except_full.py",
      code: `def safe_divide(a_text, b_text):
    try:
        a = float(a_text)
        b = float(b_text)
        result = a / b
    except ValueError:
        print("Error: Please enter valid numbers.")
    except ZeroDivisionError:
        print("Error: Cannot divide by zero.")
    else:
        print(f"Result: {result:.2f}")
    finally:
        print("--- Operation finished ---")

safe_divide("10", "4")
safe_divide("10", "0")
safe_divide("ten", "2")`,
    },
    notes: {
      duration: "4 min",
      goal: "Demonstrate all 4 blocks (`try`, `except`, `else`, `finally`) in one clear example.",
      say: "Watch how `--- Operation finished ---` prints in all 3 cases, while `else` only runs for `10 / 4`.",
      ask: "Why should you avoid a bare `except:` that hides every error?",
      watchOut: "Catching specific exception types prevents hiding real bugs.",
    },
  },
  {
    id: "ch09-8-raising-exceptions",
    moduleId: "ch09",
    layout: "split-code",
    badge: "Chapter 09 · 9.8",
    title: "9.8 Raising Exceptions",
    lead: "Use `raise` to trigger your own meaningful exception when invalid data violates your program's rules.",
    points: [
      {
        tag: "raise",
        title: "Fail Fast & Clearly",
        desc: "`raise ValueError('Age cannot be negative')` stops bad data before it corrupts state.",
      },
      {
        tag: "Validation",
        title: "Protect Functions",
        desc: "Check inputs at the top of a function, raise on invalid values, and catch in the caller.",
      },
      {
        tag: "Clean Messages",
        title: "Describe What Went Wrong",
        desc: "Include the bad value or rule in the message so debugging is instant.",
      },
    ],
    codeBlock: {
      title: "9.8 · raise_exception.py",
      code: `def withdraw(balance, amount):
    if amount <= 0:
        raise ValueError("Withdrawal amount must be positive")
    if amount > balance:
        raise ValueError("Insufficient funds")
    return balance - amount

try:
    new_bal = withdraw(100, 150)
    print("New balance:", new_bal)
except ValueError as err:
    print("Transaction blocked:", err)`,
    },
    notes: {
      duration: "4 min",
      goal: "Show defensive validation with `raise ValueError(...)` and `except ValueError as err:`.",
      say: "Change `150` to `40` and click Run to watch the valid withdrawal succeed.",
      ask: "What happens if we pass `-20` as the withdrawal amount?",
      watchOut: "Always pair `raise` with a clear, human-readable error message.",
    },
  },
];
