import type { SlideData } from "@/data/slides";

export const CHAPTER_01_TO_03_SLIDES: SlideData[] = [
  /* ==================== CHAPTER 01: INTRODUCTION TO PYTHON ==================== */
  {
    id: "ch01-intro",
    moduleId: "ch01",
    layout: "module-intro",
    badge: "Chapter 01 · Overview",
    title: "1. Introduction to Python",
    lead: "Set up Python and VS Code, run a Python file, and use print(), comments, and indentation in your first program.",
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
          meaning: "The program that checks and runs Python code, whether you enter it interactively or save it in a `.py` file.",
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
    practice: {
      prompt: "Change the name to your own, then run the example. Which part of the output changes?",
      answer: "Only the name in the second line changes. The first line still prints the same greeting.",
    },
    lead: "Python is a programming language you can use to automate tasks, analyze data, and build applications. Run the greeting below to see how a short Python program displays text.",
    analogy: {
      title: "Plain-English Instructions",
      text: "A Python program gives the computer precise instructions, much like a recipe gives a cook steps to follow.",
    },
    bullets: [
      {
        title: "Readable & Concise",
        desc: "Indentation shows which statements belong together in a block.",
      },
      {
        title: "Cross-Platform",
        desc: "Python is available on Windows, macOS, and Linux. Simple scripts can run on each system.",
      },
      {
        title: "Batteries Included",
        desc: "The standard library includes tools for common tasks such as working with dates and files.",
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
      code: `name = "Dara"

print("Hello, Python!")
print("Welcome,", name)`,
    },
    notes: {
      duration: "3 min",
      goal: "Explain the core traits of Python: readable, interpreted, versatile.",
      say: "Run this preview right away so students see how approachable real Python code looks.",
      ask: "Even without knowing Python yet, can you guess what the two `print` lines will output?",
      watchOut: "Explain that the quotes mark text and `name` refers to the text saved on the first line.",
    },
  },
  {
    id: "ch01-2-history-applications",
    moduleId: "ch01",
    layout: "type-cards",
    badge: "Chapter 01 · 1.2",
    title: "1.2 History and Applications of Python",
    practice: {
      prompt: "You rename the same kind of files each week. Which application fits this task?",
      answer: "Automation. A script can apply the same naming rule to each file.",
    },
    lead: "Guido van Rossum first released Python in 1991 and named it after Monty Python. This course uses Python 3. Here are three kinds of projects you can build with it.",
    cards: [
      {
        pill: "Web Development",
        accent: "blue",
        example: "Django · FastAPI · Flask",
        desc: "Build the part of a web app that handles requests and works with data.",
        tip: "Example: look up class schedules when a student opens a course page.",
      },
      {
        pill: "Data & AI",
        accent: "purple",
        example: "pandas · NumPy · PyTorch",
        desc: "Clean tables, calculate summaries, and train machine learning models.",
        tip: "Example: read a CSV and calculate average scores by class.",
      },
      {
        pill: "Automation",
        accent: "emerald",
        example: "Scripts · Files · Bots",
        desc: "Automate spreadsheets, rename 1,000 files, scrape web data, or send reports.",
        tip: "Example: rename a folder of reports using the same date format.",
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
    practice: {
      prompt: "Run the verification command for your operating system. What confirms that Python 3 is available?",
      answer: "The version output starts with `Python 3.`.",
    },
    lead: "Pick your operating system below, follow the 3 quick steps, and verify Python 3 in your terminal.",
    notes: {
      duration: "4 min",
      goal: "Ensure every student has Python 3 installed and verified.",
      say: "Open a fresh Command Prompt on Windows or Terminal on macOS. Run the version check shown for your system.",
      ask: "What version number appeared when you ran the verification command?",
      watchOut: "On Windows, distinguish the current Python install manager from the older executable installer and its PATH option.",
    },
  },
  {
    id: "ch01-4-setup-vscode",
    moduleId: "ch01",
    layout: "ide-tour",
    badge: "Chapter 01 · 1.4",
    title: "1.4 Setting Up Visual Studio Code",
    practice: {
      prompt: "Run a saved Python file in VS Code. Where do you look for the output?",
      answer: "The terminal shows the output when you run the file with the Python extension.",
    },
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
    practice: {
      prompt: "Predict the output order if you swap the first and third `print()` calls, then run it.",
      answer: "The messages appear in this order: Step 3, Step 2, Step 1.",
    },
    lead: "Use the interactive prompt to test short snippets, or save a `.py` file to run again. In a simple script, statements run in the order you write them.",
    analogy: {
      title: "Live Translator",
      text: "Use the interactive prompt to try an instruction. Save a script when you want to repeat a set of instructions.",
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
        desc: "In this example, the three calls run in order. A syntax error can prevent an entire file from starting. An unhandled runtime error stops it when the error occurs.",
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
        desc: "Checks the file's syntax and runs its statements.",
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
    practice: {
      prompt: "Add `print(\"Score:\", 12)` on a new line. Predict the spacing before you run it.",
      answer: "Python prints `Score: 12`. By default, `print()` places one space between its arguments.",
    },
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
print("Score:", 12)`,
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
    practice: {
      prompt: "Change `if True:` to `if False:`. Which lines still print?",
      answer: "Neither line prints. Both `print()` calls are indented inside the same block.",
    },
    lead: "Python relies on clean indentation to define code blocks, is case-sensitive, and uses `#` for comments.",
    points: [
      {
        tag: "Indentation",
        title: "4 Spaces Matter",
        desc: "Indentation defines which lines belong to an `if` block, loop, or function. Use four spaces per level.",
      },
      {
        tag: "Case-Sensitive",
        title: "`name` ≠ `Name`",
        desc: "Python treats `name` and `Name` as different names. Write the built-in function as `print()` and keywords as `if` and `for`.",
      },
      {
        tag: "Comments (#)",
        title: "Document Your Why",
        desc: "A `#` outside a string starts a comment that lasts to the end of the line. Use comments to explain why a step is needed.",
      },
    ],
    codeBlock: {
      title: "1.7 · syntax_and_comments.py",
      code: `# Greet a student.
name = "Mina"

if True:
    print("Hello,", name)
    print("Welcome to Python!")`,
    },
    notes: {
      duration: "4 min",
      goal: "Teach indentation rules, case-sensitivity, and clean commenting habits.",
      say: "Comments explain *why* code exists; indentation tells Python *which* lines belong together.",
      ask: "Why does the comment beginning with # stay out of the output?",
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
    practice: {
      prompt: "Trace the example. What is `score` immediately before and after `score = score + bonus`?",
      answer: "It changes from `80` to `85`. Python evaluates the right side before assigning the result.",
    },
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
    practice: {
      prompt: "Predict the value and type of `10 / 2`. Check your prediction using `print(type(10 / 2))`.",
      answer: "The value is `5.0`, a `float`. The `/` operator returns a float when dividing integers.",
    },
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
      code: `a = 3      # int
b = 2.5    # float
total = a + b

print(total)        # 5.5
print(type(total))  # float`,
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
    practice: {
      prompt: "Predict the result of `\"Py\" + \"thon\"`. Where would you put a space if you wanted one?",
      answer: "It produces `Python`. To get `Py thon`, include a space inside one of the strings.",
    },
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
      code: `a = "Py"
b = "thon"
word = a + b

print(word)       # Python
print(len(word))  # 6`,
    },
    notes: {
      duration: "4 min",
      goal: "Introduce string literals, concatenation, repetition, and `len()`.",
      say: "Predict what a + b prints when a is \"Py\" and b is \"thon\".",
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
    practice: {
      prompt: "Predict the result of `bool(0)` and `bool(\"0\")`.",
      answer: "`bool(0)` is `False`. The string `\"0\"` is non-empty, so `bool(\"0\")` is `True`.",
    },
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
passed = 80 >= 50

print(is_student)  # True
print(has_discount)  # False
print(passed)  # True`,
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
    practice: {
      prompt: "Compare `type(42)` with `type(\"42\")`. Why are the results different?",
      answer: "`42` is an `int`. The quotes make `\"42\"` a `str`.",
    },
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
      code: `a = 42
b = "42"

print(type(a))  # int
print(type(b))  # str
print(isinstance(b, int))  # False`,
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
    practice: {
      prompt: "Predict `int(-3.9)` and `int(\"3.9\")`. Which one raises an error?",
      answer: "`int(-3.9)` returns `-3` by truncating toward zero. `int(\"3.9\")` raises `ValueError` because the text is not an integer literal.",
    },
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
      code: `a = "2"
b = "3"

print(a + b)            # 23
print(int(a) + int(b))  # 5`,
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
    practice: {
      prompt: "Run the example with `Dara, 21` as the preset inputs. What age appears in the greeting?",
      answer: "The greeting says Dara will be `22`. The program converts the input text to an integer before adding one.",
    },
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
    practice: {
      prompt: "Use `//` and `%` to split 17 items into groups of 5. How many full groups and leftover items are there?",
      answer: "`17 // 5` gives 3 full groups. `17 % 5` gives 2 leftover items.",
    },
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
      code: `a = 7
b = 2

print("a + b =", a + b)    # 9
print("a - b =", a - b)    # 5
print("a * b =", a * b)    # 14
print("a / b =", a / b)    # 3.5
print("a // b =", a // b)  # 3
print("a % b =", a % b)    # 1
print("a ** b =", a ** b)  # 49`,
    },
    notes: {
      duration: "4 min",
      goal: "Clarify `/`, `//`, `%`, and `**` with a practical time-conversion example.",
      say: "Use the same two numbers to compare operators. Show that 7 / 2 is 3.5, 7 // 2 is 3, and 7 % 2 is 1.",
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
    practice: {
      prompt: "If `total = 60`, what value does `total *= 0.9` assign?",
      answer: "It assigns `54.0`. Python multiplies the original total by 0.9.",
    },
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
      code: `a = 5
b = 2

a += b  # same as a = a + b
print(a)  # 7

a *= b  # same as a = a * b
print(a)  # 14`,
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
    practice: {
      prompt: "Can a subtotal of exactly 50 pass the check `subtotal >= 50`?",
      answer: "Yes. `>=` includes the boundary value 50.",
    },
    lead: "Comparison operators compare two values and return either `True` or `False`.",
    cards: [
      {
        pill: "==  !=",
        title: "Equality",
        proseLanguage: "km",
        accent: "blue",
        example: "5 == 5  # True\n5 != 3  # True",
        desc: "ប្រើ `==` សម្រាប់ equality និង `!=` សម្រាប់ inequality។",
        tip: "`==` ជា comparison ចំណែក `=` ជា assignment។",
      },
      {
        pill: ">  <",
        title: "Strict comparisons",
        proseLanguage: "km",
        accent: "emerald",
        example: "10 > 7  # True\n10 < 7  # False",
        desc: "`>` ពិនិត្យថាតម្លៃធំជាង និង `<` ពិនិត្យថាតម្លៃតូចជាង។",
        tip: "`score > 50` ផ្តល់ `False` បើ `score` ស្មើ 50។",
      },
      {
        pill: ">=  <=",
        title: "Inclusive comparisons",
        proseLanguage: "km",
        accent: "amber",
        example: "50 >= 50  # True\n49 >= 50  # False",
        desc: "`>=` និង `<=` រាប់បញ្ចូលតម្លៃនៅ boundary។",
        tip: "`score >= 50` អនុញ្ញាតឱ្យពិន្ទុ 50 ជាប់។",
      },
      {
        pill: "<= … <=",
        title: "Range checks",
        proseLanguage: "km",
        accent: "purple",
        example: "0 <= score <= 100",
        desc: "Chained comparison ពិនិត្យទាំង lower bound និង upper bound។",
        tip: "Range នេះរាប់បញ្ចូលទាំង 0 និង 100។",
      },
    ],
    codeBlock: {
      title: "3.3 · comparisons.py",
      code: `a = 5
b = 3

print("a == b:", a == b)  # False
print("a != b:", a != b)  # True
print("a > b:", a > b)    # True
print("a <= b:", a <= b)  # False
print("1 <= a <= 5:", 1 <= a <= 5)  # True`,
    },
    notes: {
      duration: "3 min",
      goal: "Practice all 6 comparison operators plus chained comparisons.",
      say: "Compare a > b with a <= b, then show that 1 <= a <= 5 includes both endpoints.",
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
    practice: {
      prompt: "A shopper spends $60 and is not a member. What does `subtotal >= 50 and is_member` return?",
      answer: "It returns `False`. Both conditions must be true for `and` to return `True` here.",
    },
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
      code: `a = True
b = False

print("a and b:", a and b)  # False
print("a or b:", a or b)    # True
print("not a:", not a)     # False`,
    },
    notes: {
      duration: "4 min",
      goal: "Build intuition for `and`, `or`, and `not`.",
      say: "Flip b from False to True and compare the results of and and or.",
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
    practice: {
      prompt: "After passing the exercise, run your receipt with `qty = 2`. What should the total and shipping flag be?",
      answer: "The subtotal is $30, the final total is $27.00, and the free-shipping flag is `False`.",
    },
    lead: "Apply arithmetic, assignment, comparison, and logical operators to calculate a store receipt.",
    task: "Calculate the subtotal as `price * qty`. Use that subtotal to check whether a member qualifies for free shipping at $50 or more. Copy the subtotal into `total`, apply a 10% discount with `*= 0.9`, and match the two output lines.",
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
