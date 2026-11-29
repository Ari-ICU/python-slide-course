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
  "intro": {
    "moduleId": "intro",
    "moduleNum": "00",
    "titleKh": "មេរៀនទី ០០៖ សេចក្ដីផ្ដើម ការដំឡើង Python និងកម្មវិធី IDE (Slides 01–05)",
    "titleEn": "Module 00: Welcome, Python Setup & IDEs (5 Slides)",
    "videoSrc": "/videos/module-00-kh.mp4",
    "vttSrc": "/videos/module-00-kh.vtt",
    "posterSrc": "/videos/module-00-kh-poster.png",
    "durationSec": 139.6,
    "durationLabel": "2:19",
    "chapters": [
      {
        "slideNumber": 1,
        "slideId": "welcome",
        "title": "ស្លាយ ០១៖ ស្វាគមន៍វគ្គ Python",
        "heading": "Python Programming Essentials — រចនាសម្ព័ន្ធមេរៀនទាំង ៧ ជំពូក",
        "start": 0.0,
        "timeLabel": "0:00"
      },
      {
        "slideNumber": 2,
        "slideId": "install-python",
        "title": "ស្លាយ ០២៖ ដំឡើង Python (Win & Mac)",
        "heading": "របៀបដំឡើង និងផ្ទៀងផ្ទាត់ Python 3 លើ Windows និង macOS",
        "start": 28.17,
        "timeLabel": "0:28"
      },
      {
        "slideNumber": 3,
        "slideId": "why-python",
        "title": "ស្លាយ ០៣៖ របៀប Python ដំណើរការកូដ",
        "heading": "ហេតុអ្វីរៀន Python និងដំណើរការកូដពីលើចុះក្រោម (Top-to-Bottom)",
        "start": 56.39,
        "timeLabel": "0:56"
      },
      {
        "slideNumber": 4,
        "slideId": "what-is-ide",
        "title": "ស្លាយ ០៤៖ ផ្នែកទាំង ៤ នៃកម្មវិធី IDE",
        "heading": "អ្វីទៅជា IDE? ស្គាល់ពី File Explorer, Editor, Run និង Terminal",
        "start": 83.98,
        "timeLabel": "1:23"
      },
      {
        "slideNumber": 5,
        "slideId": "choose-ide",
        "title": "ស្លាយ ០៥៖ កម្មវិធី IDE ពេញនិយមទាំង ៤",
        "heading": "ការជ្រើសរើស IDE៖ VS Code, Google Antigravity, PyCharm និង Jupyter",
        "start": 112.21,
        "timeLabel": "1:52"
      }
    ]
  },
  "basics": {
    "moduleId": "basics",
    "moduleNum": "01",
    "titleKh": "មេរៀនទី ០១៖ អថេរ ប្រភេទទិន្នន័យ input() និង f-strings (Slides 06–14)",
    "titleEn": "Module 01: Variables, Data Types & Output (9 Slides)",
    "videoSrc": "/videos/module-01-kh.mp4",
    "vttSrc": "/videos/module-01-kh.vtt",
    "posterSrc": "/videos/module-01-kh-poster.png",
    "durationSec": 245.0,
    "durationLabel": "4:05",
    "chapters": [
      {
        "slideNumber": 6,
        "slideId": "module-01-intro",
        "title": "ស្លាយ ០៦៖ ណែនាំជំពូកទី ០១",
        "heading": "គោលបំណង និងពាក្យគន្លឹះទាំង ៤ នៃជំពូកទី ០១ (Variables & Types)",
        "start": 0.0,
        "timeLabel": "0:00"
      },
      {
        "slideNumber": 7,
        "slideId": "first-program-case",
        "title": "ស្លាយ ០៧៖ ករណីជាក់ស្ដែង print() vs #",
        "heading": "ករណីជាក់ស្ដែង៖ ការបង្ហាញសារជូនអតិថិជន ទល់នឹងចំណាំសម្ងាត់របស់អ្នកសរសេរកូដ",
        "start": 26.71,
        "timeLabel": "0:26"
      },
      {
        "slideNumber": 8,
        "slideId": "first-program",
        "title": "ស្លាយ ០៨៖ រចនាសម្ព័ន្ធ print() និង #",
        "heading": "កម្មវិធីដំបូងរបស់អ្នក៖ ការប្រើ print() សញ្ញាក្បៀស និងសញ្ញា # Comment",
        "start": 57.2,
        "timeLabel": "0:57"
      },
      {
        "slideNumber": 9,
        "slideId": "variables-boxes",
        "title": "ស្លាយ ០៩៖ អថេរ Variables & Memory",
        "heading": "អថេរ (Variables)៖ ប្រអប់ផ្ទុកទិន្នន័យមានស្លាកឈ្មោះ និងការកែប្រែតម្លៃ",
        "start": 84.66,
        "timeLabel": "1:24"
      },
      {
        "slideNumber": 10,
        "slideId": "data-types",
        "title": "ស្លាយ ១០៖ ប្រភេទទិន្នន័យទាំង ៤",
        "heading": "ប្រភេទទិន្នន័យមូលដ្ឋានទាំង ៤៖ str, int, float និង bool",
        "start": 109.47,
        "timeLabel": "1:49"
      },
      {
        "slideNumber": 11,
        "slideId": "input-and-conversion-case",
        "title": "ស្លាយ ១១៖ ករណីជាក់ស្ដែងគណនាអាយុ",
        "heading": "ករណីជាក់ស្ដែង៖ ការគណនាអាយុចេញពីទម្រង់ចុះឈ្មោះ (Web Sign-Up Form)",
        "start": 135.64,
        "timeLabel": "2:15"
      },
      {
        "slideNumber": 12,
        "slideId": "input-and-conversion",
        "title": "ស្លាយ ១២៖ input() និងការបំប្លែងប្រភេទ",
        "heading": "ការទទួលទិន្នន័យពីអ្នកប្រើប្រាស់ input() និងការបំប្លែង int() / float()",
        "start": 163.15,
        "timeLabel": "2:43"
      },
      {
        "slideNumber": 13,
        "slideId": "f-strings",
        "title": "ស្លាយ ១៣៖ ការប្រើប្រាស់ f-strings",
        "heading": "ការរៀបចំទម្រង់លទ្ធផលឱ្យស្អាត និងងាយអានដោយប្រើ f-strings",
        "start": 188.52,
        "timeLabel": "3:08"
      },
      {
        "slideNumber": 14,
        "slideId": "exercise-1-profile",
        "title": "ស្លាយ ១៤៖ លំហាត់ទី ១ Profile Card",
        "heading": "លំហាត់អនុវត្ត៖ បង្កើតកាតព័ត៌មានសិស្ស (Student Profile Card)",
        "start": 220.74,
        "timeLabel": "3:40"
      }
    ]
  },
  "logic": {
    "moduleId": "logic",
    "moduleNum": "02",
    "titleKh": "មេរៀនទី ០២៖ គណិតវិទ្យា តក្កវិទ្យា និងការសម្រេចចិត្ត if/elif/else (Slides 15–23)",
    "titleEn": "Module 02: Math, Logic & Conditional Decisions (9 Slides)",
    "videoSrc": "/videos/module-02-kh.mp4",
    "vttSrc": "/videos/module-02-kh.vtt",
    "posterSrc": "/videos/module-02-kh-poster.png",
    "durationSec": 232.1,
    "durationLabel": "3:52",
    "chapters": [
      {
        "slideNumber": 15,
        "slideId": "module-02-intro",
        "title": "ស្លាយ ១៥៖ ណែនាំជំពូកទី ០២",
        "heading": "គោលបំណង និងគ្រឹះទាំង ៤ នៃគណិតវិទ្យា តក្កវិទ្យា និងការសម្រេចចិត្ត",
        "start": 0.0,
        "timeLabel": "0:00"
      },
      {
        "slideNumber": 16,
        "slideId": "math-operators",
        "title": "ស្លាយ ១៦៖ សញ្ញាគណិតវិទ្យា (/ // % **)",
        "heading": "សញ្ញាគណិតវិទ្យា និងភាពខុសគ្នារវាងការចែក /, //, % និងស្វ័យគុណ **",
        "start": 25.3,
        "timeLabel": "0:25"
      },
      {
        "slideNumber": 17,
        "slideId": "comparison-operators",
        "title": "ស្លាយ ១៧៖ សញ្ញាប្រៀបធៀបទាំង ៦",
        "heading": "សញ្ញាប្រៀបធៀប (==, !=, >, <, >=, <=) និងការសួរសំណួរ True/False",
        "start": 52.12,
        "timeLabel": "0:52"
      },
      {
        "slideNumber": 18,
        "slideId": "logical-operators-case",
        "title": "ស្លាយ ១៨៖ ករណីជាក់ស្ដែងច្បាប់ប្រឡង",
        "heading": "ករណីជាក់ស្ដែង៖ លក្ខខណ្ឌចូលបន្ទប់ប្រឡង និងការបញ្ចុះតម្លៃសិស្ស",
        "start": 81.81,
        "timeLabel": "1:21"
      },
      {
        "slideNumber": 19,
        "slideId": "logical-operators",
        "title": "ស្លាយ ១៩៖ តក្កវិទ្យា and, or, not",
        "heading": "ការផ្សំលក្ខខណ្ឌច្រើនបញ្ចូលគ្នាដោយប្រើ and, or និង not",
        "start": 106.69,
        "timeLabel": "1:46"
      },
      {
        "slideNumber": 20,
        "slideId": "if-elif-else-case",
        "title": "ស្លាយ ២០៖ ករណីជាក់ស្ដែងកំណត់និទ្ទេស",
        "heading": "ករណីជាក់ស្ដែង៖ ការកំណត់និទ្ទេស A, B, C តាមលំដាប់ពិន្ទុពីខ្ពស់ចុះទាប",
        "start": 129.54,
        "timeLabel": "2:09"
      },
      {
        "slideNumber": 21,
        "slideId": "if-elif-else",
        "title": "ស្លាយ ២១៖ Conditionals if / elif / else",
        "heading": "រចនាសម្ព័ន្ធ និងដំណើរការមួយបន្ទាត់ម្ដងៗនៃ if, elif និង else",
        "start": 155.27,
        "timeLabel": "2:35"
      },
      {
        "slideNumber": 22,
        "slideId": "exercise-2-ticket",
        "title": "ស្លាយ ២២៖ លំហាត់ទី ២ សំបុត្រកុន",
        "heading": "លំហាត់អនុវត្ត៖ កម្មវិធីកំណត់តម្លៃសំបុត្រកុនតាមអាយុ (Movie Ticket Pricer)",
        "start": 181.67,
        "timeLabel": "3:01"
      },
      {
        "slideNumber": 23,
        "slideId": "quiz-1",
        "title": "ស្លាយ ២៣៖ សំណួរត្រួតពិនិត្យទី ១ (Quiz #1)",
        "heading": "Checkpoint #1៖ រំលឹកចំណេះដឹងសញ្ញាចែក លំដាប់ elif និងវេយ្យាករណ៍ if",
        "start": 206.89,
        "timeLabel": "3:26"
      }
    ]
  },
  "loops": {
    "moduleId": "loops",
    "moduleNum": "03",
    "titleKh": "មេរៀនទី ០៣៖ ការធ្វើការងារដដែលៗដោយស្វ័យប្រវត្តិ Loops (Slides 24–29)",
    "titleEn": "Module 03: Loops & Automatic Repetition (6 Slides)",
    "videoSrc": "/videos/module-03-kh.mp4",
    "vttSrc": "/videos/module-03-kh.vtt",
    "posterSrc": "/videos/module-03-kh-poster.png",
    "durationSec": 149.1,
    "durationLabel": "2:29",
    "chapters": [
      {
        "slideNumber": 24,
        "slideId": "module-03-intro",
        "title": "ស្លាយ ២៤៖ ណែនាំជំពូកទី ០៣ (Loops)",
        "heading": "គោលបំណង និងពាក្យគន្លឹះទាំង ៤ នៃការធ្វើការងារដដែលៗ (Loops)",
        "start": 0.0,
        "timeLabel": "0:00"
      },
      {
        "slideNumber": 25,
        "slideId": "why-loops",
        "title": "ស្លាយ ២៥៖ ហេតុអ្វីត្រូវប្រើ Loop?",
        "heading": "ការប្រៀបធៀបកូដចម្លងដដែលៗ ទល់នឹងការប្រើ for Loop ដ៏ខ្លីស្អាត",
        "start": 26.18,
        "timeLabel": "0:26"
      },
      {
        "slideNumber": 26,
        "slideId": "for-loops-tracer",
        "title": "ស្លាយ ២៦៖ for Loop, range() & Accumulator",
        "heading": "ដំណើរការមួយជុំម្ដងៗនៃ for Loop, range() និងការបូកសន្សំតម្លៃ (Accumulator)",
        "start": 51.48,
        "timeLabel": "0:51"
      },
      {
        "slideNumber": 27,
        "slideId": "while-loops-tracer",
        "title": "ស្លាយ ២៧៖ while Loop រាប់ថយក្រោយ",
        "heading": "ការប្រើប្រាស់ while Loop៖ វិលជុំដរាបណាលក្ខខណ្ឌនៅតែពិត (True)",
        "start": 78.58,
        "timeLabel": "1:18"
      },
      {
        "slideNumber": 28,
        "slideId": "break-vs-continue",
        "title": "ស្លាយ ២៨៖ break ទល់នឹង continue",
        "heading": "ការបញ្ជាទិសដៅ Loop នៅពាក់កណ្ដាលទីដោយប្រើ break និង continue",
        "start": 102.56,
        "timeLabel": "1:42"
      },
      {
        "slideNumber": 29,
        "slideId": "practice-lab-1",
        "title": "ស្លាយ ២៩៖ អនុវត្តមេលេខគុណ (Lab #1)",
        "heading": "លំហាត់អនុវត្តទី ១៖ បង្កើតតារាងមេលេខគុណ ៧ ពី ១ ដល់ ១០ អមសញ្ញាផ្កាយ",
        "start": 126.4,
        "timeLabel": "2:06"
      }
    ]
  },
  "collections": {
    "moduleId": "collections",
    "moduleNum": "04",
    "titleKh": "មេរៀនទី ០៤៖ បញ្ជី List និងវចនានុក្រម Dictionary (Slides 30–39)",
    "titleEn": "Module 04: Lists & Dictionaries (10 Slides)",
    "videoSrc": "/videos/module-04-kh.mp4",
    "vttSrc": "/videos/module-04-kh.vtt",
    "posterSrc": "/videos/module-04-kh-poster.png",
    "durationSec": 260.4,
    "durationLabel": "4:20",
    "chapters": [
      {
        "slideNumber": 30,
        "slideId": "module-04-intro",
        "title": "ស្លាយ ៣០៖ ណែនាំជំពូកទី ០៤ (Lists & Dicts)",
        "heading": "គោលបំណង និងពាក្យគន្លឹះទាំង ៤ នៃការរៀបចំទិន្នន័យជាក្រុម (Collections)",
        "start": 0.0,
        "timeLabel": "0:00"
      },
      {
        "slideNumber": 31,
        "slideId": "lists-basics",
        "title": "ស្លាយ ៣១៖ បញ្ជី List និងទីតាំង Index",
        "heading": "ការបង្កើត List ការអានទីតាំង Index វិជ្ជមាន (0..) អវិជ្ជមាន (-1..) និងការកែតម្លៃ",
        "start": 28.81,
        "timeLabel": "0:28"
      },
      {
        "slideNumber": 32,
        "slideId": "lists-methods-slicing-case",
        "title": "ស្លាយ ៣២៖ ករណីជាក់ស្ដែងតារាងពិន្ទុហ្គេម",
        "heading": "ករណីជាក់ស្ដែង៖ ការគ្រប់គ្រងតារាងពិន្ទុខ្ពស់ក្នុងហ្គេម (Leaderboard)",
        "start": 54.28,
        "timeLabel": "0:54"
      },
      {
        "slideNumber": 33,
        "slideId": "lists-methods-slicing",
        "title": "ស្លាយ ៣៣៖ List Methods & Slicing",
        "heading": "ការប្រើ .append(), .pop(), .remove() និងការកាត់ Slicing [start:stop]",
        "start": 80.02,
        "timeLabel": "1:20"
      },
      {
        "slideNumber": 34,
        "slideId": "lists-looping-tracer",
        "title": "ស្លាយ ៣៤៖ Loop និងចម្រាញ់ទិន្នន័យក្នុង List",
        "heading": "ការប្រើ for Loop អានធាតុក្នុង List និងការចម្រាញ់ទិន្នន័យ (Filter Pattern)",
        "start": 105.82,
        "timeLabel": "1:45"
      },
      {
        "slideNumber": 35,
        "slideId": "dictionaries-basics",
        "title": "ស្លាយ ៣៥៖ Dictionary {key: value}",
        "heading": "វចនានុក្រម Dictionary៖ ការរក្សាទុក អានដោយសុវត្ថិភាព .get() និងកែប្រែ Key",
        "start": 131.5,
        "timeLabel": "2:11"
      },
      {
        "slideNumber": 36,
        "slideId": "dictionaries-looping-case",
        "title": "ស្លាយ ៣៦៖ ករណីជាក់ស្ដែងតារាងម៉ឺនុយកាហ្វេ",
        "heading": "ករណីជាក់ស្ដែង៖ ការបោះពុម្ពតារាងម៉ឺនុយហាងកាហ្វេ និងបូកសរុបតម្លៃ",
        "start": 161.12,
        "timeLabel": "2:41"
      },
      {
        "slideNumber": 37,
        "slideId": "dictionaries-looping",
        "title": "ស្លាយ ៣៧៖ Loop លើ Dict (.items())",
        "heading": "ការប្រើ for Loop ជាមួយ .keys(), .values() និង .items()",
        "start": 185.99,
        "timeLabel": "3:05"
      },
      {
        "slideNumber": 38,
        "slideId": "exercise-3-menu",
        "title": "ស្លាយ ៣៨៖ លំហាត់ទី ៣ គិតលុយហាងកាហ្វេ",
        "heading": "លំហាត់អនុវត្ត៖ គណនាវិក្កយបត្រកម្ម៉ង់ភេសជ្ជៈដោយផ្សំ List និង Dictionary",
        "start": 213.01,
        "timeLabel": "3:33"
      },
      {
        "slideNumber": 39,
        "slideId": "quiz-2",
        "title": "ស្លាយ ៣៩៖ សំណួរត្រួតពិនិត្យទី ២ (Quiz #2)",
        "heading": "Checkpoint #2៖ ផ្ទៀងផ្ទាត់ការយល់ដឹងលើ Negative Index, Slicing និង .get()",
        "start": 237.93,
        "timeLabel": "3:57"
      }
    ]
  },
  "functions": {
    "moduleId": "functions",
    "moduleNum": "05",
    "titleKh": "មេរៀនទី ០៥៖ អនុគមន៍ def និងការការពារកំហុស try/except (Slides 40–47)",
    "titleEn": "Module 05: Functions & Error Handling (8 Slides)",
    "videoSrc": "/videos/module-05-kh.mp4",
    "vttSrc": "/videos/module-05-kh.vtt",
    "posterSrc": "/videos/module-05-kh-poster.png",
    "durationSec": 212.7,
    "durationLabel": "3:32",
    "chapters": [
      {
        "slideNumber": 40,
        "slideId": "module-05-intro",
        "title": "ស្លាយ ៤០៖ ណែនាំជំពូកទី ០៥ (Functions)",
        "heading": "គោលបំណង និងពាក្យគន្លឹះទាំង ៤ នៃអនុគមន៍ (def) និងការការពារកំហុស",
        "start": 0.0,
        "timeLabel": "0:00"
      },
      {
        "slideNumber": 41,
        "slideId": "functions-intro-case",
        "title": "ស្លាយ ៤១៖ ករណីជាក់ស្ដែងបញ្ចុះតម្លៃទំនិញ",
        "heading": "ករណីជាក់ស្ដែង៖ ការគណនាបញ្ចុះតម្លៃទំនិញច្រើនមុខដោយមិនសរសេររូបមន្តซ้ำៗ",
        "start": 27.15,
        "timeLabel": "0:27"
      },
      {
        "slideNumber": 42,
        "slideId": "functions-intro",
        "title": "ស្លាយ ៤២៖ រចនាសម្ព័ន្ធ def និងការហៅប្រើ",
        "heading": "ទម្រង់នៃការបង្កើតអនុគមន៍ (def) Parameters និងការហៅប្រើប្រាស់ច្រើនដង",
        "start": 54.41,
        "timeLabel": "0:54"
      },
      {
        "slideNumber": 43,
        "slideId": "return-vs-print",
        "title": "ស្លាយ ៤៣៖ return ទល់នឹង print()",
        "heading": "អន្ទាក់ទី ១ របស់អ្នកចាប់ផ្ដើមដំបូង៖ ភាពខុសគ្នារវាង return និង print()",
        "start": 82.06,
        "timeLabel": "1:22"
      },
      {
        "slideNumber": 44,
        "slideId": "defaults-scope",
        "title": "ស្លាយ ៤៤៖ Default Args & Local Scope",
        "heading": "ការកំណត់តម្លៃលំនាំដើម (Default Arguments) និងដែនកំណត់អថេរ (Local Scope)",
        "start": 108.08,
        "timeLabel": "1:48"
      },
      {
        "slideNumber": 45,
        "slideId": "error-handling-case",
        "title": "ស្លាយ ៤៥៖ ករណីជាក់ស្ដែងការពារកម្មវិធីគាំង",
        "heading": "ករណីជាក់ស្ដែង៖ ការរក្សាម៉ាស៊ីនគិតលេខចែកឱ្យដំណើរការទោះអ្នកប្រើវាយខុស",
        "start": 135.12,
        "timeLabel": "2:15"
      },
      {
        "slideNumber": 46,
        "slideId": "error-handling",
        "title": "ស្លាយ ៤៦៖ ការប្រើ try / except ជាក់លាក់",
        "heading": "របៀបអានសារកំហុសពីក្រោមឡើងលើ និងការប្រើ try / except ចាប់កំហុសជាក់លាក់",
        "start": 162.08,
        "timeLabel": "2:42"
      },
      {
        "slideNumber": 47,
        "slideId": "practice-lab-2",
        "title": "ស្លាយ ៤៧៖ អនុវត្តបំប្លែងសីតុណ្ហភាព (Lab #2)",
        "heading": "លំហាត់អនុវត្តទី ២៖ អនុគមន៍បំប្លែងអង្សាសេ ទៅហ្វារិនហាយ ដោយសុវត្ថិភាព",
        "start": 185.11,
        "timeLabel": "3:05"
      }
    ]
  },
  "oop": {
    "moduleId": "oop",
    "moduleNum": "06",
    "titleKh": "មេរៀនទី ០៦៖ ការសរសេរកូដបែប Object-Oriented OOP & Classes (Slides 48–56)",
    "titleEn": "Module 06: Object-Oriented Programming (9 Slides)",
    "videoSrc": "/videos/module-06-kh.mp4",
    "vttSrc": "/videos/module-06-kh.vtt",
    "posterSrc": "/videos/module-06-kh-poster.png",
    "durationSec": 248.7,
    "durationLabel": "4:08",
    "chapters": [
      {
        "slideNumber": 48,
        "slideId": "module-06-intro",
        "title": "ស្លាយ ៤៨៖ ណែនាំជំពូកទី ០៦ (OOP)",
        "heading": "គោលបំណង និងគោលគំនិតទាំង ៤ នៃការសរសេរកូដបែប Object-Oriented (OOP)",
        "start": 0.0,
        "timeLabel": "0:00"
      },
      {
        "slideNumber": 49,
        "slideId": "oop-classes-objects-case",
        "title": "ស្លាយ ៤៩៖ ករណីជាក់ស្ដែងប្លង់គំរូ និងវត្ថុពិត",
        "heading": "ករណីជាក់ស្ដែង៖ ការគូសប្លង់មេតែមួយ ដើម្បីបង្កើតវត្ថុជាច្រើនដោយឯករាជ្យ",
        "start": 28.65,
        "timeLabel": "0:28"
      },
      {
        "slideNumber": 50,
        "slideId": "oop-classes-objects",
        "title": "ស្លាយ ៥០៖ ការបង្កើត Class និង Object",
        "heading": "វេយ្យាករណ៍នៃការបង្កើត class Dog និងការហៅប្រើតាមសញ្ញាចុច (Dot Notation)",
        "start": 56.08,
        "timeLabel": "0:56"
      },
      {
        "slideNumber": 51,
        "slideId": "oop-init-self",
        "title": "ស្លាយ ៥១៖ អាថ៌កំបាំងនៃ __init__ និង self",
        "heading": "ដំណើរការខាងក្នុងនៃ __init__ និង self មួយបន្ទាត់ម្ដងៗក្នុង Memory",
        "start": 81.59,
        "timeLabel": "1:21"
      },
      {
        "slideNumber": 52,
        "slideId": "oop-methods-str",
        "title": "ស្លាយ ៥២៖ Instance Methods និង __str__",
        "heading": "ការបង្កើតសកម្មភាពគណនីធនាគារ (Methods) និងទម្រង់បង្ហាញអត្ថបទ (__str__)",
        "start": 112.42,
        "timeLabel": "1:52"
      },
      {
        "slideNumber": 53,
        "slideId": "oop-inheritance-case",
        "title": "ស្លាយ ៥៣៖ ករណីជាក់ស្ដែងការផ្ទេរមរតក Class",
        "heading": "ករណីជាក់ស្ដែង៖ ការពង្រីកទម្រង់ Student ធម្មតាទៅជាសិស្សពូកែ HonorStudent",
        "start": 141.92,
        "timeLabel": "2:21"
      },
      {
        "slideNumber": 54,
        "slideId": "oop-inheritance",
        "title": "ស្លាយ ៥៤៖ Inheritance និង super()",
        "heading": "របៀបបង្កើត Child Class ដោយប្រើ (Parent) និងការហៅ super().__init__()",
        "start": 167.39,
        "timeLabel": "2:47"
      },
      {
        "slideNumber": 55,
        "slideId": "exercise-4-book",
        "title": "ស្លាយ ៥៥៖ លំហាត់ទី ៤ បង្កើត Book Class",
        "heading": "លំហាត់អនុវត្ត៖ បង្កើត Class សៀវភៅ (Book) ជាមួយ __init__, self និង __str__",
        "start": 194.65,
        "timeLabel": "3:14"
      },
      {
        "slideNumber": 56,
        "slideId": "quiz-3-oop",
        "title": "ស្លាយ ៥៦៖ សំណួរត្រួតពិនិត្យទី ៣ (OOP Quiz)",
        "heading": "Checkpoint #3៖ បញ្ចប់វគ្គសិក្សាដោយផ្ទៀងផ្ទាត់ Class, self និង Object ឯករាជ្យ",
        "start": 219.69,
        "timeLabel": "3:39"
      }
    ]
  }
};
