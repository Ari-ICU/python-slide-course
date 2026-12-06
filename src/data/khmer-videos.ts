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
    "durationSec": 217.2,
    "durationLabel": "3:37",
    "chapters": [
      {
        "slideNumber": 1,
        "slideId": "welcome",
        "title": "ស្លាយ ០១៖ Python Programming",
        "heading": "ផែនទីសិក្សា ១១ ជំពូក • 11-Chapter Learning Roadmap",
        "start": 0.0,
        "timeLabel": "0:00"
      },
      {
        "slideNumber": 2,
        "slideId": "ch01-intro",
        "title": "ស្លាយ ០២៖ 1. Introduction to Python",
        "heading": "ការត្រៀមឧបករណ៍សរសេរកូដ • Developer Studio Setup",
        "start": 23.9,
        "timeLabel": "0:23"
      },
      {
        "slideNumber": 3,
        "slideId": "ch01-1-what-is-python",
        "title": "ស្លាយ ០៣៖ 1.1 What is Python?",
        "heading": "ភាសាសាមញ្ញដូចអង់គ្លេស • Plain-English Instructions",
        "start": 47.73,
        "timeLabel": "0:47"
      },
      {
        "slideNumber": 4,
        "slideId": "ch01-2-history-applications",
        "title": "ស្លាយ ០៤៖ 1.2 History and Applications of Python",
        "heading": "កម្មវិធីជីវិតពិត • AI, YouTube, Instagram & Robotics",
        "start": 72.44,
        "timeLabel": "1:12"
      },
      {
        "slideNumber": 5,
        "slideId": "ch01-3-install-python",
        "title": "ស្លាយ ០៥៖ 1.3 Installing Python",
        "heading": "ដំឡើងម៉ាស៊ីន Python • Windows PATH & macOS Terminal",
        "start": 97.74,
        "timeLabel": "1:37"
      },
      {
        "slideNumber": 6,
        "slideId": "ch01-4-setup-vscode",
        "title": "ស្លាយ ០៦៖ 1.4 Setting Up Visual Studio Code",
        "heading": "បន្ទប់ធ្វើការកូដ • VS Code Editor + Terminal",
        "start": 120.53,
        "timeLabel": "2:00"
      },
      {
        "slideNumber": 7,
        "slideId": "ch01-5-interpreter-running",
        "title": "ស្លាយ ០៧៖ 1.5 Python Interpreter and Running Python Programs",
        "heading": "រូបមន្តធ្វើម្ហូបតាមលំដាប់ • Recipe Step-by-Step Execution",
        "start": 146.83,
        "timeLabel": "2:26"
      },
      {
        "slideNumber": 8,
        "slideId": "ch01-6-first-program",
        "title": "ស្លាយ ០៨៖ 1.6 Writing the First Python Program",
        "heading": "វិក្កយបត្រលើអេក្រង់ • Screen Receipt & Welcome Message",
        "start": 171.47,
        "timeLabel": "2:51"
      },
      {
        "slideNumber": 9,
        "slideId": "ch01-7-syntax-comments",
        "title": "ស្លាយ ០៩៖ 1.7 Python Syntax and Comments",
        "heading": "ក្រដាសចំណាំក្នុងសៀវភៅ • Sticky Note vs Visible Output",
        "start": 194.32,
        "timeLabel": "3:14"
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
    "durationSec": 182.8,
    "durationLabel": "3:02",
    "chapters": [
      {
        "slideNumber": 10,
        "slideId": "ch02-intro",
        "title": "ស្លាយ ១០៖ 2. Variables and Data Types",
        "heading": "ប្រអប់មានស្លាកឈ្មោះ • Labeled Storage Boxes in Memory",
        "start": 0.0,
        "timeLabel": "0:00"
      },
      {
        "slideNumber": 11,
        "slideId": "ch02-1-variables-naming",
        "title": "ស្លាយ ១១៖ 2.1 Variables and Naming Rules",
        "heading": "ប្រអប់ផ្ទុកពិន្ទុ • Storing & Updating Score Boxes",
        "start": 22.74,
        "timeLabel": "0:22"
      },
      {
        "slideNumber": 12,
        "slideId": "ch02-2-numeric-types",
        "title": "ស្លាយ ១២៖ 2.2 Numeric Data Types (int, float)",
        "heading": "អាយុ vs តម្លៃទំនិញ • Whole Counts (int) vs Prices (float)",
        "start": 46.25,
        "timeLabel": "0:46"
      },
      {
        "slideNumber": 13,
        "slideId": "ch02-3-string-type",
        "title": "ស្លាយ ១៣៖ 2.3 String Data Type",
        "heading": "ឈ្មោះ និងសារអត្ថបទ • Names, Messages & Text Joining",
        "start": 69.0,
        "timeLabel": "1:08"
      },
      {
        "slideNumber": 14,
        "slideId": "ch02-4-boolean-type",
        "title": "ស្លាយ ១៤៖ 2.4 Boolean Data Type",
        "heading": "កុងតាក់ភ្លើង បើក/បិទ • Light Switch (True / False)",
        "start": 91.43,
        "timeLabel": "1:31"
      },
      {
        "slideNumber": 15,
        "slideId": "ch02-5-type-checking",
        "title": "ស្លាយ ១៥៖ 2.5 Type Checking",
        "heading": "ការត្រួតពិនិត្យស្លាកទំនិញ • Inspecting Value Labels",
        "start": 111.83,
        "timeLabel": "1:51"
      },
      {
        "slideNumber": 16,
        "slideId": "ch02-6-type-conversion",
        "title": "ស្លាយ ១៦៖ 2.6 Type Conversion",
        "heading": "បំប្លែងទម្រង់ទិន្នន័យ • Turning Form Text into Math Numbers",
        "start": 134.45,
        "timeLabel": "2:14"
      },
      {
        "slideNumber": 17,
        "slideId": "ch02-7-input-output",
        "title": "ស្លាយ ១៧៖ 2.7 User Input and Output",
        "heading": "ការសន្ទនាជាមួយអ្នកប្រើ • Interactive Q&A + Formatted Receipt",
        "start": 158.0,
        "timeLabel": "2:37"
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
    "durationSec": 141.5,
    "durationLabel": "2:21",
    "chapters": [
      {
        "slideNumber": 18,
        "slideId": "ch03-intro",
        "title": "ស្លាយ ១៨៖ 3. Operators and Expressions",
        "heading": "ម៉ាស៊ីនគិតលេខឆ្លាតវៃ • Smart Calculator & Rules",
        "start": 0.0,
        "timeLabel": "0:00"
      },
      {
        "slideNumber": 19,
        "slideId": "ch03-1-arithmetic",
        "title": "ស្លាយ ១៩៖ 3.1 Arithmetic Operators",
        "heading": "ចែកនំ ឬបំបែកនាទីជាម៉ោង • Splitting Minutes with // & %",
        "start": 23.36,
        "timeLabel": "0:23"
      },
      {
        "slideNumber": 20,
        "slideId": "ch03-2-assignment",
        "title": "ស្លាយ ២០៖ 3.2 Assignment Operators",
        "heading": "សន្សំកាក់ក្នុងហ្គេម • Updating Game Coins (+=, -=)",
        "start": 46.93,
        "timeLabel": "0:46"
      },
      {
        "slideNumber": 21,
        "slideId": "ch03-3-comparison",
        "title": "ស្លាយ ២១៖ 3.3 Comparison Operators",
        "heading": "ពិនិត្យពិន្ទុជាប់ប្រឡង • Checking Pass Marks (>= 60)",
        "start": 70.63,
        "timeLabel": "1:10"
      },
      {
        "slideNumber": 22,
        "slideId": "ch03-4-logical",
        "title": "ស្លាយ ២២៖ 3.4 Logical Operators",
        "heading": "ច្បាប់ចូលប្រឡង និងបញ្ចុះតម្លៃ • Multi-Rule Gatekeeper",
        "start": 94.63,
        "timeLabel": "1:34"
      },
      {
        "slideNumber": 23,
        "slideId": "ch03-5-practical-exercises",
        "title": "ស្លាយ ២៣៖ 3.5 Practical Exercises: Receipt & Discount Calculator",
        "heading": "ម៉ាស៊ីនគិតលុយហាងទំនិញ • Shop Receipt & Discount",
        "start": 118.09,
        "timeLabel": "1:58"
      }
    ]
  },
  "ch04": {
    "moduleId": "ch04",
    "moduleNum": "04",
    "titleKh": "ជំពូកទី ០៤៖ លក្ខខណ្ឌ if / elif / else (Slides 24–29)",
    "titleEn": "Chapter 04: Conditional Statements (6 Slides)",
    "videoSrc": "/videos/chapter-04-kh.mp4",
    "vttSrc": "/videos/chapter-04-kh.vtt",
    "posterSrc": "/videos/chapter-04-kh-poster.png",
    "durationSec": 133.2,
    "durationLabel": "2:13",
    "chapters": [
      {
        "slideNumber": 24,
        "slideId": "ch04-intro",
        "title": "ស្លាយ ២៤៖ 4. Conditional Statements",
        "heading": "ភ្លើងស្តុបចរាចរណ៍ • Traffic Light Branching",
        "start": 0.0,
        "timeLabel": "0:00"
      },
      {
        "slideNumber": 25,
        "slideId": "ch04-1-if-statement",
        "title": "ស្លាយ ២៥៖ 4.1 if Statement",
        "heading": "កម្មវិធីជូនដំណឹងអាកាសធាតុ • Hot Weather Alert",
        "start": 23.39,
        "timeLabel": "0:23"
      },
      {
        "slideNumber": 26,
        "slideId": "ch04-2-if-else",
        "title": "ស្លាយ ២៦៖ 4.2 if-else Statement",
        "heading": "លទ្ធផលជាប់ ឬធ្លាក់ • Pass vs Fail Two-Way Fork",
        "start": 46.79,
        "timeLabel": "0:46"
      },
      {
        "slideNumber": 27,
        "slideId": "ch04-3-if-elif-else",
        "title": "ស្លាយ ២៧៖ 4.3 if-elif-else Statement",
        "heading": "ការកំណត់និទ្ទេស A, B, C, F • Tiered Grading Ladder",
        "start": 66.44,
        "timeLabel": "1:06"
      },
      {
        "slideNumber": 28,
        "slideId": "ch04-4-nested-conditionals",
        "title": "ស្លាយ ២៨៖ 4.4 Nested Conditional Statements",
        "heading": "ការត្រួតពិនិត្យចូលប្រព័ន្ធ • Login First, Then Check Role",
        "start": 87.33,
        "timeLabel": "1:27"
      },
      {
        "slideNumber": 29,
        "slideId": "ch04-5-practical-problem",
        "title": "ស្លាយ ២៩៖ 4.5 Practical Problem Solving: Cinema Ticket Pricer",
        "heading": "តារាងតម្លៃសំបុត្ររោងកុន • Cinema Ticket Pricing",
        "start": 111.71,
        "timeLabel": "1:51"
      }
    ]
  },
  "ch05": {
    "moduleId": "ch05",
    "moduleNum": "05",
    "titleKh": "ជំពូកទី ០៥៖ រង្វិលជុំ for និង while (Slides 30–38)",
    "titleEn": "Chapter 05: Loops & Iteration (9 Slides)",
    "videoSrc": "/videos/chapter-05-kh.mp4",
    "vttSrc": "/videos/chapter-05-kh.vtt",
    "posterSrc": "/videos/chapter-05-kh-poster.png",
    "durationSec": 196.9,
    "durationLabel": "3:16",
    "chapters": [
      {
        "slideNumber": 30,
        "slideId": "ch05-intro",
        "title": "ស្លាយ ៣០៖ 5. Loops and Iteration",
        "heading": "ការងារដដែលៗស្វ័យប្រវត្តិ • Automatic Repetition Engine",
        "start": 0.0,
        "timeLabel": "0:00"
      },
      {
        "slideNumber": 31,
        "slideId": "ch05-1-intro-loops",
        "title": "ស្លាយ ៣១៖ 5.1 Introduction to Loops",
        "heading": "ឈប់ Copy-Paste កូដដដែលៗ • 2 Lines Replace 1,000 Lines",
        "start": 22.39,
        "timeLabel": "0:22"
      },
      {
        "slideNumber": 32,
        "slideId": "ch05-2-for-loop",
        "title": "ស្លាយ ៣២៖ 5.2 for Loop",
        "heading": "កូនជ្រូកសន្សំប្រាក់ • Accumulator Running Total",
        "start": 45.98,
        "timeLabel": "0:45"
      },
      {
        "slideNumber": 33,
        "slideId": "ch05-3-while-loop",
        "title": "ស្លាយ ៣៣៖ 5.3 while Loop",
        "heading": "ការរាប់ថយក្រោយបាញ់រ៉ុក្កែត • Rocket Countdown Until 0",
        "start": 68.17,
        "timeLabel": "1:08"
      },
      {
        "slideNumber": 34,
        "slideId": "ch05-4-range-function",
        "title": "ស្លាយ ៣៤៖ 5.4 range() Function",
        "heading": "លេខរៀងសំបុត្រ • Start, Stop (Excluded), and Step",
        "start": 87.71,
        "timeLabel": "1:27"
      },
      {
        "slideNumber": 35,
        "slideId": "ch05-5-break-continue",
        "title": "ស្លាយ ៣៥៖ 5.5 break and continue Statements",
        "heading": "ប៊ូតុងឈប់ vs ប៊ូតុងរំលងបទ • Stop Button vs Skip Track",
        "start": 110.28,
        "timeLabel": "1:50"
      },
      {
        "slideNumber": 36,
        "slideId": "ch05-6-nested-loops",
        "title": "ស្លាយ ៣៦៖ 5.6 Nested Loops",
        "heading": "ជួរដេក និងជួរឈរតារាង • Rows & Columns Grid / Clock",
        "start": 131.87,
        "timeLabel": "2:11"
      },
      {
        "slideNumber": 37,
        "slideId": "ch05-7-looping-sequences",
        "title": "ស្លាយ ៣៧៖ 5.7 Looping Through Sequences",
        "heading": "អានបញ្ជីឈ្មោះ + លេខរៀង • enumerate() & zip() Pairing",
        "start": 154.17,
        "timeLabel": "2:34"
      },
      {
        "slideNumber": 38,
        "slideId": "ch05-8-practical-exercises",
        "title": "ស្លាយ ៣៨៖ 5.8 Practical Exercises: Multiplication Table & Even Sum",
        "heading": "តារាងមេលេខគុណ និងផលបូកលេខគូ • Multiplication Table Lab",
        "start": 177.23,
        "timeLabel": "2:57"
      }
    ]
  },
  "ch06": {
    "moduleId": "ch06",
    "moduleNum": "06",
    "titleKh": "ជំពូកទី ០៦៖ រចនាសម្ព័ន្ធទិន្នន័យ Python (Slides 39–48)",
    "titleEn": "Chapter 06: Python Data Structures (10 Slides)",
    "videoSrc": "/videos/chapter-06-kh.mp4",
    "vttSrc": "/videos/chapter-06-kh.vtt",
    "posterSrc": "/videos/chapter-06-kh-poster.png",
    "durationSec": 225.6,
    "durationLabel": "3:45",
    "chapters": [
      {
        "slideNumber": 39,
        "slideId": "ch06-intro",
        "title": "ស្លាយ ៣៩៖ 6. Python Data Structures",
        "heading": "ឧបករណ៍ផ្ទុកទិន្នន័យ ៤ បែប • 4 Containers for Real Data",
        "start": 0.0,
        "timeLabel": "0:00"
      },
      {
        "slideNumber": 40,
        "slideId": "ch06-1-intro-structures",
        "title": "ស្លាយ ៤០៖ 6.1 Introduction to Data Structures",
        "heading": "ជ្រើសប្រអប់ឱ្យត្រូវការងារ • Picking the Right Container",
        "start": 23.62,
        "timeLabel": "0:23"
      },
      {
        "slideNumber": 41,
        "slideId": "ch06-2-lists-operations",
        "title": "ស្លាយ ៤១៖ 6.2 Lists and List Operations",
        "heading": "កន្ត្រកទិញទំនិញ • Shopping Cart (.append, .pop, .remove)",
        "start": 48.24,
        "timeLabel": "0:48"
      },
      {
        "slideNumber": 42,
        "slideId": "ch06-3-list-indexing-slicing",
        "title": "ស្លាយ ៤២៖ 6.3 List Indexing and Slicing",
        "heading": "ជួរកៅអីមានលេខរៀង 0..-1 • Positive & Negative Seat Numbers",
        "start": 69.79,
        "timeLabel": "1:09"
      },
      {
        "slideNumber": 43,
        "slideId": "ch06-4-tuples",
        "title": "ស្លាយ ៤៣៖ 6.4 Tuples and Tuple Operations",
        "heading": "កូអរដោនេផែនទី GPS • Fixed (lat, lng) Coordinates",
        "start": 90.65,
        "timeLabel": "1:30"
      },
      {
        "slideNumber": 44,
        "slideId": "ch06-5-sets",
        "title": "ស្លាយ ៤៤៖ 6.5 Sets and Set Operations",
        "heading": "លុបឈ្មោះស្ទួន & រកចំណុចរួម • Unique Tags & Venn Diagrams",
        "start": 113.7,
        "timeLabel": "1:53"
      },
      {
        "slideNumber": 45,
        "slideId": "ch06-6-dictionaries",
        "title": "ស្លាយ ៤៥៖ 6.6 Dictionaries and Dictionary Operations",
        "heading": "កាតព័ត៌មានសិស្ស • Contact Card (Key -> Value)",
        "start": 134.07,
        "timeLabel": "2:14"
      },
      {
        "slideNumber": 46,
        "slideId": "ch06-7-iterating-structures",
        "title": "ស្លាយ ៤៦៖ 6.7 Iterating Through Data Structures",
        "heading": "បោះពុម្ពតារាងពិន្ទុ • Looping Keys, Values & .items()",
        "start": 157.57,
        "timeLabel": "2:37"
      },
      {
        "slideNumber": 47,
        "slideId": "ch06-8-list-comprehensions",
        "title": "ស្លាយ ៤៧៖ 6.8 List Comprehensions",
        "heading": "បង្កើតបញ្ជីថ្មីក្នុង ១ បន្ទាត់ • Compact 1-Line List Builder",
        "start": 180.08,
        "timeLabel": "3:00"
      },
      {
        "slideNumber": 48,
        "slideId": "ch06-9-practical-exercises",
        "title": "ស្លាយ ៤៨៖ 6.9 Practical Exercises: Café Order Summary",
        "heading": "វិក្កយបត្រហាងកាហ្វេ • Café Order Total (List + Dict)",
        "start": 204.12,
        "timeLabel": "3:24"
      }
    ]
  },
  "ch07": {
    "moduleId": "ch07",
    "moduleNum": "07",
    "titleKh": "ជំពូកទី ០៧៖ អនុគមន៍ (Functions) (Slides 49–58)",
    "titleEn": "Chapter 07: Functions (10 Slides)",
    "videoSrc": "/videos/chapter-07-kh.mp4",
    "vttSrc": "/videos/chapter-07-kh.vtt",
    "posterSrc": "/videos/chapter-07-kh-poster.png",
    "durationSec": 221.8,
    "durationLabel": "3:41",
    "chapters": [
      {
        "slideNumber": 49,
        "slideId": "ch07-intro",
        "title": "ស្លាយ ៤៩៖ 7. Functions",
        "heading": "ម៉ាស៊ីនក្រឡុកផ្លែឈើ • Input -> Machine -> Return Output",
        "start": 0.0,
        "timeLabel": "0:00"
      },
      {
        "slideNumber": 50,
        "slideId": "ch07-1-intro-functions",
        "title": "ស្លាយ ៥០៖ 7.1 Introduction to Functions",
        "heading": "សរសេរម្ដង ប្រើគ្រប់កន្លែង • DRY Principle (Reusable Machine)",
        "start": 22.09,
        "timeLabel": "0:22"
      },
      {
        "slideNumber": 51,
        "slideId": "ch07-2-defining-calling",
        "title": "ស្លាយ ៥១៖ 7.2 Defining and Calling Functions",
        "heading": "កត់រូបមន្ត vs ចាប់ផ្ដើមចម្អិន • Define (def) != Call ()",
        "start": 44.56,
        "timeLabel": "0:44"
      },
      {
        "slideNumber": 52,
        "slideId": "ch07-3-parameters-arguments",
        "title": "ស្លាយ ៥២៖ 7.3 Function Parameters and Arguments",
        "heading": "ប្រអប់ទទួលធាតុចូល • Parameters (Slots) vs Arguments (Values)",
        "start": 66.55,
        "timeLabel": "1:06"
      },
      {
        "slideNumber": 53,
        "slideId": "ch07-4-return-values",
        "title": "ស្លាយ ៥៣៖ 7.4 Return Values",
        "heading": "ហុចលទ្ធផលមកប្រើបន្ត • return (Usable Value) vs print (None)",
        "start": 87.62,
        "timeLabel": "1:27"
      },
      {
        "slideNumber": 54,
        "slideId": "ch07-5-default-keyword-args",
        "title": "ស្លាយ ៥៤៖ 7.5 Default and Keyword Arguments",
        "heading": "កម្ម៉ង់កាហ្វេលំនាំដើម • Default Size & Sugar Options",
        "start": 112.48,
        "timeLabel": "1:52"
      },
      {
        "slideNumber": 55,
        "slideId": "ch07-6-variable-scope",
        "title": "ស្លាយ ៥៥៖ 7.6 Variable Scope",
        "heading": "បន្ទប់ឯកជន vs សាលធំ • Local (Private Room) vs Global",
        "start": 134.25,
        "timeLabel": "2:14"
      },
      {
        "slideNumber": 56,
        "slideId": "ch07-7-lambda-functions",
        "title": "ស្លាយ ៥៦៖ 7.7 Lambda Functions",
        "heading": "អនុគមន៍ខ្លីមួយបន្ទាត់ • Quick 1-Line Anonymous Function",
        "start": 157.41,
        "timeLabel": "2:37"
      },
      {
        "slideNumber": 57,
        "slideId": "ch07-8-recursion",
        "title": "ស្លាយ ៥៧៖ 7.8 Introduction to Recursion",
        "heading": "តុក្កតារុស្ស៊ីត្រួតគ្នា • Russian Dolls (Base Case Stops!)",
        "start": 176.81,
        "timeLabel": "2:56"
      },
      {
        "slideNumber": 58,
        "slideId": "ch07-9-practical-exercises",
        "title": "ស្លាយ ៥៨៖ 7.9 Practical Exercises: Temperature & Discount Helper",
        "heading": "ឧបករណ៍បំប្លែងសីតុណ្ហភាព និងបញ្ចុះតម្លៃ • Reusable Helpers Lab",
        "start": 201.35,
        "timeLabel": "3:21"
      }
    ]
  },
  "ch08": {
    "moduleId": "ch08",
    "moduleNum": "08",
    "titleKh": "ជំពូកទី ០៨៖ ការដំណើរការអក្សរ និង Modules (Slides 59–66)",
    "titleEn": "Chapter 08: Strings & Modules (8 Slides)",
    "videoSrc": "/videos/chapter-08-kh.mp4",
    "vttSrc": "/videos/chapter-08-kh.vtt",
    "posterSrc": "/videos/chapter-08-kh-poster.png",
    "durationSec": 183.0,
    "durationLabel": "3:02",
    "chapters": [
      {
        "slideNumber": 59,
        "slideId": "ch08-intro",
        "title": "ស្លាយ ៥៩៖ 8. String Manipulation and Modules",
        "heading": "សម្អាតអត្ថបទ & ប្រអប់ឧបករណ៍ • Text Tools & Module Toolbox",
        "start": 0.0,
        "timeLabel": "0:00"
      },
      {
        "slideNumber": 60,
        "slideId": "ch08-1-string-indexing-slicing",
        "title": "ស្លាយ ៦០៖ 8.1 String Indexing and Slicing",
        "heading": "ខ្សែអក្សរមានលេខទីតាំង • Character Tape [0..N]",
        "start": 22.28,
        "timeLabel": "0:22"
      },
      {
        "slideNumber": 61,
        "slideId": "ch08-2-string-methods",
        "title": "ស្លាយ ៦១៖ 8.2 Common String Methods",
        "heading": "សម្អាតទិន្នន័យអ្នកប្រើ • Cleaning Messy Form Text",
        "start": 46.54,
        "timeLabel": "0:46"
      },
      {
        "slideNumber": 62,
        "slideId": "ch08-3-string-formatting",
        "title": "ស្លាយ ៦២៖ 8.3 String Formatting",
        "heading": "បង្កើតសារវិក្កយបត្រស្អាត • Clean f-string Templates",
        "start": 67.34,
        "timeLabel": "1:07"
      },
      {
        "slideNumber": 63,
        "slideId": "ch08-4-intro-modules",
        "title": "ស្លាយ ៦៣៖ 8.4 Introduction to Modules",
        "heading": "ប្រអប់ឧបករណ៍ជាង • Built-in vs Custom vs pip Modules",
        "start": 88.92,
        "timeLabel": "1:28"
      },
      {
        "slideNumber": 64,
        "slideId": "ch08-5-builtin-modules",
        "title": "ស្លាយ ៦៤៖ 8.5 Built-in Python Modules",
        "heading": "គណិតវិទ្យា ចៃដន្យ និងប្រតិទិន • math, random & datetime",
        "start": 112.18,
        "timeLabel": "1:52"
      },
      {
        "slideNumber": 65,
        "slideId": "ch08-6-custom-modules",
        "title": "ស្លាយ ៦៥៖ 8.6 Creating and Importing Custom Modules",
        "heading": "បំបែកឯកសារគម្រោង • Splitting main.py & utils.py",
        "start": 134.59,
        "timeLabel": "2:14"
      },
      {
        "slideNumber": 66,
        "slideId": "ch08-7-pip-packages",
        "title": "ស្លាយ ៦៦៖ 8.7 Installing Packages with pip",
        "heading": "ហាងកម្មវិធីសម្រាប់ Python • App Store for Python (PyPI)",
        "start": 158.37,
        "timeLabel": "2:38"
      }
    ]
  },
  "ch09": {
    "moduleId": "ch09",
    "moduleNum": "09",
    "titleKh": "ជំពូកទី ០៩៖ ការគ្រប់គ្រងឯកសារ និងកំហុស (Slides 67–75)",
    "titleEn": "Chapter 09: Files & Exceptions (9 Slides)",
    "videoSrc": "/videos/chapter-09-kh.mp4",
    "vttSrc": "/videos/chapter-09-kh.vtt",
    "posterSrc": "/videos/chapter-09-kh-poster.png",
    "durationSec": 207.0,
    "durationLabel": "3:26",
    "chapters": [
      {
        "slideNumber": 67,
        "slideId": "ch09-intro",
        "title": "ស្លាយ ៦៧៖ 9. File Handling and Exception Handling",
        "heading": "រក្សាទុកឯកសារ & ខែលការពារកំហុស • Disk Files & Crash Shield",
        "start": 0.0,
        "timeLabel": "0:00"
      },
      {
        "slideNumber": 68,
        "slideId": "ch09-1-opening-closing",
        "title": "ស្លាយ ៦៨៖ 9.1 Opening and Closing Files",
        "heading": "បើកសៀវភៅអាន រួចបិទវិញស្វ័យប្រវត្តិ • Auto-Closing with open()",
        "start": 24.3,
        "timeLabel": "0:24"
      },
      {
        "slideNumber": 69,
        "slideId": "ch09-2-reading-files",
        "title": "ស្លាយ ៦៩៖ 9.2 Reading Files",
        "heading": "អានសៀវភៅទាំងមូល vs ម្ដងមួយបន្ទាត់ • Full Read vs Line-by-Line",
        "start": 47.87,
        "timeLabel": "0:47"
      },
      {
        "slideNumber": 70,
        "slideId": "ch09-3-writing-appending",
        "title": "ស្លាយ ៧០៖ 9.3 Writing and Appending Files",
        "heading": "លុបសរសេរថ្មី ('w') vs កត់បន្ថែម ('a') • Overwrite vs Append Log",
        "start": 70.81,
        "timeLabel": "1:10"
      },
      {
        "slideNumber": 71,
        "slideId": "ch09-4-working-text-files",
        "title": "ស្លាយ ៧១៖ 9.4 Working with Text Files",
        "heading": "កម្មវិធីរាប់ពាក្យ & សម្អាតកំណត់ត្រា • Text Processing Pipeline",
        "start": 94.43,
        "timeLabel": "1:34"
      },
      {
        "slideNumber": 72,
        "slideId": "ch09-5-csv-files",
        "title": "ស្លាយ ៧២៖ 9.5 Introduction to CSV Files",
        "heading": "តារាងទិន្នន័យ Excel • CSV Rows & Columns",
        "start": 116.56,
        "timeLabel": "1:56"
      },
      {
        "slideNumber": 73,
        "slideId": "ch09-6-errors-exceptions",
        "title": "ស្លាយ ៧៣៖ 9.6 Understanding Errors and Exceptions",
        "heading": "សញ្ញាព្រមានកំហុស • Reading Error Clues (Bottom-Up)",
        "start": 139.36,
        "timeLabel": "2:19"
      },
      {
        "slideNumber": 74,
        "slideId": "ch09-7-try-except-else-finally",
        "title": "ស្លាយ ៧៤៖ 9.7 try, except, else, and finally",
        "heading": "ខែលការពារកម្មវិធី • Safety Shield (try / except / finally)",
        "start": 162.85,
        "timeLabel": "2:42"
      },
      {
        "slideNumber": 75,
        "slideId": "ch09-8-raising-exceptions",
        "title": "ស្លាយ ៧៥៖ 9.8 Raising Exceptions",
        "heading": "ឆ្មាំត្រួតពិនិត្យច្បាប់ធនាគារ • Blocking Invalid Withdrawals",
        "start": 185.36,
        "timeLabel": "3:05"
      }
    ]
  },
  "ch10": {
    "moduleId": "ch10",
    "moduleNum": "10",
    "titleKh": "ជំពូកទី ១០៖ ការសរសេរកម្មវិធីបែប OOP (Slides 76–84)",
    "titleEn": "Chapter 10: Object-Oriented Programming (9 Slides)",
    "videoSrc": "/videos/chapter-10-kh.mp4",
    "vttSrc": "/videos/chapter-10-kh.vtt",
    "posterSrc": "/videos/chapter-10-kh-poster.png",
    "durationSec": 202.4,
    "durationLabel": "3:22",
    "chapters": [
      {
        "slideNumber": 76,
        "slideId": "ch10-intro",
        "title": "ស្លាយ ៧៦៖ 10. Object-Oriented Programming (OOP)",
        "heading": "ប្លង់ផ្ទះ → សង់ផ្ទះពិតច្រើនខ្នង • Blueprint & Objects (OOP)",
        "start": 0.0,
        "timeLabel": "0:00"
      },
      {
        "slideNumber": 77,
        "slideId": "ch10-1-intro-oop",
        "title": "ស្លាយ ៧៧៖ 10.1 Introduction to Object-Oriented Programming",
        "heading": "ទិន្នន័យ + សកម្មភាពរួមគ្នា • Bundling Data & Actions",
        "start": 26.7,
        "timeLabel": "0:26"
      },
      {
        "slideNumber": 78,
        "slideId": "ch10-2-classes-objects",
        "title": "ស្លាយ ៧៨៖ 10.2 Classes and Objects",
        "heading": "ពុម្ពគំរូតែមួយ វត្ថុឯករាជ្យច្រើន • 1 Class -> Many Objects",
        "start": 47.38,
        "timeLabel": "0:47"
      },
      {
        "slideNumber": 79,
        "slideId": "ch10-3-attributes-methods",
        "title": "ស្លាយ ៧៩៖ 10.3 Attributes and Methods",
        "heading": "លក្ខណៈសម្បត្តិ vs សកម្មភាព • Class vs Instance Data",
        "start": 69.41,
        "timeLabel": "1:09"
      },
      {
        "slideNumber": 80,
        "slideId": "ch10-4-constructors",
        "title": "ស្លាយ ៨០៖ 10.4 Constructors (__init__)",
        "heading": "ការបំពេញទិន្នន័យដំបូងស្វ័យប្រវត្តិ • Auto-Setup __init__ & self",
        "start": 90.91,
        "timeLabel": "1:30"
      },
      {
        "slideNumber": 81,
        "slideId": "ch10-5-encapsulation",
        "title": "ស្លាយ ៨១៖ 10.5 Encapsulation",
        "heading": "ទូដែកធនាគារ • Protecting Private Balance (_balance)",
        "start": 111.72,
        "timeLabel": "1:51"
      },
      {
        "slideNumber": 82,
        "slideId": "ch10-6-inheritance",
        "title": "ស្លាយ ៨២៖ 10.6 Inheritance",
        "heading": "កូនទទួលមរតកពីឪពុកម្ដាយ • Parent -> Child + super()",
        "start": 133.94,
        "timeLabel": "2:13"
      },
      {
        "slideNumber": 83,
        "slideId": "ch10-7-polymorphism",
        "title": "ស្លាយ ៨៣៖ 10.7 Polymorphism",
        "heading": "ពាក្យបញ្ជាតែមួយ សកម្មភាពខុសគ្នា • Same .area() for Any Shape",
        "start": 157.83,
        "timeLabel": "2:37"
      },
      {
        "slideNumber": 84,
        "slideId": "ch10-8-practical-exercises",
        "title": "ស្លាយ ៨៤៖ 10.8 Practical OOP Exercises: Build a Book Class",
        "heading": "បង្កើត Class សៀវភៅក្នុងបណ្ណាល័យ • Library Book Blueprint Lab",
        "start": 182.35,
        "timeLabel": "3:02"
      }
    ]
  },
  "ch11": {
    "moduleId": "ch11",
    "moduleNum": "11",
    "titleKh": "ជំពូកទី ១១៖ បណ្ណាល័យ Python ពេញនិយម (Slides 85–91)",
    "titleEn": "Chapter 11: Python Libraries (7 Slides)",
    "videoSrc": "/videos/chapter-11-kh.mp4",
    "vttSrc": "/videos/chapter-11-kh.vtt",
    "posterSrc": "/videos/chapter-11-kh-poster.png",
    "durationSec": 162.1,
    "durationLabel": "2:42",
    "chapters": [
      {
        "slideNumber": 85,
        "slideId": "ch11-intro",
        "title": "ស្លាយ ៨៥៖ 11. Python Libraries",
        "heading": "ប្រព័ន្ធអេកូឡូស៊ី Python • Real-World Data & Web Libraries",
        "start": 0.0,
        "timeLabel": "0:00"
      },
      {
        "slideNumber": 86,
        "slideId": "ch11-1-intro-libraries",
        "title": "ស្លាយ ៨៦៖ 11.1 Introduction to Python Libraries and Packages",
        "heading": "ទំព័រ → សៀវភៅ → បណ្ណាល័យ • Module -> Package -> Library",
        "start": 24.54,
        "timeLabel": "0:24"
      },
      {
        "slideNumber": 87,
        "slideId": "ch11-2-pip-management",
        "title": "ស្លាយ ៨៧៖ 11.2 Installing and Managing Libraries Using pip",
        "heading": "គ្រប់គ្រងគម្រោងស្អាត • venv + pip freeze > requirements.txt",
        "start": 46.71,
        "timeLabel": "0:46"
      },
      {
        "slideNumber": 88,
        "slideId": "ch11-3-builtin-libraries",
        "title": "ស្លាយ ៨៨៖ 11.3 Working with Built-in Libraries (math, random, datetime)",
        "heading": "ឧបករណ៍ស្តង់ដារភ្ជាប់មកស្រាប់ • Standard Library Power",
        "start": 72.35,
        "timeLabel": "1:12"
      },
      {
        "slideNumber": 89,
        "slideId": "ch11-4-external-requests-numpy",
        "title": "ស្លាយ ៨៩៖ 11.4 Working with External Libraries (requests, numpy)",
        "heading": "ទាញទិន្នន័យ API & គណនាល្បឿនលឿន • requests & NumPy Arrays",
        "start": 92.75,
        "timeLabel": "1:32"
      },
      {
        "slideNumber": 90,
        "slideId": "ch11-5-pandas",
        "title": "ស្លាយ ៩០៖ 11.5 Data Processing with pandas",
        "heading": "Excel ស្វ័យប្រវត្តិដោយកូដ • pandas DataFrame Tables",
        "start": 117.21,
        "timeLabel": "1:57"
      },
      {
        "slideNumber": 91,
        "slideId": "ch11-6-matplotlib",
        "title": "ស្លាយ ៩១៖ 11.6 Data Visualization with matplotlib",
        "heading": "គូរក្រាហ្វរបាយការណ៍ • Turning Numbers into Visual Charts",
        "start": 139.33,
        "timeLabel": "2:19"
      }
    ]
  }
};
