import type { SlideData } from "@/data/slides";

export const CHAPTER_01_TO_03_SLIDES: SlideData[] = [
  /* ==================== CHAPTER 01: INTRODUCTION TO PYTHON ==================== */
  {
    id: "ch01-intro",
    moduleId: "ch01",
    layout: "module-intro",
    badge: "Chapter 01 · Overview",
    title: "1. Introduction to Python",
    lead: "Discover what Python is, why it is one of the world's most popular languages, how to set up Python and VS Code, and how to write your first program.",
    moduleIntro: {
      goal: "Install Python and Visual Studio Code, understand how the Python interpreter executes code, and write your first clean Python program with comments.",
      whyItMatters: "A smooth environment setup and clear grasp of Python's readable syntax let you focus on solving problems from day one.",
      definitions: [
        {
          term: "Python",
          badge: "Language",
          meaning: "A high-level, interpreted programming language known for clean, English-like syntax.",
          exampleHint: 'print("Hello, Python!")',
          tone: "blue",
        },
        {
          term: "Interpreter",
          badge: "Engine",
          meaning: "The program that reads and executes your `.py` file line by line from top to bottom.",
          exampleHint: "python3 main.py",
          tone: "emerald",
        },
        {
          term: "VS Code",
          badge: "IDE / Editor",
          meaning: "A free, lightweight code editor with syntax highlighting, integrated terminal, and Python extensions.",
          exampleHint: "main.py → Run ▶",
          tone: "purple",
        },
        {
          term: "Comment (#)",
          badge: "Note",
          meaning: "Text starting with `#` that Python ignores — written purely for humans reading the code.",
          exampleHint: "# Calculate total price",
          tone: "amber",
        },
      ],
      lessons: [
        { part: "1.1", title: "What is Python?" },
        { part: "1.2", title: "History and Applications of Python" },
        { part: "1.3", title: "Installing Python" },
        { part: "1.4", title: "Setting Up Visual Studio Code" },
        { part: "1.5", title: "Python Interpreter and Running Python Programs" },
        { part: "1.6", title: "Writing the First Python Program" },
        { part: "1.7", title: "Python Syntax and Comments" },
      ],
    },
    notes: {
      duration: "2 min",
      goal: "Introduce Chapter 1 and its 7 foundational topics.",
      say: "We start by understanding Python, installing the tools, and running our very first program.",
      ask: "What do you hope to build with Python by the end of this course?",
      watchOut: "Keep setup calm and step-by-step so beginners feel confident.",
    },
  },
  {
    id: "ch01-1-what-is-python",
    moduleId: "ch01",
    layout: "concept-flow",
    badge: "Chapter 01 · 1.1",
    title: "1.1 What is Python?",
    lead: "Python is a high-level, general-purpose, interpreted programming language designed to emphasize code readability and simplicity.",
    analogy: {
      title: "Plain-English Instructions",
      text: "Instead of cryptic symbols and boilerplate, Python reads almost like writing a clear recipe in English.",
    },
    bullets: [
      {
        title: "Readable & Concise",
        desc: "Uses clean indentation instead of curly braces `{ }`, so you write fewer lines to do more work.",
      },
      {
        title: "Cross-Platform",
        desc: "Runs smoothly on Windows, macOS, and Linux without rewriting your code.",
      },
      {
        title: "Batteries Included",
        desc: "Comes with a rich standard library plus hundreds of thousands of community packages.",
      },
    ],
    flowSteps: [
      {
        step: "01",
        title: "Readable",
        desc: "Clean syntax that beginners learn fast and pros love.",
        tone: "blue",
      },
      {
        step: "02",
        title: "Interpreted",
        desc: "Run code immediately without a separate compile step.",
        tone: "emerald",
      },
      {
        step: "03",
        title: "Versatile",
        desc: "Web apps, AI, automation, data science, and more.",
        tone: "purple",
      },
    ],
    codeBlock: {
      title: "1.1 · python_preview.py",
      code: `# Python reads almost like plain English
name = "Dara"
languages = ["Python", "SQL", "HTML"]

print("Welcome,", name)
print("Skills to learn:", len(languages))`,
    },
    notes: {
      duration: "3 min",
      goal: "Explain the core traits of Python: readable, interpreted, versatile.",
      say: "Run this preview right away so students see how approachable real Python code looks.",
      ask: "Even without knowing Python yet, can you guess what the two `print` lines will output?",
      watchOut: "Don't dive into lists or `len()` details yet — just highlight readability.",
    },
  },
  {
    id: "ch01-2-history-applications",
    moduleId: "ch01",
    layout: "type-cards",
    badge: "Chapter 01 · 1.2",
    title: "1.2 History and Applications of Python",
    lead: "Created by Guido van Rossum in 1991 (named after Monty Python), Python evolved into the backbone of modern software, AI, and data science.",
    cards: [
      {
        pill: "Web Development",
        accent: "blue",
        example: "Django · FastAPI · Flask",
        desc: "Powering APIs and backends for Instagram, Spotify, and Dropbox.",
        tip: "Fast to prototype and scale to millions of users.",
      },
      {
        pill: "Data & AI",
        accent: "purple",
        example: "pandas · NumPy · PyTorch",
        desc: "The #1 language for machine learning, analytics, and data visualization.",
        tip: "Used by researchers, analysts, and AI labs worldwide.",
      },
      {
        pill: "Automation",
        accent: "emerald",
        example: "Scripts · Files · Bots",
        desc: "Automate spreadsheets, rename 1,000 files, scrape web data, or send reports.",
        tip: "Turn repetitive 2-hour tasks into a 2-second script.",
      },
      {
        pill: "Timeline",
        accent: "amber",
        example: "1991 → Python 2 → Python 3",
        desc: "Created in 1991 by Guido van Rossum. Today we use Python 3 (Python 2 retired in 2020).",
        tip: "Always install and learn Python 3.",
      },
    ],
    notes: {
      duration: "3 min",
      goal: "Give context on Python's origin and where it is used in industry.",
      say: "Python isn't just a classroom language — it powers major web platforms, AI models, and everyday automation.",
      ask: "Which of these areas (Web, Data/AI, Automation) excites you most?",
      watchOut: "Make sure students know we strictly use Python 3.",
    },
  },
  {
    id: "ch01-3-install-python",
    moduleId: "ch01",
    layout: "install-guide",
    badge: "Chapter 01 · 1.3",
    title: "1.3 Installing Python",
    lead: "Pick your operating system below, follow the 3 quick steps, and verify Python 3 in your terminal.",
    notes: {
      duration: "4 min",
      goal: "Ensure every student has Python 3 installed and verified.",
      say: "On Windows, make sure to check 'Add python.exe to PATH'. On macOS, use `python3 --version`.",
      ask: "What version number appeared when you ran the verification command?",
      watchOut: "Forgetting PATH on Windows is the #1 installation hiccup.",
    },
  },
  {
    id: "ch01-4-setup-vscode",
    moduleId: "ch01",
    layout: "ide-tour",
    badge: "Chapter 01 · 1.4",
    title: "1.4 Setting Up Visual Studio Code",
    lead: "Install VS Code, add Microsoft's official Python extension, and explore the 4 essential areas of the workspace.",
    notes: {
      duration: "4 min",
      goal: "Familiarize students with VS Code's File Explorer, Code Editor, Run button, and Terminal.",
      say: "Click each numbered zone to inspect what it does before opening VS Code on your laptop.",
      ask: "Which panel shows the output of `print()` when you click Run?",
      watchOut: "Remind students to install the official 'Python' extension by Microsoft and select the Python 3 interpreter.",
    },
  },
  {
    id: "ch01-5-interpreter-running",
    moduleId: "ch01",
    layout: "concept-flow",
    badge: "Chapter 01 · 1.5",
    title: "1.5 Python Interpreter and Running Python Programs",
    lead: "When you run a `.py` file, the Python interpreter reads your instructions line by line from top to bottom and executes each one.",
    analogy: {
      title: "Live Translator",
      text: "Think of the interpreter as a live translator reading your script one sentence at a time and immediately telling the computer what to do.",
    },
    bullets: [
      {
        title: "Interactive Mode (REPL)",
        desc: "Type `python3` in your terminal to test single lines instantly at the `>>>` prompt.",
      },
      {
        title: "Script Mode (.py files)",
        desc: "Save your code in `hello.py` and run `python3 hello.py` (or press ▶ in VS Code).",
      },
      {
        title: "Top-to-Bottom Execution",
        desc: "Line 1 runs before Line 2. If an error occurs on Line 3, execution stops right there.",
      },
    ],
    flowSteps: [
      {
        step: "01",
        title: "Write .py File",
        desc: "Save Python source code in VS Code.",
        tone: "blue",
      },
      {
        step: "02",
        title: "Interpreter Reads",
        desc: "Checks syntax and executes line by line.",
        tone: "amber",
      },
      {
        step: "03",
        title: "Terminal Output",
        desc: "Displays results or helpful error messages.",
        tone: "emerald",
      },
    ],
    codeBlock: {
      title: "1.5 · execution_order.py",
      code: `print("Step 1: Program started")
print("Step 2: Processing...")
print("Step 3: Finished!")`,
    },
    notes: {
      duration: "3 min",
      goal: "Explain REPL vs Script Mode and top-to-bottom execution.",
      say: "Notice how each `print` appears in exact order from top to bottom.",
      ask: "What happens if we swap lines 1 and 3?",
      watchOut: "Remind students to save their `.py` file before running it in the terminal.",
    },
  },
  {
    id: "ch01-6-first-program",
    moduleId: "ch01",
    layout: "split-code",
    badge: "Chapter 01 · 1.6",
    title: "1.6 Writing the First Python Program",
    lead: "Use the built-in `print()` function to display text, numbers, or multiple values on screen.",
    syntaxAnatomy: {
      title: "Anatomy of a print() Call",
      parts: [
        { token: "print", label: "Function", explain: "Built-in command that displays output", tone: "blue" },
        { token: "(", label: "Open Paren", explain: "Starts the list of values to display", tone: "amber" },
        { token: '"Hello, World!"', label: "String", explain: "Text wrapped in matching quotes", tone: "emerald" },
        { token: ")", label: "Close Paren", explain: "Ends the function call", tone: "amber" },
      ],
    },
    points: [
      {
        tag: "Strings",
        title: "Wrap Text in Quotes",
        desc: "Use single `'...'` or double `\"...\"` quotes consistently around text.",
      },
      {
        tag: "Multiple Values",
        title: "Separate with Commas",
        desc: "`print(\"Age:\", 20)` automatically adds a space between items.",
      },
      {
        tag: "Try Editing",
        title: "Make It Yours",
        desc: "Change the greeting to your own name and press Run (or `Ctrl/Cmd + Enter`).",
      },
    ],
    codeBlock: {
      title: "1.6 · hello_world.py",
      code: `print("Hello, World!")
print("Welcome to Python Programming")
print("Year:", 2026, "| Status: Ready")`,
    },
    notes: {
      duration: "4 min",
      goal: "Have every student run and customize their first Python program.",
      say: "Let's run the classic Hello World and add a line with our own name.",
      ask: "What happens if you forget the closing quote or parenthesis?",
      watchOut: "Watch for capitalized `Print()` — Python is case-sensitive!",
    },
  },
  {
    id: "ch01-7-syntax-comments",
    moduleId: "ch01",
    layout: "split-code",
    badge: "Chapter 01 · 1.7",
    title: "1.7 Python Syntax and Comments",
    lead: "Python relies on clean indentation to define code blocks, is case-sensitive, and uses `#` for comments.",
    points: [
      {
        tag: "Indentation",
        title: "4 Spaces Matter",
        desc: "Indentation (4 spaces) defines blocks inside `if`, loops, and functions — not `{ }`.",
      },
      {
        tag: "Case-Sensitive",
        title: "`name` ≠ `Name`",
        desc: "Keywords like `print`, `if`, and `for` must be lowercase.",
      },
      {
        tag: "Comments (#)",
        title: "Document Your Why",
        desc: "Anything after `#` on a line is ignored by Python. Use comments to explain intent.",
      },
    ],
    codeBlock: {
      title: "1.7 · syntax_and_comments.py",
      code: `# Single-line comment: greet the student
student_name = "Mina"  # Inline comment

# Indented block (4 spaces)
if True:
    print("Hello,", student_name)
    print("Indentation keeps Python clean!")`,
    },
    notes: {
      duration: "4 min",
      goal: "Teach indentation rules, case-sensitivity, and clean commenting habits.",
      say: "Comments explain *why* code exists; indentation tells Python *which* lines belong together.",
      ask: "Why doesn't `# Single-line comment` appear in the output?",
      watchOut: "Warn against mixing tabs and spaces; VS Code inserts 4 spaces automatically.",
    },
  },

  /* ==================== CHAPTER 02: VARIABLES AND DATA TYPES ==================== */
  {
    id: "ch02-intro",
    moduleId: "ch02",
    layout: "module-intro",
    badge: "Chapter 02 · Overview",
    title: "2. Variables and Data Types",
    lead: "Store information in variables, work with numbers, strings, and booleans, inspect and convert types, and interact with users via `input()`.",
    moduleIntro: {
      goal: "Create well-named variables, distinguish `int`, `float`, `str`, and `bool`, convert safely between types, and build interactive input/output programs.",
      whyItMatters: "Every program stores and transforms data — mastering types prevents the most common beginner bugs.",
      definitions: [
        {
          term: "Variable",
          badge: "Storage",
          meaning: "A named label pointing to a value stored in memory.",
          exampleHint: 'score = 95',
          tone: "blue",
        },
        {
          term: "Data Type",
          badge: "Category",
          meaning: "The kind of value (`int`, `float`, `str`, `bool`), which controls what operations work on it.",
          exampleHint: "type(3.14)  # float",
          tone: "purple",
        },
        {
          term: "Type Conversion",
          badge: "Casting",
          meaning: "Converting a value from one type to another using `int()`, `float()`, `str()`, or `bool()`.",
          exampleHint: 'int("42") → 42',
          tone: "amber",
        },
        {
          term: "input()",
          badge: "I/O",
          meaning: "Reads text typed by the user — always returns a `str`.",
          exampleHint: 'name = input("Name: ")',
          tone: "emerald",
        },
      ],
      lessons: [
        { part: "2.1", title: "Variables and Naming Rules" },
        { part: "2.2", title: "Numeric Data Types (int, float)" },
        { part: "2.3", title: "String Data Type" },
        { part: "2.4", title: "Boolean Data Type" },
        { part: "2.5", title: "Type Checking" },
        { part: "2.6", title: "Type Conversion" },
        { part: "2.7", title: "User Input and Output" },
      ],
    },
    notes: {
      duration: "2 min",
      goal: "Preview Chapter 2's 7 lessons.",
      say: "Think of variables as labeled containers, and types as what kind of item fits inside.",
      ask: "What kinds of data does a student registration form need to store?",
      watchOut: "Highlight early that `input()` always produces a string.",
    },
  },
  {
    id: "ch02-1-variables-naming",
    moduleId: "ch02",
    layout: "step-tracer",
    badge: "Chapter 02 · 2.1",
    title: "2.1 Variables and Naming Rules",
    lead: "Use `=` to assign a value to a variable name. Follow `snake_case` naming rules so your code is valid and readable.",
    rules: [
      {
        label: "Valid Characters",
        text: "Start with a letter or `_`. May contain letters, digits, and `_` (e.g., `user_age`, `total_2`).",
      },
      {
        label: "Not Allowed",
        text: "No spaces (`my name`), cannot start with a digit (`2nd_place`), and no reserved keywords (`if`, `for`).",
      },
      {
        label: "Reassignment",
        text: "Assigning a new value to the same variable replaces what it points to.",
      },
    ],
    tracer: {
      title: "2.1 · variables_trace.py",
      code: `student_name = "Sokha"
score = 80
bonus = 5
score = score + bonus
print(student_name, "scored", score)`,
    },
    notes: {
      duration: "4 min",
      goal: "Show how variables update in memory step by step and teach naming rules.",
      say: "Step through line 4 carefully: Python computes `score + bonus` first, then stores `85` back into `score`.",
      ask: "Is `1st_score` a valid variable name? Why or why not?",
      watchOut: "Students often confuse `=` (assignment) with mathematical equality.",
    },
  },
  {
    id: "ch02-2-numeric-types",
    moduleId: "ch02",
    layout: "split-code",
    badge: "Chapter 02 · 2.2",
    title: "2.2 Numeric Data Types (int, float)",
    lead: "Python uses `int` for whole numbers and `float` for decimal numbers. Both support standard math operations.",
    points: [
      {
        tag: "int",
        title: "Whole Numbers",
        desc: "Positive, negative, or zero without a decimal point: `0`, `42`, `-15`, `1_000_000`.",
      },
      {
        tag: "float",
        title: "Decimal Numbers",
        desc: "Any number with a decimal point: `3.14`, `-0.5`, `10.0`. Division `/` always returns a `float`.",
      },
      {
        tag: "Mixing Types",
        title: "int + float → float",
        desc: "Combining an `int` and a `float` automatically produces a `float`.",
      },
    ],
    codeBlock: {
      title: "2.2 · numeric_types.py",
      code: `quantity = 3          # int
unit_price = 4.50     # float
total = quantity * unit_price

print("Quantity:", quantity, type(quantity))
print("Unit price:", unit_price, type(unit_price))
print("Total:", total, type(total))`,
    },
    notes: {
      duration: "4 min",
      goal: "Distinguish `int` vs `float` and show mixed arithmetic.",
      say: "Underscores like `1_000_000` are allowed in Python to make large integers easier to read.",
      ask: "What type is `10 / 2` in Python? (`float` — `5.0`!)",
      watchOut: "Remind students not to put commas in numbers (`1,000` creates a tuple, not one thousand).",
    },
  },
  {
    id: "ch02-3-string-type",
    moduleId: "ch02",
    layout: "split-code",
    badge: "Chapter 02 · 2.3",
    title: "2.3 String Data Type",
    lead: "A `str` (string) stores text inside single, double, or triple quotes. Strings can be joined with `+` and repeated with `*`.",
    points: [
      {
        tag: "Quotes",
        title: "Single, Double, or Triple",
        desc: "Use `'hello'`, `\"hello\"`, or `\"\"\"multi-line\"\"\"`. Double quotes make apostrophes like `\"It's fun\"` easy.",
      },
      {
        tag: "Concatenation",
        title: "Joining with `+`",
        desc: '`first + " " + last` combines strings into a new string.',
      },
      {
        tag: "Length",
        title: "`len(text)`",
        desc: "Returns the total number of characters, including spaces.",
      },
    ],
    codeBlock: {
      title: "2.3 · strings_intro.py",
      code: `first_name = "Dara"
last_name = "Chan"
full_name = first_name + " " + last_name

print("Full name:", full_name)
print("Length:", len(full_name))
print("-" * 20)`,
    },
    notes: {
      duration: "4 min",
      goal: "Introduce string literals, concatenation, repetition, and `len()`.",
      say: "Notice how `\"-\" * 20` repeats the dash 20 times — handy for formatting terminal output.",
      ask: "Why is `\"25\"` different from `25`?",
      watchOut: "Adding a string and an int directly (`\"Age: \" + 20`) raises a `TypeError`.",
    },
  },
  {
    id: "ch02-4-boolean-type",
    moduleId: "ch02",
    layout: "type-cards",
    badge: "Chapter 02 · 2.4",
    title: "2.4 Boolean Data Type",
    lead: "A `bool` has only two possible values: `True` or `False` (always capitalized). Booleans drive every decision in Python.",
    cards: [
      {
        pill: "True",
        accent: "emerald",
        example: "is_logged_in = True",
        desc: "Represents yes, on, valid, or a passing condition.",
        tip: "Must start with a capital `T`.",
      },
      {
        pill: "False",
        accent: "red",
        example: "is_expired = False",
        desc: "Represents no, off, invalid, or a failing condition.",
        tip: "Must start with a capital `F`.",
      },
      {
        pill: "Comparisons",
        accent: "blue",
        example: "18 >= 18  # True",
        desc: "Comparison expressions automatically evaluate to a `bool`.",
        tip: "You will use these inside `if` and `while`.",
      },
      {
        pill: "bool()",
        accent: "amber",
        example: 'bool("") == False',
        desc: 'Empty values (`0`, `""`, `[]`, `None`) are falsy; non-empty values are truthy.',
        tip: "Great for checking if user input is empty.",
      },
    ],
    codeBlock: {
      title: "2.4 · booleans.py",
      code: `is_student = True
has_discount = False
passed = 85 >= 50

print("is_student:", is_student, type(is_student))
print("has_discount:", has_discount)
print("passed:", passed)`,
    },
    notes: {
      duration: "3 min",
      goal: "Introduce `True`, `False`, and boolean expressions.",
      say: "Booleans are the switches of programming — every `if` statement checks a boolean.",
      ask: "What happens if you write `true` in lowercase?",
      watchOut: "Lowercase `true`/`false` causes a `NameError` in Python.",
    },
  },
  {
    id: "ch02-5-type-checking",
    moduleId: "ch02",
    layout: "split-code",
    badge: "Chapter 02 · 2.5",
    title: "2.5 Type Checking",
    lead: "Use `type(value)` to inspect the exact type of any variable, and `isinstance(value, cls)` to verify a type in code.",
    points: [
      {
        tag: "type()",
        title: "Inspect Any Value",
        desc: "`type(x)` returns the class of `x`, such as `<class 'int'>` or `<class 'str'>`.",
      },
      {
        tag: "isinstance()",
        title: "Safe Type Verification",
        desc: "`isinstance(42, int)` returns `True` — ideal for validating inputs before doing math.",
      },
      {
        tag: "Dynamic Typing",
        title: "Types Belong to Values",
        desc: "In Python, a variable can be reassigned to a different type at any time.",
      },
    ],
    codeBlock: {
      title: "2.5 · type_checking.py",
      code: `values = [42, 3.14, "Python", True]

for v in values:
    print(v, "→", type(v))

print("Is 42 an int?", isinstance(42, int))
print("Is '42' an int?", isinstance("42", int))`,
    },
    notes: {
      duration: "3 min",
      goal: "Show `type()` and `isinstance()` for debugging type mismatches.",
      say: "Whenever a calculation behaves unexpectedly, `print(type(x))` is your fastest debugging tool.",
      ask: "Why did `isinstance('42', int)` print `False`?",
      watchOut: "Explain that quotes turn digits into text (`str`).",
    },
  },
  {
    id: "ch02-6-type-conversion",
    moduleId: "ch02",
    layout: "compare",
    badge: "Chapter 02 · 2.6",
    title: "2.6 Type Conversion",
    lead: "Convert explicitly between types with `int()`, `float()`, `str()`, and `bool()` when reading input or formatting output.",
    columns: [
      {
        title: "String → Number",
        tone: "blue",
        rule: "int() / float()",
        example: `age = int("20")
price = float("9.99")
print(age + 5, price * 2)`,
        desc: "Required before doing math on text or `input()` values.",
      },
      {
        title: "Number → String",
        tone: "emerald",
        rule: "str()",
        example: `score = 98
msg = "Score: " + str(score)
print(msg)`,
        desc: "Converts numbers to text so they can be concatenated with `+`.",
      },
      {
        title: "Float → Int",
        tone: "amber",
        rule: "Truncates!",
        example: `print(int(3.9))   # 3
print(round(3.9)) # 4`,
        desc: "`int()` drops the decimal part without rounding; use `round()` to round.",
      },
    ],
    codeBlock: {
      title: "2.6 · type_conversion.py",
      code: `raw_price = "12.50"
qty_text = "4"

price = float(raw_price)
qty = int(qty_text)
total = price * qty

print("Total: $" + str(total))`,
    },
    notes: {
      duration: "4 min",
      goal: "Master explicit casting and avoid `TypeError` / `ValueError`.",
      say: "Calling `int('abc')` raises a `ValueError` because `'abc'` is not a valid integer.",
      ask: "What does `int(7.99)` return?",
      watchOut: "Highlight `int(7.99)` → `7` (truncation, not rounding).",
    },
  },
  {
    id: "ch02-7-input-output",
    moduleId: "ch02",
    layout: "split-code",
    badge: "Chapter 02 · 2.7",
    title: "2.7 User Input and Output",
    lead: "Combine `input()` to collect user data, type conversion to parse numbers, and f-strings (`f\"...\"`) for crisp formatted output.",
    points: [
      {
        tag: "input()",
        title: "Always Returns `str`",
        desc: "Wrap with `int(input(...))` or `float(input(...))` whenever you need a number.",
      },
      {
        tag: "f-strings",
        title: "Clean Output Formatting",
        desc: 'Put `f` before quotes and place expressions inside `{ }`, e.g. `f"Total: ${total:.2f}"`.',
      },
      {
        tag: "Live Inputs",
        title: "Edit Preset Values",
        desc: "Change the comma-separated inputs below the editor and click Run to test!",
      },
    ],
    codeBlock: {
      title: "2.7 · user_io.py",
      presetInputs: ["Dara", "20"],
      code: `name = input("Enter your name: ")
age = int(input("Enter your age: "))

next_year = age + 1
print(f"Hello {name}! Next year you will be {next_year}.")`,
    },
    notes: {
      duration: "5 min",
      goal: "Connect `input()`, `int()`, and f-strings into a complete interactive script.",
      say: "Try changing the preset inputs to your own name and age, then click Run.",
      ask: "What would happen on line 4 if we removed `int(...)` from line 2?",
      watchOut: "Without `int()`, `age + 1` throws a `TypeError`.",
    },
  },

  /* ==================== CHAPTER 03: OPERATORS AND EXPRESSIONS ==================== */
  {
    id: "ch03-intro",
    moduleId: "ch03",
    layout: "module-intro",
    badge: "Chapter 03 · Overview",
    title: "3. Operators and Expressions",
    lead: "Combine values and variables into expressions using arithmetic, assignment, comparison, and logical operators.",
    moduleIntro: {
      goal: "Compute values accurately with arithmetic and assignment operators, and build boolean conditions with comparison and logical operators.",
      whyItMatters: "Operators are the verbs of Python — they power calculations, pricing, validation, and every decision your program makes.",
      definitions: [
        {
          term: "Expression",
          badge: "Value",
          meaning: "Any combination of values, variables, and operators that evaluates to a single result.",
          exampleHint: "(price * qty) - discount",
          tone: "blue",
        },
        {
          term: "Arithmetic",
          badge: "+ - * / // % **",
          meaning: "Math operators, including integer floor division (`//`), remainder (`%`), and power (`**`).",
          exampleHint: "17 // 5 == 3, 17 % 5 == 2",
          tone: "amber",
        },
        {
          term: "Comparison",
          badge: "== != > < >= <=",
          meaning: "Compares two values and always returns `True` or `False`.",
          exampleHint: "score >= 50",
          tone: "purple",
        },
        {
          term: "Logical",
          badge: "and · or · not",
          meaning: "Combines or negates boolean expressions into compound rules.",
          exampleHint: "age >= 18 and has_id",
          tone: "emerald",
        },
      ],
      lessons: [
        { part: "3.1", title: "Arithmetic Operators" },
        { part: "3.2", title: "Assignment Operators" },
        { part: "3.3", title: "Comparison Operators" },
        { part: "3.4", title: "Logical Operators" },
        { part: "3.5", title: "Practical Exercises" },
      ],
    },
    notes: {
      duration: "2 min",
      goal: "Introduce the 4 operator families in Chapter 3.",
      say: "Expressions combine values with operators — just like formulas in a spreadsheet.",
      ask: "What is the difference between `=` and `==`?",
      watchOut: "Keep `=` vs `==` crystal clear throughout this chapter.",
    },
  },
  {
    id: "ch03-1-arithmetic",
    moduleId: "ch03",
    layout: "type-cards",
    badge: "Chapter 03 · 3.1",
    title: "3.1 Arithmetic Operators",
    lead: "Python supports 7 arithmetic operators. Remember operator precedence (PEMDAS): parentheses `()` first, then `**`, then `* / // %`, then `+ -`.",
    cards: [
      {
        pill: "+  -  *",
        accent: "blue",
        example: "10 + 3 = 13\n10 * 3 = 30",
        desc: "Standard addition, subtraction, and multiplication.",
        tip: "Use parentheses `()` to make complex formulas unmistakable.",
      },
      {
        pill: "/  vs  //",
        accent: "emerald",
        example: "7 / 2  = 3.5\n7 // 2 = 3",
        desc: "`/` is true division (always float); `//` is floor division (whole quotient).",
        tip: "Use `//` when splitting items into whole groups.",
      },
      {
        pill: "%  Modulo",
        accent: "amber",
        example: "7 % 2 = 1\n8 % 2 = 0",
        desc: "Returns the remainder after division.",
        tip: "`n % 2 == 0` is the classic test for even numbers.",
      },
      {
        pill: "**  Power",
        accent: "purple",
        example: "2 ** 3 = 8\n9 ** 0.5 = 3.0",
        desc: "Raises a number to a power (exponentiation).",
        tip: "In Python, `^` is NOT power — always use `**`.",
      },
    ],
    codeBlock: {
      title: "3.1 · arithmetic.py",
      code: `total_minutes = 135
hours = total_minutes // 60
remaining = total_minutes % 60

print(f"{total_minutes} mins = {hours}h {remaining}m")
print("2 to the power of 8 =", 2 ** 8)`,
    },
    notes: {
      duration: "4 min",
      goal: "Clarify `/`, `//`, `%`, and `**` with a practical time-conversion example.",
      say: "Converting 135 minutes into hours and minutes is the cleanest way to remember `//` and `%`.",
      ask: "What are `20 // 6` and `20 % 6`?",
      watchOut: "Students from math classes often try `2 ^ 3` instead of `2 ** 3`.",
    },
  },
  {
    id: "ch03-2-assignment",
    moduleId: "ch03",
    layout: "split-code",
    badge: "Chapter 03 · 3.2",
    title: "3.2 Assignment Operators",
    lead: "Augmented assignment operators (`+=`, `-=`, `*=`, `/=`) update a variable in place with less typing.",
    points: [
      {
        tag: "=",
        title: "Basic Assignment",
        desc: "`balance = 100` stores `100` in `balance`.",
      },
      {
        tag: "+=  -=",
        title: "Add or Subtract In Place",
        desc: "`balance += 50` is shorthand for `balance = balance + 50`.",
      },
      {
        tag: "*=  /=  //=",
        title: "Scale or Divide In Place",
        desc: "`price *= 0.9` applies a 10% discount directly to `price`.",
      },
    ],
    codeBlock: {
      title: "3.2 · assignment_ops.py",
      code: `wallet = 100
wallet += 40    # deposit 40 -> 140
wallet -= 25    # spend 25   -> 115
wallet *= 2     # double     -> 230

print("Final wallet balance:", wallet)`,
    },
    notes: {
      duration: "3 min",
      goal: "Teach compound assignment operators and how they simplify counters and totals.",
      say: "You will see `count += 1` and `total += price` everywhere inside loops.",
      ask: "What is `x` after `x = 10; x //= 3`?",
      watchOut: "Make sure there is no space between `+` and `=` (`+=`, not `+ =`).",
    },
  },
  {
    id: "ch03-3-comparison",
    moduleId: "ch03",
    layout: "type-cards",
    badge: "Chapter 03 · 3.3",
    title: "3.3 Comparison Operators",
    lead: "Comparison operators compare two values and return either `True` or `False`.",
    cards: [
      {
        pill: "==  !=",
        accent: "blue",
        example: "5 == 5  # True\n5 != 3  # True",
        desc: "Checks equality (`==`) or inequality (`!=`).",
        tip: "Double `==` compares; single `=` assigns.",
      },
      {
        pill: ">  <",
        accent: "emerald",
        example: "10 > 7  # True\n10 < 7  # False",
        desc: "Strictly greater than or strictly less than.",
        tip: "Also compares strings alphabetically.",
      },
      {
        pill: ">=  <=",
        accent: "amber",
        example: "50 >= 50  # True\n49 >= 50  # False",
        desc: "Greater-than-or-equal and less-than-or-equal.",
        tip: "Essential for inclusive boundaries like passing grades.",
      },
      {
        pill: "Chained",
        accent: "purple",
        example: "0 <= score <= 100",
        desc: "Python lets you chain comparisons naturally like math notation!",
        tip: "Cleaner than `score >= 0 and score <= 100`.",
      },
    ],
    codeBlock: {
      title: "3.3 · comparisons.py",
      code: `score = 78
print("Passed (>= 50):", score >= 50)
print("Perfect (== 100):", score == 100)
print("Valid range (0..100):", 0 <= score <= 100)`,
    },
    notes: {
      duration: "3 min",
      goal: "Practice all 6 comparison operators plus chained comparisons.",
      say: "Notice Python's clean chained comparison `0 <= score <= 100`.",
      ask: "Is `\"5\" == 5` True or False? (False — different types!)",
      watchOut: "Watch out for writing `=>` instead of `>=`.",
    },
  },
  {
    id: "ch03-4-logical",
    moduleId: "ch03",
    layout: "compare",
    badge: "Chapter 03 · 3.4",
    title: "3.4 Logical Operators",
    lead: "Combine multiple boolean conditions using `and`, `or`, and `not`.",
    columns: [
      {
        title: "and (Both True)",
        tone: "blue",
        rule: "ALL must be True",
        example: `age = 20
has_id = True
print(age >= 18 and has_id)  # True`,
        desc: "Returns `True` only when every condition is `True`.",
      },
      {
        title: "or (At Least One)",
        tone: "emerald",
        rule: "ANY is True",
        example: `is_vip = False
has_coupon = True
print(is_vip or has_coupon)  # True`,
        desc: "Returns `True` if at least one condition is `True`.",
      },
      {
        title: "not (Flip)",
        tone: "amber",
        rule: "Inverts Bool",
        example: `is_closed = False
print(not is_closed)  # True`,
        desc: "Flips `True` to `False`, and `False` to `True`.",
      },
    ],
    codeBlock: {
      title: "3.4 · logical_ops.py",
      code: `age = 19
has_ticket = True
is_banned = False

can_enter = (age >= 18) and has_ticket and (not is_banned)
print("Can enter event:", can_enter)`,
    },
    notes: {
      duration: "4 min",
      goal: "Build intuition for `and`, `or`, and `not`.",
      say: "Flip `has_ticket` or `is_banned` in the live editor to see `can_enter` change immediately.",
      ask: "What does `True or False and False` evaluate to? (`and` runs before `or` — use parentheses!)",
      watchOut: "Encourage parentheses around compound conditions for clarity.",
    },
  },
  {
    id: "ch03-5-practical-exercises",
    moduleId: "ch03",
    layout: "exercise",
    badge: "Chapter 03 · 3.5 · Exercise",
    title: "3.5 Practical Exercises: Receipt & Discount Calculator",
    lead: "Apply arithmetic, assignment, comparison, and logical operators to calculate a store receipt.",
    task: "Compute `subtotal` (`price * qty`), apply a `10%` discount using `*= 0.9`, check if `is_free_shipping` is `True` (`subtotal >= 50` and `is_member`), and print the exact two lines shown.",
    expectedOutput: "Final total: $54.00\nFree shipping: True",
    starterCode: `price = 15
qty = 4
is_member = True

# 1. Calculate subtotal (price * qty)
subtotal = 0

# 2. Check free shipping (subtotal >= 50 and is_member)
is_free_shipping = False

# 3. Apply 10% discount to total using *=
total = subtotal

print(f"Final total: \${total:.2f}")
print("Free shipping:", is_free_shipping)`,
    hint: "Set `subtotal = price * qty`, then `is_free_shipping = subtotal >= 50 and is_member`, then `total = subtotal` and `total *= 0.9`.",
    solutionCode: `price = 15
qty = 4
is_member = True

subtotal = price * qty
is_free_shipping = subtotal >= 50 and is_member
total = subtotal
total *= 0.9

print(f"Final total: \${total:.2f}")
print("Free shipping:", is_free_shipping)`,
    notes: {
      duration: "5 min",
      goal: "Combine all Chapter 3 operators in one practical calculation.",
      say: "Give students 3 minutes to complete the 3 TODO lines and check their output.",
      ask: "What happens if `qty` is changed to `2`?",
      watchOut: "Note the `:.2f` formatting for 2 decimal places.",
    },
  },
];
