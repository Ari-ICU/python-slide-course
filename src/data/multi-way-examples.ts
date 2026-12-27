export interface CodeExampleTab {
  label: string;
  explanation: string;
  code: string;
  presetInputs?: string[];
}

/**
 * Alternative runnable ways to understand every `codeBlock` slide (Chapters 01–11).
 * Way 1 is always the slide's original `codeBlock.code`; these entries provide
 * Way 2 (Alternative Approach) and Way 3 (Real-World / Contrast) right inside CodePlayground.
 */
export const MULTI_WAY_EXAMPLES: Record<string, CodeExampleTab[]> = {
  /* ==================== CHAPTER 01 ==================== */
  "ch01-1-what-is-python": [
    {
      label: "Way 2: Real-World Calculator",
      explanation: "See how Python reads like plain English for everyday math & reports.",
      code: `price = 12.50
qty = 4
total = price * qty
print("Items:", qty, "| Total: $", total)`,
    },
    {
      label: "Way 3: List + Loop Automation",
      explanation: "One reason Python is loved: 3 lines automate work for any list size.",
      code: `tasks = ["Email report", "Backup files", "Check grades"]
for task in tasks:
    print("Done ->", task)`,
    },
  ],
  "ch01-5-interpreter-running": [
    {
      label: "Way 2: Order Matters",
      explanation: "Changing the order of lines changes the final value stored in a variable.",
      code: `step = 1
print("First:", step)
step = step + 10
print("After adding 10:", step)
step = step * 2
print("After doubling:", step)`,
    },
  ],
  "ch01-6-first-program": [
    {
      label: "Way 2: Multiple Values with sep",
      explanation: "Print several items in one call and customize how they are separated.",
      code: `print("Python", "is", "fun", sep=" - ")
print("Score:", 100, "points")`,
    },
    {
      label: "Way 3: Multi-Line Output",
      explanation: "Use multiple print() calls or \\n to format a clean welcome banner.",
      code: `print("=== Python Course ===")
print("Student: Dara\\nGoal: Build real apps!")`,
    },
  ],
  "ch01-7-syntax-comments": [
    {
      label: "Way 2: Inline vs Block Comments",
      explanation: "Compare full-line comments above code vs short inline comments on the right.",
      code: `# Full-line comment explains the whole block
rate = 0.10        # 10% student discount
price = 50
final_price = price - (price * rate)
print("Final price:", final_price)`,
    },
  ],

  /* ==================== CHAPTER 02 ==================== */
  "ch02-2-numeric-types": [
    {
      label: "Way 2: int vs float Mixing",
      explanation: "Any math mixing an int with a float automatically produces a float.",
      code: `whole = 10
decimal = 2.5
print("int + int:", 10 + 5, type(10 + 5))
print("int + float:", whole + decimal, type(whole + decimal))
print("int / int:", 10 / 2, type(10 / 2))`,
    },
  ],
  "ch02-3-string-type": [
    {
      label: "Way 2: Joining vs Repeating",
      explanation: "Use + to glue strings together and * to repeat a string pattern.",
      code: `first = "Sok"
last = "Dara"
full_name = first + " " + last
divider = "-" * 20
print(divider)
print("Name:", full_name, "| Length:", len(full_name))
print(divider)`,
    },
  ],
  "ch02-4-boolean-type": [
    {
      label: "Way 2: Booleans from Comparisons",
      explanation: "Booleans usually come from testing conditions rather than typing True/False manually.",
      code: `age = 20
has_ticket = True
is_adult = age >= 18
can_enter = is_adult and has_ticket
print("Adult?", is_adult)
print("Can enter?", can_enter)`,
    },
  ],
  "ch02-5-type-checking": [
    {
      label: "Way 2: Using isinstance()",
      explanation: "Besides type(x), use isinstance(x, int) to check types in True/False conditions.",
      code: `score = 95
gpa = 3.9
name = "Mina"
print("score is int?", isinstance(score, int))
print("gpa is float?", isinstance(gpa, float))
print("name is str?", isinstance(name, str))`,
    },
  ],
  "ch02-6-type-conversion": [
    {
      label: "Way 2: String vs Math Contrast",
      explanation: "Compare adding strings ('5' + '3' -> '53') against converting to int (5 + 3 -> 8).",
      code: `a = "5"
b = "3"
print("As text (str):", a + b)
print("As numbers (int):", int(a) + int(b))
print("As decimals (float):", float("4.5") + float("1.5"))`,
    },
  ],
  "ch02-7-input-output": [
    {
      label: "Way 2: Inline Conversion",
      explanation: "Wrap input() directly inside int() or float() to convert in one clean line.",
      presetInputs: ["Mina", "3"],
      code: `name = input("Your name: ")
cups = int(input("How many coffees? "))
total = cups * 2.50
print(f"{name}, your total for {cups} cups is \${total:.2f}")`,
    },
  ],

  /* ==================== CHAPTER 03 ==================== */
  "ch03-1-arithmetic": [
    {
      label: "Way 2: Real-World Time Split",
      explanation: "Use // and % together to convert 135 minutes into hours and remaining minutes.",
      code: `total_minutes = 135
hours = total_minutes // 60
mins_left = total_minutes % 60
print(f"{total_minutes} min = {hours} hr {mins_left} min")`,
    },
  ],
  "ch03-2-assignment": [
    {
      label: "Way 2: Long Form vs Shorthand",
      explanation: "Both styles give the exact same result — shorthand (+=, -=, *=) is just cleaner.",
      code: `coins = 100
coins = coins + 25    # long form
print("After long form:", coins)

coins += 25           # shorthand (+=)
coins -= 10           # shorthand (-=)
coins *= 2            # shorthand (*=)
print("After shorthands:", coins)`,
    },
  ],
  "ch03-3-comparison": [
    {
      label: "Way 2: Chained Range Checks",
      explanation: "Python lets you write 60 <= score <= 100 directly instead of two separate checks.",
      code: `score = 82
print("Separate:", score >= 60 and score <= 100)
print("Chained :", 60 <= score <= 100)
print("Equal?  :", score == 82, "| Not 100?:", score != 100)`,
    },
  ],
  "ch03-4-logical": [
    {
      label: "Way 2: Truth Table Demo",
      explanation: "Compare and, or, and not side by side with a quick pass/fail scenario.",
      code: `has_id = True
paid_fee = False
is_banned = False

print("Both needed (and):", has_id and paid_fee)
print("Either works (or):", has_id or paid_fee)
print("Flip value (not) :", not is_banned)`,
    },
  ],

  /* ==================== CHAPTER 04 ==================== */
  "ch04-1-if-statement": [
    {
      label: "Way 2: False Condition Skipped",
      explanation: "See what happens when the if condition is False — only unindented code runs.",
      code: `temperature = 22

if temperature > 30:
    print("It's hot today!")   # skipped!

print("Weather check complete.")  # always runs`,
    },
    {
      label: "Way 3: Compound if Check",
      explanation: "Combine two conditions inside one if header using and.",
      code: `battery = 15
is_charging = False

if battery < 20 and not is_charging:
    print("Low battery! Plug in charger.")`,
    },
  ],
  "ch04-2-if-else": [
    {
      label: "Way 2: Ternary Expression",
      explanation: "Write a short two-way decision on a single readable line with `A if cond else B`.",
      code: `number = 17
kind = "EVEN" if number % 2 == 0 else "ODD"  # 17 % 2 == 1 -> "ODD"
print(f"{number} is {kind}")                 # 17 is ODD`,
    },
  ],
  "ch04-4-nested-conditionals": [
    {
      label: "Way 2: Flat with and / elif",
      explanation: "The exact same login check rewritten flat without deep nesting — often easier to read!",
      code: `is_logged_in = True
role = "admin"

if not is_logged_in:                # guard check first
    print("Please sign in first.")
elif role == "admin":               # runs when logged in & admin
    print("Welcome to Admin Dashboard")
else:                               # runs when logged in & non-admin
    print("Welcome to Student Portal")`,
    },
  ],

  /* ==================== CHAPTER 05 ==================== */
  "ch05-1-intro-loops": [
    {
      label: "Way 2: Loop Over a List",
      explanation: "Besides counting numbers, for loops walk directly over names or items.",
      code: `students = ["Dara", "Mina", "Sokha"]
for name in students:
    print("Welcome,", name)`,
    },
  ],
  "ch05-4-range-function": [
    {
      label: "Way 2: Countdown with Negative Step",
      explanation: "Pass a negative 3rd argument (-1) to count backward cleanly.",
      code: `print("Evens 0..8:", list(range(0, 10, 2)))
print("Countdown :", list(range(5, 0, -1)))`,
    },
  ],
  "ch05-5-break-continue": [
    {
      label: "Way 2: Search & Stop Early",
      explanation: "Real-world use of break: stop searching a list the moment you find the target.",
      code: `names = ["Leo", "Mina", "Dara", "Sokha"]
for name in names:
    if name == "Dara":
        print("Found Dara! Stopping search.")
        break
    print("Checked:", name)`,
    },
  ],
  "ch05-6-nested-loops": [
    {
      label: "Way 2: Star Pattern Grid",
      explanation: "Visual way to see outer rows vs inner columns: print a growing triangle.",
      code: `for row in range(1, 5):
    stars = ""
    for col in range(row):
        stars += "* "
    print(f"Row {row}: {stars}")`,
    },
  ],
  "ch05-7-looping-sequences": [
    {
      label: "Way 2: Pairing Lists with zip()",
      explanation: "Use zip() to loop over two matching lists side by side without manual indexes.",
      code: `names = ["Dara", "Mina", "Leo"]
scores = [90, 95, 84]
for name, score in zip(names, scores):
    print(f"{name}: {score} pts")`,
    },
  ],

  /* ==================== CHAPTER 06 ==================== */
  "ch06-2-lists-operations": [
    {
      label: "Way 2: Building a List Dynamically",
      explanation: "Start from an empty list [] and grow it step by step with .append() and .extend().",
      code: `cart = []
cart.append("Notebook")
cart.append("Pen")
cart.extend(["Eraser", "Ruler"])
print("Cart:", cart)
print("Count:", len(cart))`,
    },
  ],
  "ch06-3-list-indexing-slicing": [
    {
      label: "Way 2: Step Slicing & Reverse",
      explanation: "Use [::2] to grab every 2nd item and [::-1] to reverse a list without changing the original.",
      code: `nums = [10, 20, 30, 40, 50, 60]
print("Every 2nd :", nums[::2])
print("Reversed  :", nums[::-1])
print("Original  :", nums)`,
    },
  ],
  "ch06-4-tuples": [
    {
      label: "Way 2: Tuple Unpacking",
      explanation: "Unpack a tuple's values directly into named variables in one clean line.",
      code: `point = (11.55, 104.92)
lat, lng = point
print("Latitude :", lat)
print("Longitude:", lng)`,
    },
  ],
  "ch06-5-sets": [
    {
      label: "Way 2: Deduplicating a List",
      explanation: "One of the most useful tricks in Python: convert a list to a set to remove duplicates.",
      code: `tags = ["python", "web", "python", "ai", "web"]
unique_tags = sorted(set(tags))
print("Original:", tags)
print("Unique  :", unique_tags)`,
    },
  ],
  "ch06-6-dictionaries": [
    {
      label: "Way 2: Safe .get() vs Indexing",
      explanation: "Use .get(key, default) so missing keys return a friendly fallback instead of crashing.",
      code: `profile = {"name": "Mina", "major": "CS"}
print("Name :", profile.get("name"))
print("Phone:", profile.get("phone", "Not listed"))
profile["year"] = 2
print("All  :", profile)`,
    },
  ],
  "ch06-7-iterating-structures": [
    {
      label: "Way 2: Filter While Iterating",
      explanation: "Combine dictionary .items() with an if check to find only passing students.",
      code: `grades = {"Dara": 88, "Leo": 54, "Mina": 95}
for student, score in grades.items():
    status = "PASS" if score >= 60 else "REVIEW"
    print(f"{student:5s} -> {score} ({status})")`,
    },
  ],
  "ch06-8-list-comprehensions": [
    {
      label: "Way 2: Traditional Loop vs Comprehension",
      explanation: "Compare the classic 4-line for loop side by side with the 1-line list comprehension.",
      code: `nums = [1, 2, 3, 4, 5, 6]

# Classic loop way:
evens_loop = []
for n in nums:
    if n % 2 == 0:
        evens_loop.append(n * 10)

# Comprehension way (same result!):
evens_comp = [n * 10 for n in nums if n % 2 == 0]
print("Loop:", evens_loop)
print("Comp:", evens_comp)`,
    },
  ],

  /* ==================== CHAPTER 07 ==================== */
  "ch07-1-intro-functions": [
    {
      label: "Way 2: Without vs With Function",
      explanation: "Packaging repeated logic inside a function lets you reuse one formula for many inputs.",
      code: `def c_to_f(c):
    return (c * 9 / 5) + 32

for temp in [0, 25, 37]:
    print(f"{temp}C -> {c_to_f(temp):.1f}F")`,
    },
  ],
  "ch07-2-defining-calling": [
    {
      label: "Way 2: Calling Inside a Loop",
      explanation: "Once defined, a function can be called inside loops or other functions effortlessly.",
      code: `def badge(name, level):
    print(f"[{level}] Welcome, {name}!")

for person in ["Dara", "Mina", "Sokha"]:
    badge(person, "PRO")`,
    },
  ],
  "ch07-3-parameters-arguments": [
    {
      label: "Way 2: Positional vs Keyword Calls",
      explanation: "You can pass arguments by position OR by explicit parameter name (in any order).",
      code: `def area(width, height):
    return width * height

print("Positional:", area(5, 3))
print("Keyword   :", area(height=3, width=5))`,
    },
  ],
  "ch07-4-return-values": [
    {
      label: "Way 2: Returning Multiple Values",
      explanation: "Functions can return a tuple of values and unpack them cleanly on the caller side.",
      code: `def min_max(nums):
    return min(nums), max(nums)

low, high = min_max([72, 95, 81, 64])
print(f"Lowest: {low} | Highest: {high}")`,
    },
  ],
  "ch07-5-default-keyword-args": [
    {
      label: "Way 2: Flexible Order Helper",
      explanation: "Default parameters let callers keep common calls short while still allowing full customization.",
      code: `def order_coffee(size="Medium", sugar=1):
    print(f"{size} coffee with {sugar} sugar(s)")

order_coffee()
order_coffee("Large")
order_coffee(sugar=0, size="Small")`,
    },
  ],
  "ch07-6-variable-scope": [
    {
      label: "Way 2: Return Instead of global",
      explanation: "Best practice: pass values in and return the updated result instead of mutating globals.",
      code: `def add_bonus(current_score, bonus):
    updated = current_score + bonus
    return updated

score = 80
score = add_bonus(score, 10)
print("Clean updated score:", score)`,
    },
  ],
  "ch07-7-lambda-functions": [
    {
      label: "Way 2: def vs lambda Side by Side",
      explanation: "A lambda is just a compact 1-line alternative to a tiny def function.",
      code: `def square_def(x):
    return x * x

square_lambda = lambda x: x * x

print("def   :", square_def(6))
print("lambda:", square_lambda(6))`,
    },
  ],

  /* ==================== CHAPTER 08 ==================== */
  "ch08-1-string-indexing-slicing": [
    {
      label: "Way 2: Reverse & Palindrome Check",
      explanation: "Combine slicing [::-1] with == to test if a word reads the same backward.",
      code: `for word in ["level", "python", "madam"]:
    rev = word[::-1]
    is_pal = word == rev
    print(word, "->", rev, "| palindrome?", is_pal)`,
    },
  ],
  "ch08-2-string-methods": [
    {
      label: "Way 2: Method Chaining Pipeline",
      explanation: "Chain .strip(), .lower(), and .replace() in one clean pipeline to sanitize user input.",
      code: `raw = "   Hello,  PYTHON  World!   "
clean = raw.strip().lower().replace("  ", " ")
words = clean.split()
print("Clean:", clean)
print("Words:", words, "| Joined:", "-".join(words))`,
    },
  ],
  "ch08-3-string-formatting": [
    {
      label: "Way 2: f-string vs + Concatenation",
      explanation: "Compare modern f-strings (no str() needed) against older string gluing with + and str().",
      code: `item = "Latte"
price = 2.75
print(f"f-string : {item} costs \${price:.2f}")
print("+ concat : " + item + " costs $" + str(price))`,
    },
  ],
  "ch08-5-builtin-modules": [
    {
      label: "Way 2: Full Import vs From Import",
      explanation: "Compare `import math` (`math.sqrt`) vs `from math import sqrt` (call `sqrt` directly).",
      code: `import math
from math import sqrt, pi

print("math.sqrt(25):", math.sqrt(25))
print("sqrt(81)     :", sqrt(81))
print("Circle area  :", round(pi * 3 * 3, 2))`,
    },
  ],
  "ch08-6-custom-modules": [
    {
      label: "Way 2: Alias Import Style",
      explanation: "Long module names are often shortened with `as` (just like `import numpy as np`).",
      code: `# Pretend helper functions live in a module
def to_usd(khr, rate=4100):
    return khr / rate

def greet(name):
    return f"Hello, {name}!"

print(greet("Dara"))
print(f"20,500 KHR = \${to_usd(20500):.2f}")`,
    },
  ],

  /* ==================== CHAPTER 09 ==================== */
  "ch09-1-opening-closing": [
    {
      label: "Way 2: Manual close() vs with",
      explanation: "Compare manual open/close against `with open(...)` which closes automatically even on errors.",
      code: `# Recommended: with statement closes automatically
with open("welcome.txt", "w") as f:
    f.write("Auto-closed safely!")

with open("welcome.txt", "r") as f:
    print("Read back:", f.read())`,
    },
  ],
  "ch09-2-reading-files": [
    {
      label: "Way 2: read() vs split('\\n')",
      explanation: "Use .read() for one big string, or split lines to number and process each line.",
      code: `with open("notes.txt", "w") as f:
    f.write("Line A\\nLine B\\nLine C")

with open("notes.txt", "r") as f:
    lines = f.read().split("\\n")

print("Total lines:", len(lines))
for i, line in enumerate(lines, 1):
    print(f"{i}. {line}")`,
    },
  ],
  "ch09-3-writing-appending": [
    {
      label: "Way 2: 'w' Overwrites vs 'a' Appends",
      explanation: "Run and watch how mode 'w' resets the file while mode 'a' keeps old lines and adds new ones.",
      code: `with open("log.txt", "w") as f:
    f.write("Start log\\n")

with open("log.txt", "a") as f:
    f.write("User logged in\\n")
    f.write("Saved lesson\\n")

with open("log.txt", "r") as f:
    print(f.read())`,
    },
  ],
  "ch09-4-working-text-files": [
    {
      label: "Way 2: Word Counter on Text File",
      explanation: "Practical pattern: read a text file, split into lines and words, and count both.",
      code: `with open("story.txt", "w") as f:
    f.write("Python makes file work easy\\nPractice every day")

with open("story.txt", "r") as f:
    text = f.read()

print("Lines:", len(text.split("\\n")))
print("Words:", len(text.split()))`,
    },
  ],
  "ch09-5-csv-files": [
    {
      label: "Way 2: Computing Average from CSV",
      explanation: "Skip the header row, convert the score column with int(), and calculate the class average.",
      code: `csv_text = "name,score\\nDara,92\\nMina,86\\nSokha,78"
rows = csv_text.split("\\n")[1:]
scores = [int(r.split(",")[1]) for r in rows]
print("Scores :", scores)
print("Average:", sum(scores) / len(scores))`,
    },
  ],
  "ch09-7-try-except-else-finally": [
    {
      label: "Way 2: Testing Both Valid & Bad Inputs",
      explanation: "Wrap try/except/else/finally inside a function to compare success vs error paths side by side.",
      code: `def parse_age(text):
    try:
        age = int(text)
    except ValueError:
        print(f"'{text}' is not a valid number!")
    else:
        print(f"Valid age: {age}")
    finally:
        print("--- check done ---")

parse_age("21")
parse_age("abc")`,
    },
  ],
  "ch09-8-raising-exceptions": [
    {
      label: "Way 2: Guarding Bank Withdrawals",
      explanation: "Use raise ValueError(...) to stop invalid business states before bad data is saved.",
      code: `def withdraw(balance, amount):
    if amount <= 0:
        raise ValueError("Amount must be positive")
    if amount > balance:
        raise ValueError("Insufficient funds")
    return balance - amount

try:
    print("Left:", withdraw(100, 40))
    print("Left:", withdraw(100, 200))
except ValueError as err:
    print("Blocked:", err)`,
    },
  ],

  /* ==================== CHAPTER 10 ==================== */
  "ch10-1-intro-oop": [
    {
      label: "Way 2: Dict vs Object Comparison",
      explanation: "See how a class bundles data AND behavior (.summary()) together cleanly.",
      code: `class Course:
    def __init__(self, title, chapters):
        self.title = title
        self.chapters = chapters

    def summary(self):
        return f"{self.title} ({self.chapters} chapters)"

c = Course("Python", 11)
print(c.summary())`,
    },
  ],
  "ch10-2-classes-objects": [
    {
      label: "Way 2: Independent Instances",
      explanation: "Updating one object's attribute never changes another object created from the same class.",
      code: `class Counter:
    def __init__(self, label):
        self.label = label
        self.value = 0

    def inc(self):
        self.value += 1

a = Counter("Team A")
b = Counter("Team B")
a.inc()
a.inc()
print(a.label, a.value, "|", b.label, b.value)`,
    },
  ],
  "ch10-3-attributes-methods": [
    {
      label: "Way 2: Shared Class Attribute vs Instance",
      explanation: "Class attributes are shared by every object; self attributes belong to one object.",
      code: `class Student:
    school = "PyAcademy"  # shared by all

    def __init__(self, name, score):
        self.name = name
        self.score = score

    def passed(self):
        return self.score >= 60

s1 = Student("Dara", 85)
s2 = Student("Leo", 52)
print(s1.school, s1.name, "passed?", s1.passed())
print(s2.school, s2.name, "passed?", s2.passed())`,
    },
  ],
  "ch10-5-encapsulation": [
    {
      label: "Way 2: Validated Setter Method",
      explanation: "Protect internal state (_score) by forcing updates through a safe method with bounds checking.",
      code: `class GradeBook:
    def __init__(self):
        self._score = 0

    def set_score(self, value):
        if 0 <= value <= 100:
            self._score = value
        else:
            print("Rejected invalid score:", value)

    def get_score(self):
        return self._score

gb = GradeBook()
gb.set_score(92)
gb.set_score(150)
print("Saved score:", gb.get_score())`,
    },
  ],
  "ch10-6-inheritance": [
    {
      label: "Way 2: Extending Parent with super()",
      explanation: "Reuse parent setup via super().__init__() and add extra child-specific behavior.",
      code: `class User:
    def __init__(self, name):
        self.name = name

    def role(self):
        return "Member"

class Admin(User):
    def __init__(self, name, level):
        super().__init__(name)
        self.level = level

    def role(self):
        return f"Admin (L{self.level})"

u = Admin("Mina", 3)
print(u.name, "->", u.role())`,
    },
  ],
  "ch10-7-polymorphism": [
    {
      label: "Way 2: One Loop, Different Shapes",
      explanation: "Call the exact same .area() method on different classes — each calculates its own formula!",
      code: `class Square:
    def __init__(self, side):
        self.side = side
    def area(self):
        return self.side * self.side

class Rectangle:
    def __init__(self, w, h):
        self.w, self.h = w, h
    def area(self):
        return self.w * self.h

for shape in [Square(4), Rectangle(3, 5)]:
    print("Area:", shape.area())`,
    },
  ],

  /* ==================== CHAPTER 11 ==================== */
  "ch11-3-builtin-libraries": [
    {
      label: "Way 2: Random Picker & Math",
      explanation: "Combine random.choice() with math.ceil() for quick classroom & utility scripts.",
      code: `import math
import random

students = ["Dara", "Mina", "Sokha", "Leo"]
print("Random pick :", random.choice(students))
print("Teams of 2  :", math.ceil(len(students) / 2))`,
    },
  ],
  "ch11-4-external-requests-numpy": [
    {
      label: "Way 2: Filter & Normalize Scores",
      explanation: "Preview how NumPy-style array operations scale and summarize numeric datasets.",
      code: `scores = [70, 80, 90, 100]
boosted = [s + 5 for s in scores]
scaled = [round(s / 100, 2) for s in scores]

print("Original  :", scores)
print("Boosted +5:", boosted)
print("Normalized:", scaled)`,
    },
  ],
  "ch11-5-pandas": [
    {
      label: "Way 2: Group & Count by Grade",
      explanation: "Simulate pandas .groupby('grade').count() on a table of student records.",
      code: `records = [
    {"name": "Dara", "grade": "A", "score": 92},
    {"name": "Mina", "grade": "B", "score": 85},
    {"name": "Sokha", "grade": "A", "score": 96},
]
counts = {}
for row in records:
    g = row["grade"]
    counts[g] = counts.get(g, 0) + 1
print("Students per grade:", counts)`,
    },
  ],
  "ch11-6-matplotlib": [
    {
      label: "Way 2: Scaled Subject Comparison Chart",
      explanation: "Compare categories visually by scaling scores into proportional bars.",
      code: `subjects = [("Python", 95), ("Math", 88), ("Web", 91)]
print("Average Scores by Subject")
print("-" * 34)
for name, score in subjects:
    bars = "=" * (score // 5)
    print(f"{name:7s} | {bars} {score}%")`,
    },
  ],
};
