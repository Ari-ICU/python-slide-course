export interface KhmerVideoChapter {
  slideNumber: number;
  slideId: string;
  title: string;
  heading: string;
  start: number;
  timeLabel: string;
}

export interface KhmerModuleVideo {
  moduleId: string;
  moduleNum: string;
  titleKh: string;
  titleEn: string;
  videoSrc: string;
  vttSrc: string;
  posterSrc: string;
  durationSec: number;
  durationLabel: string;
  chapters: KhmerVideoChapter[];
}

export const KHMER_MODULE_VIDEOS: Record<string, KhmerModuleVideo> = {
  "ch01": {
    "moduleId": "ch01",
    "moduleNum": "01",
    "titleKh": "ជំពូកទី ០១៖ សេចក្ដីផ្ដើមអំពី Python (Slides 01–09)",
    "titleEn": "Chapter 01: Introduction to Python (9 Slides)",
    "videoSrc": "/videos/chapter-01-kh.mp4",
    "vttSrc": "/videos/chapter-01-kh.vtt",
    "posterSrc": "/videos/chapter-01-kh-poster.png",
    "durationSec": 263.1,
    "durationLabel": "4:23",
    "chapters": [
      {
        "slideNumber": 1,
        "slideId": "welcome",
        "title": "ស្លាយ ០១៖ Python Programming",
        "heading": "Complete 11-chapter interactive Python Programming course from setup and fundamentals to OOP and Python libraries.",
        "start": 0.0,
        "timeLabel": "0:00"
      },
      {
        "slideNumber": 2,
        "slideId": "ch01-intro",
        "title": "ស្លាយ ០២៖ 1. Introduction to Python",
        "heading": "Discover what Python is, why it is one of the world's most popular languages, how to set up Python and VS Code, and how to write your first ",
        "start": 28.8,
        "timeLabel": "0:28"
      },
      {
        "slideNumber": 3,
        "slideId": "ch01-1-what-is-python",
        "title": "ស្លាយ ០៣៖ 1.1 What is Python?",
        "heading": "Python is a high-level, general-purpose, interpreted programming language designed to emphasize code readability and simplicity.",
        "start": 61.55,
        "timeLabel": "1:01"
      },
      {
        "slideNumber": 4,
        "slideId": "ch01-2-history-applications",
        "title": "ស្លាយ ០៤៖ 1.2 History and Applications of Python",
        "heading": "Created by Guido van Rossum in 1991 (named after Monty Python), Python evolved into the backbone of modern software, AI, and data science.",
        "start": 90.8,
        "timeLabel": "1:30"
      },
      {
        "slideNumber": 5,
        "slideId": "ch01-3-install-python",
        "title": "ស្លាយ ០៥៖ 1.3 Installing Python",
        "heading": "Pick your operating system below, follow the 3 quick steps, and verify Python 3 in your terminal.",
        "start": 123.1,
        "timeLabel": "2:03"
      },
      {
        "slideNumber": 6,
        "slideId": "ch01-4-setup-vscode",
        "title": "ស្លាយ ០៦៖ 1.4 Setting Up Visual Studio Code",
        "heading": "Install VS Code, add Microsoft's official Python extension, and explore the 4 essential areas of the workspace.",
        "start": 150.6,
        "timeLabel": "2:30"
      },
      {
        "slideNumber": 7,
        "slideId": "ch01-5-interpreter-running",
        "title": "ស្លាយ ០៧៖ 1.5 Python Interpreter and Running Python Programs",
        "heading": "When you run a .py file, the Python interpreter reads your instructions line by line from top to bottom and executes each one.",
        "start": 179.55,
        "timeLabel": "2:59"
      },
      {
        "slideNumber": 8,
        "slideId": "ch01-6-first-program",
        "title": "ស្លាយ ០៨៖ 1.6 Writing the First Python Program",
        "heading": "Use the built-in print() function to display text, numbers, or multiple values on screen.",
        "start": 209.55,
        "timeLabel": "3:29"
      },
      {
        "slideNumber": 9,
        "slideId": "ch01-7-syntax-comments",
        "title": "ស្លាយ ០៩៖ 1.7 Python Syntax and Comments",
        "heading": "Python relies on clean indentation to define code blocks, is case-sensitive, and uses # for comments.",
        "start": 235.5,
        "timeLabel": "3:55"
      }
    ]
  },
  "ch02": {
    "moduleId": "ch02",
    "moduleNum": "02",
    "titleKh": "ជំពូកទី ០២៖ អថេរ និងប្រភេទទិន្នន័យ (Slides 10–17)",
    "titleEn": "Chapter 02: Variables & Data Types (8 Slides)",
    "videoSrc": "/videos/chapter-02-kh.mp4",
    "vttSrc": "/videos/chapter-02-kh.vtt",
    "posterSrc": "/videos/chapter-02-kh-poster.png",
    "durationSec": 221.6,
    "durationLabel": "3:41",
    "chapters": [
      {
        "slideNumber": 10,
        "slideId": "ch02-intro",
        "title": "ស្លាយ ១០៖ 2. Variables and Data Types",
        "heading": "Store information in variables, work with numbers, strings, and booleans, inspect and convert types, and interact with users via input().",
        "start": 0.0,
        "timeLabel": "0:00"
      },
      {
        "slideNumber": 11,
        "slideId": "ch02-1-variables-naming",
        "title": "ស្លាយ ១១៖ 2.1 Variables and Naming Rules",
        "heading": "Use = to assign a value to a variable name. Follow snake_case naming rules so your code is valid and readable.",
        "start": 30.3,
        "timeLabel": "0:30"
      },
      {
        "slideNumber": 12,
        "slideId": "ch02-2-numeric-types",
        "title": "ស្លាយ ១២៖ 2.2 Numeric Data Types (int, float)",
        "heading": "Python uses int for whole numbers and float for decimal numbers. Both support standard math operations.",
        "start": 59.2,
        "timeLabel": "0:59"
      },
      {
        "slideNumber": 13,
        "slideId": "ch02-3-string-type",
        "title": "ស្លាយ ១៣៖ 2.3 String Data Type",
        "heading": "A str (string) stores text inside single, double, or triple quotes. Strings can be joined with + and repeated with *.",
        "start": 85.65,
        "timeLabel": "1:25"
      },
      {
        "slideNumber": 14,
        "slideId": "ch02-4-boolean-type",
        "title": "ស្លាយ ១៤៖ 2.4 Boolean Data Type",
        "heading": "A bool has only two possible values: True or False (always capitalized). Booleans drive every decision in Python.",
        "start": 113.1,
        "timeLabel": "1:53"
      },
      {
        "slideNumber": 15,
        "slideId": "ch02-5-type-checking",
        "title": "ស្លាយ ១៥៖ 2.5 Type Checking",
        "heading": "Use type(value) to inspect the exact type of any variable, and isinstance(value, cls) to verify a type in code.",
        "start": 140.65,
        "timeLabel": "2:20"
      },
      {
        "slideNumber": 16,
        "slideId": "ch02-6-type-conversion",
        "title": "ស្លាយ ១៦៖ 2.6 Type Conversion",
        "heading": "Convert explicitly between types with int(), float(), str(), and bool() when reading input or formatting output.",
        "start": 167.95,
        "timeLabel": "2:47"
      },
      {
        "slideNumber": 17,
        "slideId": "ch02-7-input-output",
        "title": "ស្លាយ ១៧៖ 2.7 User Input and Output",
        "heading": "Combine input() to collect user data, type conversion to parse numbers, and f-strings (f\"...\") for crisp formatted output.",
        "start": 194.3,
        "timeLabel": "3:14"
      }
    ]
  },
  "ch03": {
    "moduleId": "ch03",
    "moduleNum": "03",
    "titleKh": "ជំពូកទី ០៣៖ ប្រមាណវិធី និងកន្សោម (Slides 18–23)",
    "titleEn": "Chapter 03: Operators & Expressions (6 Slides)",
    "videoSrc": "/videos/chapter-03-kh.mp4",
    "vttSrc": "/videos/chapter-03-kh.vtt",
    "posterSrc": "/videos/chapter-03-kh-poster.png",
    "durationSec": 159.4,
    "durationLabel": "2:39",
    "chapters": [
      {
        "slideNumber": 18,
        "slideId": "ch03-intro",
        "title": "ស្លាយ ១៨៖ 3. Operators and Expressions",
        "heading": "Combine values and variables into expressions using arithmetic, assignment, comparison, and logical operators.",
        "start": 0.0,
        "timeLabel": "0:00"
      },
      {
        "slideNumber": 19,
        "slideId": "ch03-1-arithmetic",
        "title": "ស្លាយ ១៩៖ 3.1 Arithmetic Operators",
        "heading": "Python supports 7 arithmetic operators. Remember operator precedence (PEMDAS): parentheses () first, then *, then / // %, then + -.",
        "start": 30.25,
        "timeLabel": "0:30"
      },
      {
        "slideNumber": 20,
        "slideId": "ch03-2-assignment",
        "title": "ស្លាយ ២០៖ 3.2 Assignment Operators",
        "heading": "Augmented assignment operators (+=, -=, *=, /=) update a variable in place with less typing.",
        "start": 59.2,
        "timeLabel": "0:59"
      },
      {
        "slideNumber": 21,
        "slideId": "ch03-3-comparison",
        "title": "ស្លាយ ២១៖ 3.3 Comparison Operators",
        "heading": "Comparison operators compare two values and return either True or False.",
        "start": 86.85,
        "timeLabel": "1:26"
      },
      {
        "slideNumber": 22,
        "slideId": "ch03-4-logical",
        "title": "ស្លាយ ២២៖ 3.4 Logical Operators",
        "heading": "Combine multiple boolean conditions using and, or, and not.",
        "start": 111.45,
        "timeLabel": "1:51"
      },
      {
        "slideNumber": 23,
        "slideId": "ch03-5-practical-exercises",
        "title": "ស្លាយ ២៣៖ 3.5 Practical Exercises: Receipt & Discount Calculator",
        "heading": "Apply arithmetic, assignment, comparison, and logical operators to calculate a store receipt.",
        "start": 135.05,
        "timeLabel": "2:15"
      }
    ]
  },
  "ch04": {
    "moduleId": "ch04",
    "moduleNum": "04",
    "titleKh": "ជំពូកទី ០៤៖ លក្ខខណ្ឌ if / elif / else (Slides 24–30)",
    "titleEn": "Chapter 04: Conditional Statements (7 Slides)",
    "videoSrc": "/videos/chapter-04-kh.mp4",
    "vttSrc": "/videos/chapter-04-kh.vtt",
    "posterSrc": "/videos/chapter-04-kh-poster.png",
    "durationSec": 187.7,
    "durationLabel": "3:07",
    "chapters": [
      {
        "slideNumber": 24,
        "slideId": "ch04-intro",
        "title": "ស្លាយ ២៤៖ 4. Conditional Statements",
        "heading": "Make your programs smart by choosing different execution paths based on boolean conditions.",
        "start": 0.0,
        "timeLabel": "0:00"
      },
      {
        "slideNumber": 25,
        "slideId": "ch04-1-boolean-expressions",
        "title": "ស្លាយ ២៥៖ 4.1 Boolean Expressions",
        "heading": "Every conditional tests a boolean expression — any expression that produces True or False (or truthy/falsy values).",
        "start": 26.9,
        "timeLabel": "0:26"
      },
      {
        "slideNumber": 26,
        "slideId": "ch04-2-if-statement",
        "title": "ស្លាយ ២៦៖ 4.2 if Statement",
        "heading": "The if statement executes an indented block of code only when its condition is True. Otherwise, Python skips the block.",
        "start": 54.3,
        "timeLabel": "0:54"
      },
      {
        "slideNumber": 27,
        "slideId": "ch04-3-if-else",
        "title": "ស្លាយ ២៧៖ 4.3 if-else Statement",
        "heading": "Use if-else when you have two mutually exclusive outcomes: exactly one branch will execute, never both.",
        "start": 81.25,
        "timeLabel": "1:21"
      },
      {
        "slideNumber": 28,
        "slideId": "ch04-4-if-elif-else",
        "title": "ស្លាយ ២៨៖ 4.4 if-elif-else Statement",
        "heading": "Chain multiple conditions with elif. Python checks top-to-bottom and runs ONLY the first branch that is True.",
        "start": 107.45,
        "timeLabel": "1:47"
      },
      {
        "slideNumber": 29,
        "slideId": "ch04-5-nested-conditionals",
        "title": "ស្លាយ ២៩៖ 4.5 Nested Conditional Statements",
        "heading": "Place one if inside another when a second check only makes sense after the first check passes.",
        "start": 135.2,
        "timeLabel": "2:15"
      },
      {
        "slideNumber": 30,
        "slideId": "ch04-6-practical-problem",
        "title": "ស្លាយ ៣០៖ 4.6 Practical Problem Solving: Cinema Ticket Pricer",
        "heading": "Build a real-world pricing rule using if-elif-else and nested or compound conditions.",
        "start": 161.3,
        "timeLabel": "2:41"
      }
    ]
  },
  "ch05": {
    "moduleId": "ch05",
    "moduleNum": "05",
    "titleKh": "ជំពូកទី ០៥៖ រង្វិលជុំ for និង while (Slides 31–39)",
    "titleEn": "Chapter 05: Loops & Iteration (9 Slides)",
    "videoSrc": "/videos/chapter-05-kh.mp4",
    "vttSrc": "/videos/chapter-05-kh.vtt",
    "posterSrc": "/videos/chapter-05-kh-poster.png",
    "durationSec": 237.3,
    "durationLabel": "3:57",
    "chapters": [
      {
        "slideNumber": 31,
        "slideId": "ch05-intro",
        "title": "ស្លាយ ៣១៖ 5. Loops and Iteration",
        "heading": "Automate repetitive tasks cleanly using for loops, while loops, range(), break, continue, and nested loops.",
        "start": 0.0,
        "timeLabel": "0:00"
      },
      {
        "slideNumber": 32,
        "slideId": "ch05-1-intro-loops",
        "title": "ស្លាយ ៣២៖ 5.1 Introduction to Loops",
        "heading": "Loops replace copy-pasted instructions with a single reusable block that runs as many times as needed.",
        "start": 27.4,
        "timeLabel": "0:27"
      },
      {
        "slideNumber": 33,
        "slideId": "ch05-2-for-loop",
        "title": "ស្លាយ ៣៣៖ 5.2 for Loop",
        "heading": "A for loop steps through each item one by one, assigning it to a loop variable and running the indented body.",
        "start": 53.2,
        "timeLabel": "0:53"
      },
      {
        "slideNumber": 34,
        "slideId": "ch05-3-while-loop",
        "title": "ស្លាយ ៣៤៖ 5.3 while Loop",
        "heading": "A while loop repeats its body as long as a condition is True. Use it when you don't know the exact count up front.",
        "start": 79.0,
        "timeLabel": "1:19"
      },
      {
        "slideNumber": 35,
        "slideId": "ch05-4-range-function",
        "title": "ស្លាយ ៣៥៖ 5.4 range() Function",
        "heading": "range() produces integer sequences on demand in three flexible forms. Remember: stop is always excluded!",
        "start": 105.55,
        "timeLabel": "1:45"
      },
      {
        "slideNumber": 36,
        "slideId": "ch05-5-break-continue",
        "title": "ស្លាយ ៣៦៖ 5.5 break and continue Statements",
        "heading": "Fine-tune loop execution: break stops the loop early, while continue skips just the current turn.",
        "start": 132.4,
        "timeLabel": "2:12"
      },
      {
        "slideNumber": 37,
        "slideId": "ch05-6-nested-loops",
        "title": "ស្លាយ ៣៧៖ 5.6 Nested Loops",
        "heading": "A loop inside another loop runs the entire inner loop once for every single iteration of the outer loop.",
        "start": 158.25,
        "timeLabel": "2:38"
      },
      {
        "slideNumber": 38,
        "slideId": "ch05-7-looping-sequences",
        "title": "ស្លាយ ៣៨៖ 5.7 Looping Through Sequences",
        "heading": "Iterate cleanly over strings, lists, and tuples — and use enumerate() when you also need the index number.",
        "start": 185.15,
        "timeLabel": "3:05"
      },
      {
        "slideNumber": 39,
        "slideId": "ch05-8-practical-exercises",
        "title": "ស្លាយ ៣៩៖ 5.8 Practical Exercises: Multiplication Table & Even Sum",
        "heading": "Use for and range() to print the 5× table (1 to 5) and sum all even numbers from 1 to 10.",
        "start": 211.6,
        "timeLabel": "3:31"
      }
    ]
  },
  "ch06": {
    "moduleId": "ch06",
    "moduleNum": "06",
    "titleKh": "ជំពូកទី ០៦៖ រចនាសម្ព័ន្ធទិន្នន័យ Python (Slides 40–49)",
    "titleEn": "Chapter 06: Python Data Structures (10 Slides)",
    "videoSrc": "/videos/chapter-06-kh.mp4",
    "vttSrc": "/videos/chapter-06-kh.vtt",
    "posterSrc": "/videos/chapter-06-kh-poster.png",
    "durationSec": 281.2,
    "durationLabel": "4:41",
    "chapters": [
      {
        "slideNumber": 40,
        "slideId": "ch06-intro",
        "title": "ស្លាយ ៤០៖ 6. Python Data Structures",
        "heading": "Organize collections of data effectively using Lists, Tuples, Sets, Dictionaries, iteration patterns, and List Comprehensions.",
        "start": 0.0,
        "timeLabel": "0:00"
      },
      {
        "slideNumber": 41,
        "slideId": "ch06-1-intro-structures",
        "title": "ស្លាយ ៤១៖ 6.1 Introduction to Data Structures",
        "heading": "Data structures organize multiple values in one variable. Pick the structure that matches whether you need order, mutability, uniqueness, or",
        "start": 31.45,
        "timeLabel": "0:31"
      },
      {
        "slideNumber": 42,
        "slideId": "ch06-2-lists-operations",
        "title": "ស្លាយ ៤២៖ 6.2 Lists and List Operations",
        "heading": "Lists are mutable sequences. Add, remove, sort, and measure items using built-in list methods.",
        "start": 62.65,
        "timeLabel": "1:02"
      },
      {
        "slideNumber": 43,
        "slideId": "ch06-3-list-indexing-slicing",
        "title": "ស្លាយ ៤៣៖ 6.3 List Indexing and Slicing",
        "heading": "Access single items with list[index] (0-based or negative from the end) and sub-lists with list[start:stop:step].",
        "start": 88.7,
        "timeLabel": "1:28"
      },
      {
        "slideNumber": 44,
        "slideId": "ch06-4-tuples",
        "title": "ស្លាយ ៤៤៖ 6.4 Tuples and Tuple Operations",
        "heading": "Tuples are ordered like lists, but immutable — once created, their items cannot be changed, added, or removed.",
        "start": 116.75,
        "timeLabel": "1:56"
      },
      {
        "slideNumber": 45,
        "slideId": "ch06-5-sets",
        "title": "ស្លាយ ៤៥៖ 6.5 Sets and Set Operations",
        "heading": "Sets automatically eliminate duplicates and support fast mathematical operations: union (|), intersection (&), and difference (-).",
        "start": 144.6,
        "timeLabel": "2:24"
      },
      {
        "slideNumber": 46,
        "slideId": "ch06-6-dictionaries",
        "title": "ស្លាយ ៤៦៖ 6.6 Dictionaries and Dictionary Operations",
        "heading": "Dictionaries store key: value pairs so you can look up, add, update, or remove data by meaningful names.",
        "start": 173.3,
        "timeLabel": "2:53"
      },
      {
        "slideNumber": 47,
        "slideId": "ch06-7-iterating-structures",
        "title": "ស្លាយ ៤៧៖ 6.7 Iterating Through Data Structures",
        "heading": "Loop directly over lists, tuples, and sets — and use .keys(), .values(), or .items() to loop cleanly over dictionaries.",
        "start": 202.4,
        "timeLabel": "3:22"
      },
      {
        "slideNumber": 48,
        "slideId": "ch06-8-list-comprehensions",
        "title": "ស្លាយ ៤៨៖ 6.8 List Comprehensions",
        "heading": "List comprehensions build a new list in one readable expression: [expression for item in iterable if condition].",
        "start": 230.6,
        "timeLabel": "3:50"
      },
      {
        "slideNumber": 49,
        "slideId": "ch06-9-practical-exercises",
        "title": "ស្លាយ ៤៩៖ 6.9 Practical Exercises: Café Order Summary",
        "heading": "Combine a dictionary, a list, and a list comprehension to total a café order.",
        "start": 258.4,
        "timeLabel": "4:18"
      }
    ]
  },
  "ch07": {
    "moduleId": "ch07",
    "moduleNum": "07",
    "titleKh": "ជំពូកទី ០៧៖ អនុគមន៍ (Functions) (Slides 50–59)",
    "titleEn": "Chapter 07: Functions (10 Slides)",
    "videoSrc": "/videos/chapter-07-kh.mp4",
    "vttSrc": "/videos/chapter-07-kh.vtt",
    "posterSrc": "/videos/chapter-07-kh-poster.png",
    "durationSec": 276.3,
    "durationLabel": "4:36",
    "chapters": [
      {
        "slideNumber": 50,
        "slideId": "ch07-intro",
        "title": "ស្លាយ ៥០៖ 7. Functions",
        "heading": "Package reusable logic into clean, named blocks with parameters, return values, default/keyword arguments, scope, lambdas, and recursion.",
        "start": 0.0,
        "timeLabel": "0:00"
      },
      {
        "slideNumber": 51,
        "slideId": "ch07-1-intro-functions",
        "title": "ស្លាយ ៥១៖ 7.1 Introduction to Functions",
        "heading": "A function is a named, reusable block of code that performs one clear job. Write it once, call it anywhere.",
        "start": 29.65,
        "timeLabel": "0:29"
      },
      {
        "slideNumber": 52,
        "slideId": "ch07-2-defining-calling",
        "title": "ស្លាយ ៥២៖ 7.2 Defining and Calling Functions",
        "heading": "Use def name(): to define a function. Nothing inside runs until you call it with name().",
        "start": 57.6,
        "timeLabel": "0:57"
      },
      {
        "slideNumber": 53,
        "slideId": "ch07-3-parameters-arguments",
        "title": "ស្លាយ ៥៣៖ 7.3 Function Parameters and Arguments",
        "heading": "Parameters are variables listed inside def (...). Arguments are the concrete values you pass in when calling the function.",
        "start": 83.65,
        "timeLabel": "1:23"
      },
      {
        "slideNumber": 54,
        "slideId": "ch07-4-return-values",
        "title": "ស្លាយ ៥៤៖ 7.4 Return Values",
        "heading": "return hands a value back to the caller and immediately exits the function. Never confuse return with print()!",
        "start": 111.6,
        "timeLabel": "1:51"
      },
      {
        "slideNumber": 55,
        "slideId": "ch07-5-default-keyword-args",
        "title": "ស្លាយ ៥៥៖ 7.5 Default and Keyword Arguments",
        "heading": "Give parameters default values so callers can omit them, and use keyword arguments (name=value) for clarity in any order.",
        "start": 138.3,
        "timeLabel": "2:18"
      },
      {
        "slideNumber": 56,
        "slideId": "ch07-6-variable-scope",
        "title": "ស្លាយ ៥៦៖ 7.6 Variable Scope",
        "heading": "Scope determines where a variable is visible. Variables created inside a function are local to that function.",
        "start": 167.5,
        "timeLabel": "2:47"
      },
      {
        "slideNumber": 57,
        "slideId": "ch07-7-lambda-functions",
        "title": "ស្លាយ ៥៧៖ 7.7 Lambda Functions",
        "heading": "A lambda is a concise, single-expression anonymous function: lambda params: expression.",
        "start": 195.45,
        "timeLabel": "3:15"
      },
      {
        "slideNumber": 58,
        "slideId": "ch07-8-recursion",
        "title": "ស្លាយ ៥៨៖ 7.8 Introduction to Recursion",
        "heading": "Recursion is when a function calls itself to break a problem into smaller versions of the same problem.",
        "start": 222.05,
        "timeLabel": "3:42"
      },
      {
        "slideNumber": 59,
        "slideId": "ch07-9-practical-exercises",
        "title": "ស្លាយ ៥៩៖ 7.9 Practical Exercises: Temperature & Discount Helper",
        "heading": "Write two clean functions with return and default parameters.",
        "start": 250.45,
        "timeLabel": "4:10"
      }
    ]
  },
  "ch08": {
    "moduleId": "ch08",
    "moduleNum": "08",
    "titleKh": "ជំពូកទី ០៨៖ ការដំណើរការអក្សរ និង Modules (Slides 60–67)",
    "titleEn": "Chapter 08: Strings & Modules (8 Slides)",
    "videoSrc": "/videos/chapter-08-kh.mp4",
    "vttSrc": "/videos/chapter-08-kh.vtt",
    "posterSrc": "/videos/chapter-08-kh-poster.png",
    "durationSec": 227.5,
    "durationLabel": "3:47",
    "chapters": [
      {
        "slideNumber": 60,
        "slideId": "ch08-intro",
        "title": "ស្លាយ ៦០៖ 8. String Manipulation and Modules",
        "heading": "Master string slicing, built-in string methods, and formatting — then organize and extend your code with built-in modules, custom modules, a",
        "start": 0.0,
        "timeLabel": "0:00"
      },
      {
        "slideNumber": 61,
        "slideId": "ch08-1-string-indexing-slicing",
        "title": "ស្លាយ ៦១៖ 8.1 String Indexing and Slicing",
        "heading": "Strings work just like lists of characters: index from 0 (or -1 from the end) and slice with [start:stop:step].",
        "start": 32.05,
        "timeLabel": "0:32"
      },
      {
        "slideNumber": 62,
        "slideId": "ch08-2-string-methods",
        "title": "ស្លាយ ៦២៖ 8.2 Common String Methods",
        "heading": "Python strings come packed with handy methods for cleaning, searching, splitting, and joining text.",
        "start": 59.45,
        "timeLabel": "0:59"
      },
      {
        "slideNumber": 63,
        "slideId": "ch08-3-string-formatting",
        "title": "ស្លាយ ៦៣៖ 8.3 String Formatting",
        "heading": "Format numbers, alignment, and variables cleanly. Modern Python prefers f-strings (f\"...\") for readability and speed.",
        "start": 85.1,
        "timeLabel": "1:25"
      },
      {
        "slideNumber": 64,
        "slideId": "ch08-4-intro-modules",
        "title": "ស្លាយ ៦៤៖ 8.4 Introduction to Modules",
        "heading": "A module is simply a .py file containing reusable code. Python gives you three clean ways to import from a module.",
        "start": 112.6,
        "timeLabel": "1:52"
      },
      {
        "slideNumber": 65,
        "slideId": "ch08-5-builtin-modules",
        "title": "ស្លាយ ៦៥៖ 8.5 Built-in Python Modules",
        "heading": "Python's Standard Library ships with hundreds of ready-to-use modules — no installation required.",
        "start": 141.05,
        "timeLabel": "2:21"
      },
      {
        "slideNumber": 66,
        "slideId": "ch08-6-custom-modules",
        "title": "ស្លាយ ៦៦៖ 8.6 Creating and Importing Custom Modules",
        "heading": "Save reusable functions in a separate .py file (e.g. pricing.py) in the same folder, then import it from main.py.",
        "start": 167.65,
        "timeLabel": "2:47"
      },
      {
        "slideNumber": 67,
        "slideId": "ch08-7-pip-packages",
        "title": "ស្លាយ ៦៧៖ 8.7 Installing Packages with pip",
        "heading": "pip installs community packages from PyPI (Python Package Index) right from your terminal.",
        "start": 200.45,
        "timeLabel": "3:20"
      }
    ]
  },
  "ch09": {
    "moduleId": "ch09",
    "moduleNum": "09",
    "titleKh": "ជំពូកទី ០៩៖ ការគ្រប់គ្រងឯកសារ និងកំហុស (Slides 68–76)",
    "titleEn": "Chapter 09: Files & Exceptions (9 Slides)",
    "videoSrc": "/videos/chapter-09-kh.mp4",
    "vttSrc": "/videos/chapter-09-kh.vtt",
    "posterSrc": "/videos/chapter-09-kh-poster.png",
    "durationSec": 256.4,
    "durationLabel": "4:16",
    "chapters": [
      {
        "slideNumber": 68,
        "slideId": "ch09-intro",
        "title": "ស្លាយ ៦៨៖ 9. File Handling and Exception Handling",
        "heading": "Persist data to text and CSV files safely, and handle runtime errors gracefully with try, except, else, finally, and raise.",
        "start": 0.0,
        "timeLabel": "0:00"
      },
      {
        "slideNumber": 69,
        "slideId": "ch09-1-opening-closing",
        "title": "ស្លាយ ៦៩៖ 9.1 Opening and Closing Files",
        "heading": "Always close files after using them to free system resources. The with statement closes the file automatically.",
        "start": 32.3,
        "timeLabel": "0:32"
      },
      {
        "slideNumber": 70,
        "slideId": "ch09-2-reading-files",
        "title": "ស្លាយ ៧០៖ 9.2 Reading Files",
        "heading": "Python offers three ways to read a file: .read() (all at once), .readline() (one line), and .readlines() (list of lines).",
        "start": 59.45,
        "timeLabel": "0:59"
      },
      {
        "slideNumber": 71,
        "slideId": "ch09-3-writing-appending",
        "title": "ស្លាយ ៧១៖ 9.3 Writing and Appending Files",
        "heading": "Use mode 'w' to create or overwrite a file, and mode 'a' to add new lines to the end without erasing existing content.",
        "start": 84.75,
        "timeLabel": "1:24"
      },
      {
        "slideNumber": 72,
        "slideId": "ch09-4-working-text-files",
        "title": "ស្លាយ ៧២៖ 9.4 Working with Text Files",
        "heading": "Combine file reading with string methods to count words, search lines, and generate clean summaries.",
        "start": 113.75,
        "timeLabel": "1:53"
      },
      {
        "slideNumber": 73,
        "slideId": "ch09-5-csv-files",
        "title": "ស្លាយ ៧៣៖ 9.5 Introduction to CSV Files",
        "heading": "CSV (Comma-Separated Values) is the universal spreadsheet exchange format. Python's built-in csv module parses rows cleanly into lists.",
        "start": 138.85,
        "timeLabel": "2:18"
      },
      {
        "slideNumber": 74,
        "slideId": "ch09-6-errors-exceptions",
        "title": "ស្លាយ ៧៤៖ 9.6 Understanding Errors and Exceptions",
        "heading": "Syntax errors stop code before it runs. Exceptions happen while running — and Python tells you the exact type and line number.",
        "start": 169.6,
        "timeLabel": "2:49"
      },
      {
        "slideNumber": 75,
        "slideId": "ch09-7-try-except-else-finally",
        "title": "ស្លាយ ៧៥៖ 9.7 try, except, else, and finally",
        "heading": "Handle risky operations cleanly with all 4 clauses: try runs risky code, except catches errors, else runs if no error occurred, and finally ",
        "start": 199.05,
        "timeLabel": "3:19"
      },
      {
        "slideNumber": 76,
        "slideId": "ch09-8-raising-exceptions",
        "title": "ស្លាយ ៧៦៖ 9.8 Raising Exceptions",
        "heading": "Use raise to trigger your own meaningful exception when invalid data violates your program's rules.",
        "start": 230.2,
        "timeLabel": "3:50"
      }
    ]
  },
  "ch10": {
    "moduleId": "ch10",
    "moduleNum": "10",
    "titleKh": "ជំពូកទី ១០៖ ការសរសេរកម្មវិធីបែប OOP (Slides 77–85)",
    "titleEn": "Chapter 10: Object-Oriented Programming (9 Slides)",
    "videoSrc": "/videos/chapter-10-kh.mp4",
    "vttSrc": "/videos/chapter-10-kh.vtt",
    "posterSrc": "/videos/chapter-10-kh-poster.png",
    "durationSec": 261.1,
    "durationLabel": "4:21",
    "chapters": [
      {
        "slideNumber": 77,
        "slideId": "ch10-intro",
        "title": "ស្លាយ ៧៧៖ 10. Object-Oriented Programming (OOP)",
        "heading": "Model real-world entities cleanly using classes, objects, attributes, methods, constructors (__init__), encapsulation, inheritance, and poly",
        "start": 0.0,
        "timeLabel": "0:00"
      },
      {
        "slideNumber": 78,
        "slideId": "ch10-1-intro-oop",
        "title": "ស្លាយ ៧៨៖ 10.1 Introduction to Object-Oriented Programming",
        "heading": "OOP organizes code around real-world objects (Students, Orders, Accounts) rather than scattered variables and unrelated functions.",
        "start": 36.6,
        "timeLabel": "0:36"
      },
      {
        "slideNumber": 79,
        "slideId": "ch10-2-classes-objects",
        "title": "ស្លាយ ៧៩៖ 10.2 Classes and Objects",
        "heading": "Define a class with class PascalCaseName: and instantiate objects by calling the class like a function.",
        "start": 67.7,
        "timeLabel": "1:07"
      },
      {
        "slideNumber": 80,
        "slideId": "ch10-3-attributes-methods",
        "title": "ស្លាយ ៨០៖ 10.3 Attributes and Methods",
        "heading": "Attributes store an object's data (self.title). Methods are functions defined inside a class that operate on self.",
        "start": 93.35,
        "timeLabel": "1:33"
      },
      {
        "slideNumber": 81,
        "slideId": "ch10-4-constructors",
        "title": "ស្លាយ ៨១៖ 10.4 Constructors (__init__)",
        "heading": "__init__ (double underscores on both sides) runs automatically every time a new object is created, setting up its initial state.",
        "start": 120.55,
        "timeLabel": "2:00"
      },
      {
        "slideNumber": 82,
        "slideId": "ch10-5-encapsulation",
        "title": "ស្លាយ ៨២៖ 10.5 Encapsulation",
        "heading": "Encapsulation protects an object's internal data by prefixing internal attributes with _ and providing validated methods to read or update t",
        "start": 155.0,
        "timeLabel": "2:35"
      },
      {
        "slideNumber": 83,
        "slideId": "ch10-6-inheritance",
        "title": "ស្លាយ ៨៣៖ 10.6 Inheritance",
        "heading": "A child class inherits attributes and methods from a parent class using class Child(Parent):, avoiding duplicate code.",
        "start": 184.3,
        "timeLabel": "3:04"
      },
      {
        "slideNumber": 84,
        "slideId": "ch10-7-polymorphism",
        "title": "ស្លាយ ៨៤៖ 10.7 Polymorphism",
        "heading": "Polymorphism ('many forms') lets different classes share the same method name so one clean loop works across all of them.",
        "start": 210.85,
        "timeLabel": "3:30"
      },
      {
        "slideNumber": 85,
        "slideId": "ch10-8-practical-exercises",
        "title": "ស្លាយ ៨៥៖ 10.8 Practical OOP Exercises: Build a Book Class",
        "heading": "Create a Book class with __init__, an is_long() method, and __str__ formatting.",
        "start": 238.15,
        "timeLabel": "3:58"
      }
    ]
  },
  "ch11": {
    "moduleId": "ch11",
    "moduleNum": "11",
    "titleKh": "ជំពូកទី ១១៖ បណ្ណាល័យ Python ពេញនិយម (Slides 86–92)",
    "titleEn": "Chapter 11: Python Libraries (7 Slides)",
    "videoSrc": "/videos/chapter-11-kh.mp4",
    "vttSrc": "/videos/chapter-11-kh.vtt",
    "posterSrc": "/videos/chapter-11-kh-poster.png",
    "durationSec": 211.3,
    "durationLabel": "3:31",
    "chapters": [
      {
        "slideNumber": 86,
        "slideId": "ch11-intro",
        "title": "ស្លាយ ៨៦៖ 11. Python Libraries",
        "heading": "Unlock Python's massive ecosystem — manage libraries with pip, master built-in tools (math, random, datetime), and explore requests, numpy, ",
        "start": 0.0,
        "timeLabel": "0:00"
      },
      {
        "slideNumber": 87,
        "slideId": "ch11-1-intro-libraries",
        "title": "ស្លាយ ៨៧៖ 11.1 Introduction to Python Libraries and Packages",
        "heading": "Understanding how modules, packages, and libraries fit together helps you navigate any Python project with confidence.",
        "start": 33.2,
        "timeLabel": "0:33"
      },
      {
        "slideNumber": 88,
        "slideId": "ch11-2-pip-management",
        "title": "ស្លាយ ៨៨៖ 11.2 Installing and Managing Libraries Using pip",
        "heading": "Combine a project virtual environment (.venv) with pip commands to install, upgrade, pin, and uninstall packages cleanly.",
        "start": 63.55,
        "timeLabel": "1:03"
      },
      {
        "slideNumber": 89,
        "slideId": "ch11-3-builtin-libraries",
        "title": "ស្លាយ ៨៩៖ 11.3 Working with Built-in Libraries (math, random, datetime)",
        "heading": "Combine math, random, and datetime to solve geometry, simulations, and date formatting without installing anything.",
        "start": 93.5,
        "timeLabel": "1:33"
      },
      {
        "slideNumber": 90,
        "slideId": "ch11-4-external-requests-numpy",
        "title": "ស្លាយ ៩០៖ 11.4 Working with External Libraries (requests, numpy)",
        "heading": "requests makes fetching JSON from web APIs effortless, while numpy brings vectorized high-speed math arrays to Python.",
        "start": 124.25,
        "timeLabel": "2:04"
      },
      {
        "slideNumber": 91,
        "slideId": "ch11-5-pandas",
        "title": "ស្លាយ ៩១៖ 11.5 Data Processing with pandas",
        "heading": "pandas introduces the DataFrame — a programmable spreadsheet table for loading CSVs, filtering rows, grouping, and computing summaries.",
        "start": 153.75,
        "timeLabel": "2:33"
      },
      {
        "slideNumber": 92,
        "slideId": "ch11-6-matplotlib",
        "title": "ស្លាយ ៩២៖ 11.6 Data Visualization with matplotlib",
        "heading": "matplotlib.pyplot turns numbers into clear line charts, bar charts, and scatter plots ready for reports and dashboards.",
        "start": 183.8,
        "timeLabel": "3:03"
      }
    ]
  }
};
