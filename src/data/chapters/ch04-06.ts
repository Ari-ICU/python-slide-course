import type { SlideData } from "@/data/slides";

export const CHAPTER_04_TO_06_SLIDES: SlideData[] = [
  /* ==================== CHAPTER 04: CONDITIONAL STATEMENTS ==================== */
  {
    id: "ch04-intro",
    moduleId: "ch04",
    layout: "module-intro",
    badge: "Chapter 04 · Overview",
    title: "4. Conditional Statements",
    lead: "Make your programs smart by choosing different execution paths based on boolean conditions.",
    moduleIntro: {
      goal: "Write clear decision logic with `if`, `if-else`, `if-elif-else`, and nested conditionals to solve real-world branching problems.",
      whyItMatters: "Without conditionals, every program would do the exact same thing every time. Decisions make software interactive and intelligent.",
      definitions: [
        {
          term: "Condition",
          badge: "Boolean",
          meaning: "An expression that evaluates to `True` or `False` and controls which branch runs.",
          exampleHint: "temperature > 30",
          tone: "blue",
        },
        {
          term: "if / else",
          badge: "2 Branches",
          meaning: "Runs the `if` block when `True`, or the `else` block when `False`.",
          exampleHint: "if age >= 18: ... else: ...",
          tone: "emerald",
        },
        {
          term: "elif",
          badge: "Multi-Branch",
          meaning: "Short for 'else if' — checks another condition only when previous ones were `False`.",
          exampleHint: "elif score >= 80:",
          tone: "purple",
        },
        {
          term: "Nested if",
          badge: "Layered",
          meaning: "An `if` statement placed inside another `if` block for multi-step checks.",
          exampleHint: "if logged_in:\n    if is_admin: ...",
          tone: "amber",
        },
      ],
      lessons: [
        { part: "4.1", title: "Boolean Expressions" },
        { part: "4.2", title: "if Statement" },
        { part: "4.3", title: "if-else Statement" },
        { part: "4.4", title: "if-elif-else Statement" },
        { part: "4.5", title: "Nested Conditional Statements" },
        { part: "4.6", title: "Practical Problem Solving" },
      ],
    },
    notes: {
      duration: "2 min",
      goal: "Introduce Chapter 4's decision-making flow.",
      say: "Think of conditionals as traffic lights: Python checks the condition and takes only one lane.",
      ask: "Give an example of an `if-else` rule you use in everyday life.",
      watchOut: "Remind students every `if`, `elif`, and `else` line ends with a colon `:`.",
    },
  },
  {
    id: "ch04-1-boolean-expressions",
    moduleId: "ch04",
    layout: "split-code",
    badge: "Chapter 04 · 4.1",
    title: "4.1 Boolean Expressions",
    lead: "Every conditional tests a boolean expression — any expression that produces `True` or `False` (or truthy/falsy values).",
    points: [
      {
        tag: "Comparisons",
        title: "Compare Values",
        desc: "`balance >= 10`, `role == \"admin\"`, and `count != 0` all evaluate to `bool`.",
      },
      {
        tag: "Membership",
        title: "`in` and `not in`",
        desc: 'Check if an item or substring exists: `"@" in email`.',
      },
      {
        tag: "Truthy / Falsy",
        title: "Empty vs Non-Empty",
        desc: "Empty string `\"\"`, `0`, `[]`, and `None` behave as `False` in `if` checks.",
      },
    ],
    codeBlock: {
      title: "4.1 · boolean_expressions.py",
      code: `email = "dara@example.com"
balance = 25.0
username = "dara"

print("Valid email:", "@" in email)
print("Can buy $15 item:", balance >= 15)
print("Has username:", bool(username))`,
    },
    notes: {
      duration: "3 min",
      goal: "Connect boolean expressions to real validation checks.",
      say: "Every `if` statement simply asks Python: is this expression True or False?",
      ask: "What does `bool(\"\")` return?",
      watchOut: "Don't write `if is_valid == True:` — just write `if is_valid:`.",
    },
  },
  {
    id: "ch04-2-if-statement",
    moduleId: "ch04",
    layout: "split-code",
    badge: "Chapter 04 · 4.2",
    title: "4.2 if Statement",
    lead: "The `if` statement executes an indented block of code only when its condition is `True`. Otherwise, Python skips the block.",
    syntaxAnatomy: {
      title: "Anatomy of an if Statement",
      parts: [
        { token: "if", label: "Keyword", explain: "Starts the conditional check", tone: "purple" },
        { token: "temp > 30", label: "Condition", explain: "Must evaluate to True or False", tone: "blue" },
        { token: ":", label: "Colon", explain: "Marks the start of the indented block", tone: "amber" },
        { token: "    print(...)", label: "Body", explain: "4-space indented lines run only if True", tone: "emerald" },
      ],
    },
    points: [
      {
        tag: "Colon :",
        title: "Don't Forget the Colon",
        desc: "Every `if` header ends with `:` followed by an indented body.",
      },
      {
        tag: "Indentation",
        title: "Block Scope",
        desc: "Unindented lines after the block always run regardless of the condition.",
      },
    ],
    codeBlock: {
      title: "4.2 · if_statement.py",
      code: `temperature = 34

if temperature > 30:
    print("It's hot today!")
    print("Remember to drink water.")

print("Weather check complete.")`,
    },
    notes: {
      duration: "3 min",
      goal: "Demonstrate single-branch `if` execution and indentation.",
      say: "Change `temperature` to `22` and click Run — notice only the last unindented line prints.",
      ask: "Why does `'Weather check complete.'` always print?",
      watchOut: "Missing colons and wrong indentation are the top two syntax errors here.",
    },
  },
  {
    id: "ch04-3-if-else",
    moduleId: "ch04",
    layout: "compare",
    badge: "Chapter 04 · 4.3",
    title: "4.3 if-else Statement",
    lead: "Use `if-else` when you have two mutually exclusive outcomes: exactly one branch will execute, never both.",
    columns: [
      {
        title: "Standard if-else",
        tone: "blue",
        rule: "Either / Or",
        example: `score = 68
if score >= 50:
    print("Result: PASS")
else:
    print("Result: FAIL")`,
        desc: "`else:` takes no condition — it catches everything when `if` is `False`.",
      },
      {
        title: "Inline Ternary (Optional)",
        tone: "emerald",
        rule: "1-Line Shorthand",
        example: `score = 68
status = "PASS" if score >= 50 else "FAIL"
print("Result:", status)`,
        desc: "Great for short value assignments, while full `if-else` is best for multi-line logic.",
      },
    ],
    codeBlock: {
      title: "4.3 · if_else.py",
      code: `number = 17

if number % 2 == 0:
    print(f"{number} is EVEN")
else:
    print(f"{number} is ODD")`,
    },
    notes: {
      duration: "3 min",
      goal: "Show guaranteed two-way branching with `if-else`.",
      say: "Remember: `else:` never has a condition after it.",
      ask: "Change `number` to `24` — which branch runs?",
      watchOut: "Students sometimes write `else score < 50:` instead of `else:`.",
    },
  },
  {
    id: "ch04-4-if-elif-else",
    moduleId: "ch04",
    layout: "step-tracer",
    badge: "Chapter 04 · 4.4",
    title: "4.4 if-elif-else Statement",
    lead: "Chain multiple conditions with `elif`. Python checks top-to-bottom and runs ONLY the first branch that is `True`.",
    rules: [
      {
        label: "Top-to-Bottom",
        text: "Order matters! Put stricter/higher thresholds (`>= 90`) before lower ones (`>= 80`).",
      },
      {
        label: "First Match Wins",
        text: "Once a condition is `True`, Python skips all remaining `elif` and `else` blocks.",
      },
      {
        label: "Fallback else",
        text: "End with `else:` to handle any case that did not match earlier checks.",
      },
    ],
    tracer: {
      title: "4.4 · grade_checker.py",
      code: `score = 84

if score >= 90:
    grade = "A"
elif score >= 80:
    grade = "B"
elif score >= 70:
    grade = "C"
else:
    grade = "F"

print("Grade:", grade)`,
    },
    notes: {
      duration: "4 min",
      goal: "Trace `if-elif-else` step by step so students see why order matters.",
      say: "Watch the tracer skip `>= 70` and `else` the moment `score >= 80` succeeds.",
      ask: "What bug happens if we put `score >= 70` before `score >= 90`?",
      watchOut: "Explain the difference between `if / elif` (exclusive) vs multiple separate `if` statements.",
    },
  },
  {
    id: "ch04-5-nested-conditionals",
    moduleId: "ch04",
    layout: "split-code",
    badge: "Chapter 04 · 4.5",
    title: "4.5 Nested Conditional Statements",
    lead: "Place one `if` inside another when a second check only makes sense after the first check passes.",
    points: [
      {
        tag: "Two Levels",
        title: "Indent 4 Spaces Per Level",
        desc: "Outer `if` is indented 4 spaces; inner `if` body is indented 8 spaces.",
      },
      {
        tag: "Clean Depth",
        title: "Keep Nesting Shallow",
        desc: "2 levels is easy to read. Beyond 3 levels, combine conditions with `and` or use `elif`.",
      },
      {
        tag: "Real Example",
        title: "Login & Role Check",
        desc: "First check if the user is logged in, then check whether they have admin access.",
      },
    ],
    codeBlock: {
      title: "4.5 · nested_if.py",
      code: `is_logged_in = True
role = "admin"

if is_logged_in:
    if role == "admin":
        print("Welcome to Admin Dashboard")
    else:
        print("Welcome to Student Portal")
else:
    print("Please sign in first.")`,
    },
    notes: {
      duration: "4 min",
      goal: "Show when nested conditionals are clear and how to avoid overly deep nesting.",
      say: "Try setting `is_logged_in = False` — notice the inner `if` never even runs.",
      ask: "How could you rewrite the admin check using `and`?",
      watchOut: "Watch indentation carefully when teaching nested blocks.",
    },
  },
  {
    id: "ch04-6-practical-problem",
    moduleId: "ch04",
    layout: "exercise",
    badge: "Chapter 04 · 4.6 · Exercise",
    title: "4.6 Practical Problem Solving: Cinema Ticket Pricer",
    lead: "Build a real-world pricing rule using `if-elif-else` and nested or compound conditions.",
    task: "Write pricing logic for `age = 15`, `is_student = True`: Child (`age < 12`) = `$5`, Teen/Student (`age <= 18` or `is_student`) = `$8`, Senior (`age >= 65`) = `$6`, otherwise Adult = `$12`. Print `Ticket price: $8`.",
    expectedOutput: "Ticket price: $8",
    starterCode: `age = 15
is_student = True

# Write your if / elif / else rules below:
price = 0

print(f"Ticket price: \${price}")`,
    hint: "Check `if age < 12: price = 5`, `elif age >= 65: price = 6`, `elif age <= 18 or is_student: price = 8`, `else: price = 12`.",
    solutionCode: `age = 15
is_student = True

if age < 12:
    price = 5
elif age >= 65:
    price = 6
elif age <= 18 or is_student:
    price = 8
else:
    price = 12

print(f"Ticket price: \${price}")`,
    notes: {
      duration: "5 min",
      goal: "Practice writing multi-branch decision rules from a specification.",
      say: "Test your solution with `age = 8`, `age = 15`, `age = 30` (with `is_student = False`), and `age = 70`.",
      ask: "Why should `age < 12` come before `age <= 18`?",
      watchOut: "Remind students to test edge cases like `age = 12` and `age = 65`.",
    },
  },

  /* ==================== CHAPTER 05: LOOPS AND ITERATION ==================== */
  {
    id: "ch05-intro",
    moduleId: "ch05",
    layout: "module-intro",
    badge: "Chapter 05 · Overview",
    title: "5. Loops and Iteration",
    lead: "Automate repetitive tasks cleanly using `for` loops, `while` loops, `range()`, `break`, `continue`, and nested loops.",
    moduleIntro: {
      goal: "Repeat actions over ranges and sequences, control loop flow with `break` and `continue`, and build nested iteration patterns.",
      whyItMatters: "Computers shine at doing repetitive work thousands of times without getting tired — loops unlock that power.",
      definitions: [
        {
          term: "for Loop",
          badge: "Definite",
          meaning: "Repeats once for each item in a sequence or `range()`.",
          exampleHint: "for i in range(5):",
          tone: "blue",
        },
        {
          term: "while Loop",
          badge: "Conditional",
          meaning: "Repeats as long as a boolean condition remains `True`.",
          exampleHint: "while count > 0:",
          tone: "amber",
        },
        {
          term: "range()",
          badge: "Sequence",
          meaning: "Generates a sequence of integers: `range(start, stop, step)` (`stop` is excluded).",
          exampleHint: "range(1, 6) → 1, 2, 3, 4, 5",
          tone: "emerald",
        },
        {
          term: "break / continue",
          badge: "Control",
          meaning: "`break` exits the loop immediately; `continue` skips to the next iteration.",
          exampleHint: "if found: break",
          tone: "purple",
        },
      ],
      lessons: [
        { part: "5.1", title: "Introduction to Loops" },
        { part: "5.2", title: "for Loop" },
        { part: "5.3", title: "while Loop" },
        { part: "5.4", title: "range() Function" },
        { part: "5.5", title: "break and continue Statements" },
        { part: "5.6", title: "Nested Loops" },
        { part: "5.7", title: "Looping Through Sequences" },
        { part: "5.8", title: "Practical Exercises" },
      ],
    },
    notes: {
      duration: "2 min",
      goal: "Preview Chapter 5's loop concepts.",
      say: "Whenever you find yourself copy-pasting similar lines of code, a loop is the cleaner answer.",
      ask: "When would you pick a `for` loop over a `while` loop?",
      watchOut: "Always remind students to avoid infinite `while` loops by updating the condition variable.",
    },
  },
  {
    id: "ch05-1-intro-loops",
    moduleId: "ch05",
    layout: "compare",
    badge: "Chapter 05 · 5.1",
    title: "5.1 Introduction to Loops",
    lead: "Loops replace copy-pasted instructions with a single reusable block that runs as many times as needed.",
    columns: [
      {
        title: "Without a Loop",
        tone: "red",
        rule: "Repetitive & Fragile",
        example: `print("Lesson 1")
print("Lesson 2")
print("Lesson 3")
print("Lesson 4")
print("Lesson 5")`,
        desc: "Hard to maintain — imagine needing 500 lines instead of 5!",
      },
      {
        title: "With a Loop",
        tone: "emerald",
        rule: "DRY & Scalable",
        example: `for num in range(1, 6):
    print(f"Lesson {num}")`,
        desc: "2 lines work for 5 items or 50,000 items with zero duplication.",
      },
    ],
    codeBlock: {
      title: "5.1 · why_loops.py",
      code: `for day in range(1, 6):
    print(f"Day {day}: Practice Python for 30 mins")`,
    },
    notes: {
      duration: "3 min",
      goal: "Motivate loops by contrasting manual repetition vs iteration.",
      say: "DRY stands for 'Don't Repeat Yourself' — loops are our #1 tool for clean DRY code.",
      ask: "What do you change to print 10 days instead of 5?",
      watchOut: "Highlight that `range(1, 6)` stops at 5, not 6.",
    },
  },
  {
    id: "ch05-2-for-loop",
    moduleId: "ch05",
    layout: "step-tracer",
    badge: "Chapter 05 · 5.2",
    title: "5.2 for Loop",
    lead: "A `for` loop steps through each item one by one, assigning it to a loop variable and running the indented body.",
    rules: [
      {
        label: "Loop Variable",
        text: "Give it a meaningful singular name: `for price in prices:` or `for char in word:`.",
      },
      {
        label: "Accumulator Pattern",
        text: "Start `total = 0` before the loop, then add each item with `total += price`.",
      },
      {
        label: "After the Loop",
        text: "Unindented lines run once after all iterations finish.",
      },
    ],
    tracer: {
      title: "5.2 · for_accumulator.py",
      code: `prices = [10, 25, 15]
total = 0

for price in prices:
    total += price

print("Total:", total)`,
    },
    notes: {
      duration: "4 min",
      goal: "Trace how `price` and `total` change on every iteration.",
      say: "Click Step to watch `total` grow: 0 → 10 → 35 → 50.",
      ask: "What happens if `total = 0` were accidentally placed *inside* the loop?",
      watchOut: "Resetting the accumulator inside the loop is a classic beginner bug.",
    },
  },
  {
    id: "ch05-3-while-loop",
    moduleId: "ch05",
    layout: "step-tracer",
    badge: "Chapter 05 · 5.3",
    title: "5.3 while Loop",
    lead: "A `while` loop repeats its body as long as a condition is `True`. Use it when you don't know the exact count up front.",
    rules: [
      {
        label: "1. Initialize",
        text: "Create a state variable before the loop (e.g., `countdown = 3`).",
      },
      {
        label: "2. Test Condition",
        text: "Python checks `countdown > 0` before every iteration.",
      },
      {
        label: "3. Update State",
        text: "Always change the variable inside the loop (`countdown -= 1`) so it eventually stops!",
      },
    ],
    tracer: {
      title: "5.3 · while_countdown.py",
      code: `countdown = 3

while countdown > 0:
    print("T-minus", countdown)
    countdown -= 1

print("Liftoff!")`,
    },
    notes: {
      duration: "4 min",
      goal: "Teach the 3 parts of a safe `while` loop: initialize, condition, update.",
      say: "Without `countdown -= 1`, `countdown > 0` would stay True forever — an infinite loop!",
      ask: "What is `countdown` equal to when `'Liftoff!'` prints?",
      watchOut: "Our playground has infinite-loop protection, which you can demonstrate safely.",
    },
  },
  {
    id: "ch05-4-range-function",
    moduleId: "ch05",
    layout: "type-cards",
    badge: "Chapter 05 · 5.4",
    title: "5.4 range() Function",
    lead: "`range()` produces integer sequences on demand in three flexible forms. Remember: `stop` is always excluded!",
    cards: [
      {
        pill: "range(stop)",
        accent: "blue",
        example: "list(range(5))\n# [0, 1, 2, 3, 4]",
        desc: "Starts at `0` and counts up to `stop - 1`.",
        tip: "Runs exactly `stop` times.",
      },
      {
        pill: "range(start, stop)",
        accent: "emerald",
        example: "list(range(1, 6))\n# [1, 2, 3, 4, 5]",
        desc: "Starts at `start` (included) and ends before `stop` (excluded).",
        tip: "Great for 1-based numbering.",
      },
      {
        pill: "range(start, stop, step)",
        accent: "amber",
        example: "list(range(0, 11, 2))\n# [0, 2, 4, 6, 8, 10]",
        desc: "Counts by `step` increments (even numbers, multiples, etc.).",
        tip: "Step must be a non-zero integer.",
      },
      {
        pill: "Counting Down",
        accent: "purple",
        example: "list(range(5, 0, -1))\n# [5, 4, 3, 2, 1]",
        desc: "Use a negative step to count backwards.",
        tip: "Make sure `start > stop` when stepping backwards.",
      },
    ],
    codeBlock: {
      title: "5.4 · range_demo.py",
      code: `print("0..4:", list(range(5)))
print("1..5:", list(range(1, 6)))
print("Evens:", list(range(2, 11, 2)))
print("Reverse:", list(range(5, 0, -1)))`,
    },
    notes: {
      duration: "3 min",
      goal: "Cover all 3 `range()` signatures plus negative step.",
      say: "Wrapping `range(...)` in `list(...)` lets us inspect every number it generates.",
      ask: "How would you generate `[10, 20, 30, 40, 50]` using `range()`?",
      watchOut: "Reinforce that the `stop` value is never included.",
    },
  },
  {
    id: "ch05-5-break-continue",
    moduleId: "ch05",
    layout: "compare",
    badge: "Chapter 05 · 5.5",
    title: "5.5 break and continue Statements",
    lead: "Fine-tune loop execution: `break` stops the loop early, while `continue` skips just the current turn.",
    columns: [
      {
        title: "break — Exit Loop",
        tone: "red",
        rule: "Stop Immediately",
        example: `for n in range(1, 10):
    if n == 4:
        break
    print(n)
# Prints: 1, 2, 3`,
        desc: "Ideal when you've found the item you were searching for.",
      },
      {
        title: "continue — Skip Turn",
        tone: "blue",
        rule: "Next Iteration",
        example: `for n in range(1, 6):
    if n == 3:
        continue
    print(n)
# Prints: 1, 2, 4, 5`,
        desc: "Skips the rest of the body for this item and moves to the next one.",
      },
    ],
    codeBlock: {
      title: "5.5 · break_continue.py",
      code: `scores = [85, -1, 92, 0, 78]

for s in scores:
    if s < 0:
        continue  # skip invalid negative score
    if s == 0:
        print("Found zero — stopping early!")
        break
    print("Valid score:", s)`,
    },
    notes: {
      duration: "4 min",
      goal: "Contrast `break` vs `continue` clearly.",
      say: "Think of `break` as leaving the cinema early, and `continue` as skipping one song in a playlist.",
      ask: "Why didn't `78` get printed in the example?",
      watchOut: "In `while` loops, make sure the counter updates before `continue` to avoid infinite loops.",
    },
  },
  {
    id: "ch05-6-nested-loops",
    moduleId: "ch05",
    layout: "split-code",
    badge: "Chapter 05 · 5.6",
    title: "5.6 Nested Loops",
    lead: "A loop inside another loop runs the entire inner loop once for every single iteration of the outer loop.",
    points: [
      {
        tag: "Outer × Inner",
        title: "Total Iterations Multiply",
        desc: "An outer loop of 3 × an inner loop of 4 runs the inner body `12` times.",
      },
      {
        tag: "Use Cases",
        title: "Grids, Tables & Pairs",
        desc: "Perfect for multiplication tables, coordinate grids, and comparing pairs of items.",
      },
      {
        tag: "Variable Names",
        title: "Use Distinct Names",
        desc: "Use `row` and `col` (or `i` and `j`) — never reuse the same variable name in both loops.",
      },
    ],
    codeBlock: {
      title: "5.6 · nested_loops.py",
      code: `for row in range(1, 4):
    line = ""
    for col in range(1, 4):
        line += f"{row * col:3d} "
    print(f"Row {row}: {line}")`,
    },
    notes: {
      duration: "4 min",
      goal: "Explain outer vs inner loop execution order.",
      say: "For `row = 1`, `col` finishes 1, 2, 3 completely before `row` moves to 2.",
      ask: "How many times does `row * col` execute in a 3×3 grid?",
      watchOut: "Warn against reusing `i` for both outer and inner loops.",
    },
  },
  {
    id: "ch05-7-looping-sequences",
    moduleId: "ch05",
    layout: "split-code",
    badge: "Chapter 05 · 5.7",
    title: "5.7 Looping Through Sequences",
    lead: "Iterate cleanly over strings, lists, and tuples — and use `enumerate()` when you also need the index number.",
    points: [
      {
        tag: "Strings",
        title: "Character by Character",
        desc: '`for ch in "Python":` visits each character in order.',
      },
      {
        tag: "enumerate()",
        title: "Index + Value Together",
        desc: "`for idx, name in enumerate(names, 1):` gives you clean 1-based numbering.",
      },
      {
        tag: "zip()",
        title: "Walk Two Lists Side-by-Side",
        desc: "`for student, score in zip(names, scores):` pairs up matching elements.",
      },
    ],
    codeBlock: {
      title: "5.7 · sequence_loops.py",
      code: `students = ["Dara", "Mina", "Sokha"]
scores = [92, 85, 79]

for rank, name in enumerate(students, 1):
    print(f"#{rank}: {name}")

for name, score in zip(students, scores):
    print(f"{name} — {score} pts")`,
    },
    notes: {
      duration: "4 min",
      goal: "Introduce Pythonic iteration with `enumerate()` and `zip()`.",
      say: "In Python, you rarely need `range(len(items))` — `enumerate()` is cleaner and less error-prone.",
      ask: "What does the `, 1` argument in `enumerate(..., 1)` do?",
      watchOut: "Explain tuple unpacking `(name, score)` briefly.",
    },
  },
  {
    id: "ch05-8-practical-exercises",
    moduleId: "ch05",
    layout: "exercise",
    badge: "Chapter 05 · 5.8 · Exercise",
    title: "5.8 Practical Exercises: Multiplication Table & Even Sum",
    lead: "Use `for` and `range()` to print the 5× table (1 to 5) and sum all even numbers from 1 to 10.",
    task: "Print `5 x 1 = 5` through `5 x 5 = 25`, then compute and print `Sum of evens (1-10): 30`.",
    expectedOutput: "5 x 1 = 5\n5 x 2 = 10\n5 x 3 = 15\n5 x 4 = 20\n5 x 5 = 25\nSum of evens (1-10): 30",
    starterCode: `# Part 1: Print 5 x 1 through 5 x 5
for i in range(1, 6):
    pass  # replace with print(...)

# Part 2: Sum even numbers from 1 to 10
even_sum = 0
for n in range(1, 11):
    pass  # add n if n % 2 == 0

print("Sum of evens (1-10):", even_sum)`,
    hint: "In Part 1: `print(f\"5 x {i} = {5 * i}\")`. In Part 2: `if n % 2 == 0: even_sum += n`.",
    solutionCode: `for i in range(1, 6):
    print(f"5 x {i} = {5 * i}")

even_sum = 0
for n in range(1, 11):
    if n % 2 == 0:
        even_sum += n

print("Sum of evens (1-10):", even_sum)`,
    notes: {
      duration: "5 min",
      goal: "Reinforce `for`, `range()`, `if` inside loops, and accumulator variables.",
      say: "Notice how Part 2 combines Chapter 4 (`if`) and Chapter 5 (`for`) together!",
      ask: "Could you write Part 2 using `range(2, 11, 2)` without an `if`?",
      watchOut: "Watch for `range(1, 10)` stopping at 9 instead of 10.",
    },
  },

  /* ==================== CHAPTER 06: PYTHON DATA STRUCTURES ==================== */
  {
    id: "ch06-intro",
    moduleId: "ch06",
    layout: "module-intro",
    badge: "Chapter 06 · Overview",
    title: "6. Python Data Structures",
    lead: "Organize collections of data effectively using Lists, Tuples, Sets, Dictionaries, iteration patterns, and List Comprehensions.",
    moduleIntro: {
      goal: "Choose the right built-in data structure for any problem and transform collections cleanly with methods, slicing, and comprehensions.",
      whyItMatters: "Real applications manage thousands of records — picking the right structure makes code faster, shorter, and clearer.",
      definitions: [
        {
          term: "List [ ]",
          badge: "Ordered · Mutable",
          meaning: "An ordered, changeable sequence that allows duplicate items.",
          exampleHint: '["apple", "mango", "apple"]',
          tone: "blue",
        },
        {
          term: "Tuple ( )",
          badge: "Ordered · Immutable",
          meaning: "An ordered sequence that cannot be modified after creation — great for fixed records.",
          exampleHint: "(11.55, 104.92)",
          tone: "purple",
        },
        {
          term: "Set { }",
          badge: "Unique · Unordered",
          meaning: "A collection of unique values with fast membership checks and math set operations.",
          exampleHint: '{"python", "sql"}',
          tone: "amber",
        },
        {
          term: "Dict {k: v}",
          badge: "Key → Value",
          meaning: "Maps unique keys to values for instant lookups by name.",
          exampleHint: '{"name": "Dara", "gpa": 3.8}',
          tone: "emerald",
        },
      ],
      lessons: [
        { part: "6.1", title: "Introduction to Data Structures" },
        { part: "6.2", title: "Lists and List Operations" },
        { part: "6.3", title: "List Indexing and Slicing" },
        { part: "6.4", title: "Tuples and Tuple Operations" },
        { part: "6.5", title: "Sets and Set Operations" },
        { part: "6.6", title: "Dictionaries and Dictionary Operations" },
        { part: "6.7", title: "Iterating Through Data Structures" },
        { part: "6.8", title: "List Comprehensions" },
        { part: "6.9", title: "Practical Exercises" },
      ],
    },
    notes: {
      duration: "2 min",
      goal: "Compare Python's 4 core collections at a glance.",
      say: "Keep these four bracket shapes in mind: `[]` list, `()` tuple, `{}` set, `{k: v}` dict.",
      ask: "Which structure would you use to remove duplicate emails? (Set!)",
      watchOut: "Remind students `{}` creates an empty dict, while `set()` creates an empty set.",
    },
  },
  {
    id: "ch06-1-intro-structures",
    moduleId: "ch06",
    layout: "type-cards",
    badge: "Chapter 06 · 6.1",
    title: "6.1 Introduction to Data Structures",
    lead: "Data structures organize multiple values in one variable. Pick the structure that matches whether you need order, mutability, uniqueness, or named keys.",
    cards: [
      {
        pill: "list  [ ]",
        accent: "blue",
        example: 'tasks = ["Code", "Test"]',
        desc: "Ordered, changeable, allows duplicates.",
        tip: "Your everyday default for sequences of items.",
      },
      {
        pill: "tuple  ( )",
        accent: "purple",
        example: 'point = (10, 20)',
        desc: "Ordered, immutable (read-only), allows duplicates.",
        tip: "Use for fixed coordinates, RGB colors, or constants.",
      },
      {
        pill: "set  { }",
        accent: "amber",
        example: 'tags = {"py", "ai"}',
        desc: "Unordered, changeable, NO duplicates allowed.",
        tip: "Instant deduplication and membership checks.",
      },
      {
        pill: "dict  {k: v}",
        accent: "emerald",
        example: 'user = {"id": 1, "name": "Dara"}',
        desc: "Key-value pairs, changeable, unique keys.",
        tip: "Best for structured records and fast lookups.",
      },
    ],
    notes: {
      duration: "3 min",
      goal: "Give a clear mental decision matrix for choosing list vs tuple vs set vs dict.",
      say: "Memorize the 4 trade-offs: ordered? mutable? unique? keyed?",
      ask: "Which structure fits a phonebook mapping names to phone numbers?",
      watchOut: "Students often overuse lists for everything — highlight when dicts and sets shine.",
    },
  },
  {
    id: "ch06-2-lists-operations",
    moduleId: "ch06",
    layout: "split-code",
    badge: "Chapter 06 · 6.2",
    title: "6.2 Lists and List Operations",
    lead: "Lists are mutable sequences. Add, remove, sort, and measure items using built-in list methods.",
    points: [
      {
        tag: "Add Items",
        title: "`.append()` & `.insert()`",
        desc: "`.append(x)` adds to the end; `.insert(i, x)` inserts at a specific index.",
      },
      {
        tag: "Remove Items",
        title: "`.remove()` & `.pop()`",
        desc: "`.remove(val)` deletes the first matching value; `.pop()` removes and returns the last item.",
      },
      {
        tag: "Sort & Inspect",
        title: "`.sort()`, `len()`, `in`",
        desc: "`.sort()` sorts in place; `len(lst)` counts items; `x in lst` checks membership.",
      },
    ],
    codeBlock: {
      title: "6.2 · list_operations.py",
      code: `fruits = ["mango", "apple"]
fruits.append("banana")
fruits.insert(1, "orange")
print("After adds:", fruits)

removed = fruits.pop()
fruits.sort()
print("Popped:", removed)
print("Sorted:", fruits, "| Count:", len(fruits))`,
    },
    notes: {
      duration: "4 min",
      goal: "Practice core list mutating methods.",
      say: "Notice `.append()` and `.sort()` modify the list directly and return `None`.",
      ask: "What happens if you do `fruits = fruits.sort()`? (Bug: `fruits` becomes `None`!)",
      watchOut: "Calling `x = my_list.append(...)` is a very common beginner mistake.",
    },
  },
  {
    id: "ch06-3-list-indexing-slicing",
    moduleId: "ch06",
    layout: "visual-collection",
    badge: "Chapter 06 · 6.3",
    title: "6.3 List Indexing and Slicing",
    lead: "Access single items with `list[index]` (0-based or negative from the end) and sub-lists with `list[start:stop:step]`.",
    collectionVisual: {
      kind: "list",
      varName: "langs",
      items: [
        { value: '"Python"', pos: "0", neg: "-4" },
        { value: '"SQL"', pos: "1", neg: "-3" },
        { value: '"JS"', pos: "2", neg: "-2" },
        { value: '"Go"', pos: "3", neg: "-1" },
      ],
      caption: "Click any box to see both its positive index (left-to-right) and negative index (right-to-left). Slicing `langs[1:3]` returns `['SQL', 'JS']`.",
    },
    codeBlock: {
      title: "6.3 · indexing_slicing.py",
      code: `langs = ["Python", "SQL", "JS", "Go", "Rust"]

print("First:", langs[0], "| Last:", langs[-1])
print("Middle [1:4]:", langs[1:4])
print("First 3 [:3]:", langs[:3])
print("Reversed [::-1]:", langs[::-1])`,
    },
    notes: {
      duration: "4 min",
      goal: "Master 0-based indexing, negative indexing, and `[start:stop:step]` slicing.",
      say: "Just like `range()`, slicing includes `start` and excludes `stop`.",
      ask: "What does `langs[-2:]` return?",
      watchOut: "Indexing past the end raises `IndexError`, while slicing safely clips to the end.",
    },
  },
  {
    id: "ch06-4-tuples",
    moduleId: "ch06",
    layout: "split-code",
    badge: "Chapter 06 · 6.4",
    title: "6.4 Tuples and Tuple Operations",
    lead: "Tuples are ordered like lists, but immutable — once created, their items cannot be changed, added, or removed.",
    points: [
      {
        tag: "Immutable",
        title: "Safe Fixed Records",
        desc: "Great for coordinates `(lat, lng)`, RGB colors, and returning multiple values from functions.",
      },
      {
        tag: "Unpacking",
        title: "Assign Multiple Variables",
        desc: "`x, y = (10, 20)` unpacks tuple items cleanly in a single line.",
      },
      {
        tag: "1-Item Tuple",
        title: "Trailing Comma",
        desc: "A single-item tuple needs a comma: `(42,)`, otherwise `(42)` is just an `int`.",
      },
    ],
    codeBlock: {
      title: "6.4 · tuples.py",
      code: `location = (11.5564, 104.9282)
lat, lng = location  # tuple unpacking

print(f"Phnom Penh → Lat: {lat}, Lng: {lng}")
print("Count of 11.5564:", location.count(11.5564))
print("Length:", len(location))`,
    },
    notes: {
      duration: "3 min",
      goal: "Teach tuple immutability, unpacking, and common tuple operations.",
      say: "Try adding `location[0] = 0` to see Python's `TypeError` protecting immutable data.",
      ask: "Why is unpacking `lat, lng = location` cleaner than `location[0]` and `location[1]`?",
      watchOut: "Mention the single-element trailing comma gotcha `(5,)`.",
    },
  },
  {
    id: "ch06-5-sets",
    moduleId: "ch06",
    layout: "split-code",
    badge: "Chapter 06 · 6.5",
    title: "6.5 Sets and Set Operations",
    lead: "Sets automatically eliminate duplicates and support fast mathematical operations: union (`|`), intersection (`&`), and difference (`-`).",
    points: [
      {
        tag: "Unique Items",
        title: "Auto-Deduplication",
        desc: "`set([1, 2, 2, 3])` immediately gives `{1, 2, 3}`.",
      },
      {
        tag: "Set Math",
        title: "Union, Intersection, Difference",
        desc: "`a | b` (all), `a & b` (shared), `a - b` (only in `a`).",
      },
      {
        tag: "Mutating",
        title: "`.add()` & `.discard()`",
        desc: "Add new unique items with `.add(x)` and safely remove with `.discard(x)`.",
      },
    ],
    codeBlock: {
      title: "6.5 · sets_demo.py",
      code: `python_class = {"Dara", "Mina", "Sokha"}
sql_class = {"Mina", "Vanna", "Sokha"}

print("Both classes:", python_class.intersection(sql_class))
print("Either class:", python_class.union(sql_class))
print("Only Python:", python_class.difference(sql_class))`,
    },
    notes: {
      duration: "4 min",
      goal: "Show deduplication and set algebra (`|`, `&`, `-`).",
      say: "Set intersection `&` finds common elements in 1 line instead of nested loops!",
      ask: "Can you index a set with `python_class[0]`? (No — sets are unordered!)",
      watchOut: "Remind students to use `set()` for an empty set, never `{}`.",
    },
  },
  {
    id: "ch06-6-dictionaries",
    moduleId: "ch06",
    layout: "visual-collection",
    badge: "Chapter 06 · 6.6",
    title: "6.6 Dictionaries and Dictionary Operations",
    lead: "Dictionaries store `key: value` pairs so you can look up, add, update, or remove data by meaningful names.",
    collectionVisual: {
      kind: "dict",
      varName: "student",
      pairs: [
        { key: '"name"', value: '"Mina"', type: "str" },
        { key: '"age"', value: "21", type: "int" },
        { key: '"gpa"', value: "3.85", type: "float" },
        { key: '"active"', value: "True", type: "bool" },
      ],
      caption: "Click any row to inspect how `student[key]` retrieves its value. Use `.get(key, default)` to avoid `KeyError` on missing keys.",
    },
    codeBlock: {
      title: "6.6 · dict_operations.py",
      code: `student = {"name": "Mina", "age": 21, "gpa": 3.85}

student["gpa"] = 3.92          # update value
student["major"] = "CS"        # add new key
email = student.get("email", "Not provided")

print("Student:", student)
print("Email:", email)`,
    },
    notes: {
      duration: "4 min",
      goal: "Cover creating, reading, updating, adding keys, and `.get()`.",
      say: "`.get('email', 'Not provided')` is much safer than `student['email']` when a key might be missing.",
      ask: "What error occurs if you access `student['phone']` directly?",
      watchOut: "Keys must be unique and immutable (usually strings or numbers).",
    },
  },
  {
    id: "ch06-7-iterating-structures",
    moduleId: "ch06",
    layout: "split-code",
    badge: "Chapter 06 · 6.7",
    title: "6.7 Iterating Through Data Structures",
    lead: "Loop directly over lists, tuples, and sets — and use `.keys()`, `.values()`, or `.items()` to loop cleanly over dictionaries.",
    points: [
      {
        tag: ".items()",
        title: "Keys & Values Together",
        desc: "`for k, v in menu.items():` is the cleanest way to process dictionary entries.",
      },
      {
        tag: "Filtering",
        title: "Combine Loops + `if`",
        desc: "Select only items matching a condition while iterating.",
      },
      {
        tag: "Nested Data",
        title: "List of Dictionaries",
        desc: "The most common real-world JSON/API shape: a list where each element is a `dict`.",
      },
    ],
    codeBlock: {
      title: "6.7 · iterate_structures.py",
      code: `menu = {"Latte": 3.50, "Tea": 2.00, "Mocha": 4.25}

print("--- Affordable Drinks (<= $3.50) ---")
for drink, price in menu.items():
    if price <= 3.50:
        print(f"{drink}: \${price:.2f}")`,
    },
    notes: {
      duration: "4 min",
      goal: "Demonstrate `.items()` iteration and filtering over dictionaries.",
      say: "Looping directly over a dict (`for x in menu:`) yields keys only; `.items()` gives both key and value.",
      ask: "How would you sum all prices in `menu`? (`sum(menu.values())`!)",
      watchOut: "Don't modify a dictionary's size while looping over it.",
    },
  },
  {
    id: "ch06-8-list-comprehensions",
    moduleId: "ch06",
    layout: "compare",
    badge: "Chapter 06 · 6.8",
    title: "6.8 List Comprehensions",
    lead: "List comprehensions build a new list in one readable expression: `[expression for item in iterable if condition]`.",
    columns: [
      {
        title: "Classic for Loop",
        tone: "amber",
        rule: "4 Lines",
        example: `nums = [1, 2, 3, 4, 5, 6]
evens_sq = []
for n in nums:
    if n % 2 == 0:
        evens_sq.append(n * n)`,
        desc: "Works well, especially when loop logic is complex.",
      },
      {
        title: "List Comprehension",
        tone: "emerald",
        rule: "1 Pythonic Line",
        example: `nums = [1, 2, 3, 4, 5, 6]
evens_sq = [n * n for n in nums if n % 2 == 0]`,
        desc: "Concise, readable, and idiomatic Python for simple map + filter steps.",
      },
    ],
    codeBlock: {
      title: "6.8 · list_comprehensions.py",
      code: `scores = [45, 82, 91, 38, 76]

passed = [s for s in scores if s >= 50]
curved = [s + 5 for s in passed]

print("Passed:", passed)
print("Curved (+5):", curved)`,
    },
    notes: {
      duration: "4 min",
      goal: "Introduce list comprehensions with optional `if` filter.",
      say: "Read a comprehension from the middle out: `for s in scores`, `if s >= 50`, collect `s`.",
      ask: "Write a comprehension that uppercases every name in `['dara', 'mina']`.",
      watchOut: "If a comprehension gets too complex, a normal `for` loop is cleaner!",
    },
  },
  {
    id: "ch06-9-practical-exercises",
    moduleId: "ch06",
    layout: "exercise",
    badge: "Chapter 06 · 6.9 · Exercise",
    title: "6.9 Practical Exercises: Café Order Summary",
    lead: "Combine a dictionary, a list, and a list comprehension to total a café order.",
    task: "Given `menu` and `order`, calculate `total` by looking up each ordered item's price in `menu`, create `unique_items` count using `set(order)`, and print the two lines shown.",
    expectedOutput: "Unique drinks: 2\nOrder total: $9.00",
    starterCode: `menu = {"Latte": 3.50, "Tea": 2.00, "Espresso": 2.50}
order = ["Latte", "Latte", "Tea"]

# 1. Count unique drinks using set()
unique_count = 0

# 2. Sum prices for every item in order
total = 0

print("Unique drinks:", unique_count)
print(f"Order total: \${total:.2f}")`,
    hint: "Use `unique_count = len(set(order))` and `total = sum([menu[item] for item in order])`.",
    solutionCode: `menu = {"Latte": 3.50, "Tea": 2.00, "Espresso": 2.50}
order = ["Latte", "Latte", "Tea"]

unique_count = len(set(order))
total = sum([menu[item] for item in order])

print("Unique drinks:", unique_count)
print(f"Order total: \${total:.2f}")`,
    notes: {
      duration: "5 min",
      goal: "Apply dicts, sets, and list comprehensions together.",
      say: "Look how cleanly `len(set(order))` and a list comprehension solve this.",
      ask: "How would you handle an ordered item that is not on the menu?",
      watchOut: "Double-check arithmetic!",
    },
  },
];
