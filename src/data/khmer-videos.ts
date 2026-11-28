export interface KhmerVideoChapter {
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
    "titleKh": "មេរៀនទី ០០៖ សេចក្ដីផ្ដើម និងការដំឡើង Python",
    "titleEn": "Module 00: Welcome, Python Setup & IDEs",
    "videoSrc": "/videos/module-00-kh.mp4",
    "vttSrc": "/videos/module-00-kh.vtt",
    "posterSrc": "/videos/module-00-kh-poster.png",
    "durationSec": 125.1,
    "durationLabel": "2:05",
    "chapters": [
      {
        "title": "១. ហេតុអ្វីរៀន Python?",
        "heading": "ស្វាគមន៍មកកាន់វគ្គសិក្សា Python Programming",
        "start": 0.0,
        "timeLabel": "0:00"
      },
      {
        "title": "២. ដំឡើងលើ Windows",
        "heading": "របៀបដំឡើង Python លើកុំព្យូទ័រ Windows 10 / 11",
        "start": 28.3,
        "timeLabel": "0:28"
      },
      {
        "title": "៣. ដំឡើងលើ macOS",
        "heading": "របៀបដំឡើង Python លើកុំព្យូទ័រ Mac (macOS)",
        "start": 54.67,
        "timeLabel": "0:54"
      },
      {
        "title": "៤. របៀបកូដដំណើរការ",
        "heading": "តើ Python ដំណើរការកូដដោយរបៀបណា?",
        "start": 79.97,
        "timeLabel": "1:19"
      },
      {
        "title": "៥. ស្គាល់ពីកម្មវិធី IDE",
        "heading": "អ្វីទៅជា IDE? (ឧបករណ៍សរសេរកូដរបស់អ្នកអភិវឌ្ឍន៍)",
        "start": 100.87,
        "timeLabel": "1:40"
      }
    ]
  },
  "basics": {
    "moduleId": "basics",
    "moduleNum": "01",
    "titleKh": "មេរៀនទី ០១៖ អថេរ ប្រភេទទិន្នន័យ និងការបង្ហាញលទ្ធផល",
    "titleEn": "Module 01: Variables, Data Types & Output",
    "videoSrc": "/videos/module-01-kh.mp4",
    "vttSrc": "/videos/module-01-kh.vtt",
    "posterSrc": "/videos/module-01-kh-poster.png",
    "durationSec": 128.3,
    "durationLabel": "2:08",
    "chapters": [
      {
        "title": "១. គោលបំណងមេរៀន",
        "heading": "មូលដ្ឋានគ្រឹះទាំង ៤ នៃការសរសេរកូដ Python",
        "start": 0.0,
        "timeLabel": "0:00"
      },
      {
        "title": "២. print() និង Comment #",
        "heading": "ការបង្ហាញលទ្ធផល print() និងការសរសេរចំណាំ (#)",
        "start": 23.92,
        "timeLabel": "0:23"
      },
      {
        "title": "៣. អថេរ (Variables)",
        "heading": "អថេរ (Variables) — ប្រអប់មានស្លាកឈ្មោះផ្ទុកទិន្នន័យ",
        "start": 47.62,
        "timeLabel": "0:47"
      },
      {
        "title": "៤. ប្រភេទទិន្នន័យទាំង ៤",
        "heading": "ប្រភេទទិន្នន័យមូលដ្ឋានទាំង ៤ (str, int, float, bool)",
        "start": 75.47,
        "timeLabel": "1:15"
      },
      {
        "title": "៥. input() និង f-string",
        "heading": "ការទទួលទិន្នន័យ input() ការបំប្លែង int() និង f-string",
        "start": 101.87,
        "timeLabel": "1:41"
      }
    ]
  },
  "logic": {
    "moduleId": "logic",
    "moduleNum": "02",
    "titleKh": "មេរៀនទី ០២៖ គណិតវិទ្យា តក្កវិទ្យា និងការសម្រេចចិត្ត",
    "titleEn": "Module 02: Math, Logic & Conditional Decisions",
    "videoSrc": "/videos/module-02-kh.mp4",
    "vttSrc": "/videos/module-02-kh.vtt",
    "posterSrc": "/videos/module-02-kh-poster.png",
    "durationSec": 119.6,
    "durationLabel": "1:59",
    "chapters": [
      {
        "title": "១. គោលបំណងមេរៀន",
        "heading": "ធ្វើឱ្យកម្មវិធីចេះគណនា និងសម្រេចចិត្តដោយឆ្លាតវៃ",
        "start": 0.0,
        "timeLabel": "0:00"
      },
      {
        "title": "២. សញ្ញាគណិតវិទ្យា",
        "heading": "ការចែកទាំង ៣ បែប (/, //, %) និងស្វ័យគុណ (**)",
        "start": 22.25,
        "timeLabel": "0:22"
      },
      {
        "title": "៣. សញ្ញាប្រៀបធៀប",
        "heading": "សញ្ញាប្រៀបធៀប (==, !=, >, <, >=, <=)",
        "start": 47.47,
        "timeLabel": "0:47"
      },
      {
        "title": "៤. តក្កវិទ្យា and / or / not",
        "heading": "ការផ្សំលក្ខខណ្ឌច្រើនដោយប្រើ and, or និង not",
        "start": 71.82,
        "timeLabel": "1:11"
      },
      {
        "title": "៥. if / elif / else",
        "heading": "ការបំបែកផ្លូវសម្រេចចិត្តដោយ if, elif និង else",
        "start": 92.52,
        "timeLabel": "1:32"
      }
    ]
  },
  "loops": {
    "moduleId": "loops",
    "moduleNum": "03",
    "titleKh": "មេរៀនទី ០៣៖ ការធ្វើការងារដដែលៗដោយស្វ័យប្រវត្តិ (Loops)",
    "titleEn": "Module 03: Loops & Automatic Repetition",
    "videoSrc": "/videos/module-03-kh.mp4",
    "vttSrc": "/videos/module-03-kh.vtt",
    "posterSrc": "/videos/module-03-kh-poster.png",
    "durationSec": 114.5,
    "durationLabel": "1:54",
    "chapters": [
      {
        "title": "១. គោលបំណងនៃ Loop",
        "heading": "ហេតុអ្វីយើងត្រូវការប្រើប្រាស់ Loop?",
        "start": 0.0,
        "timeLabel": "0:00"
      },
      {
        "title": "២. for Loop & range()",
        "heading": "ការប្រើប្រាស់ for Loop ជាមួយអនុគមន៍ range()",
        "start": 24.0,
        "timeLabel": "0:24"
      },
      {
        "title": "៣. ការបូកសរុប (Accumulator)",
        "heading": "គំរូ Accumulator — ការបូកសន្សំតម្លៃសរុបក្នុង Loop",
        "start": 47.2,
        "timeLabel": "0:47"
      },
      {
        "title": "៤. while Loop",
        "heading": "ការប្រើប្រាស់ while Loop (វិលជុំដរាបណាលក្ខខណ្ឌនៅតែពិត)",
        "start": 69.91,
        "timeLabel": "1:09"
      },
      {
        "title": "៥. break និង continue",
        "heading": "ការបញ្ជាទិសដៅ Loop ដោយប្រើ break និង continue",
        "start": 92.51,
        "timeLabel": "1:32"
      }
    ]
  },
  "collections": {
    "moduleId": "collections",
    "moduleNum": "04",
    "titleKh": "មេរៀនទី ០៤៖ បញ្ជី List និងវចនានុក្រម Dictionary",
    "titleEn": "Module 04: Lists & Dictionaries",
    "videoSrc": "/videos/module-04-kh.mp4",
    "vttSrc": "/videos/module-04-kh.vtt",
    "posterSrc": "/videos/module-04-kh-poster.png",
    "durationSec": 113.4,
    "durationLabel": "1:53",
    "chapters": [
      {
        "title": "១. គោលបំណងមេរៀន",
        "heading": "ការរៀបចំទិន្នន័យជាក្រុមដោយប្រើ List និង Dictionary",
        "start": 0.0,
        "timeLabel": "0:00"
      },
      {
        "title": "២. List & Index (0, -1)",
        "heading": "បញ្ជី List និងការអានទីតាំង Index (ផ្ដើមពីលេខ 0)",
        "start": 23.9,
        "timeLabel": "0:23"
      },
      {
        "title": "៣. Methods & Slicing",
        "heading": "ការបន្ថែម លុប កែប្រែ និងកាត់ផ្នែកនៃ List (Slicing)",
        "start": 46.56,
        "timeLabel": "0:46"
      },
      {
        "title": "៤. Dictionary {k: v}",
        "heading": "វចនានុក្រម Dictionary — រក្សាទុកទិន្នន័យជាគូ Key និង Value",
        "start": 68.28,
        "timeLabel": "1:08"
      },
      {
        "title": "៥. Loop លើ List & Dict",
        "heading": "ការប្រើ for Loop ជាមួយ List និង Dictionary (.items())",
        "start": 92.49,
        "timeLabel": "1:32"
      }
    ]
  },
  "functions": {
    "moduleId": "functions",
    "moduleNum": "05",
    "titleKh": "មេរៀនទី ០៥៖ អនុគមន៍ និងការការពារកំហុស (Functions & Errors)",
    "titleEn": "Module 05: Functions & Error Handling",
    "videoSrc": "/videos/module-05-kh.mp4",
    "vttSrc": "/videos/module-05-kh.vtt",
    "posterSrc": "/videos/module-05-kh-poster.png",
    "durationSec": 114.1,
    "durationLabel": "1:54",
    "chapters": [
      {
        "title": "១. គោលបំណងមេរៀន",
        "heading": "សរសេរកូដម្ដង ប្រើបានគ្រប់កន្លែង និងការពារកម្មវិធីមិនឱ្យគាំង",
        "start": 0.0,
        "timeLabel": "0:00"
      },
      {
        "title": "២. ការបង្កើត Function (def)",
        "heading": "ទម្រង់នៃការបង្កើត និងការហៅប្រើប្រាស់ Function (def)",
        "start": 23.06,
        "timeLabel": "0:23"
      },
      {
        "title": "៣. return ទល់នឹង print()",
        "heading": "ភាពខុសគ្នាសំខាន់រវាង return និង print()",
        "start": 44.52,
        "timeLabel": "0:44"
      },
      {
        "title": "៤. Default & Scope",
        "heading": "តម្លៃលំនាំដើម (Default Parameters) និង Local Scope",
        "start": 66.88,
        "timeLabel": "1:06"
      },
      {
        "title": "៥. try / except",
        "heading": "ការការពារកម្មវិធីមិនឱ្យគាំងដោយប្រើ try និង except",
        "start": 90.73,
        "timeLabel": "1:30"
      }
    ]
  },
  "oop": {
    "moduleId": "oop",
    "moduleNum": "06",
    "titleKh": "មេរៀនទី ០៦៖ ការសរសេរកូដបែប Object-Oriented (OOP & Classes)",
    "titleEn": "Module 06: Object-Oriented Programming (Classes & Objects)",
    "videoSrc": "/videos/module-06-kh.mp4",
    "vttSrc": "/videos/module-06-kh.vtt",
    "posterSrc": "/videos/module-06-kh-poster.png",
    "durationSec": 119.4,
    "durationLabel": "1:59",
    "chapters": [
      {
        "title": "១. គោលបំណងនៃ OOP",
        "heading": "អ្វីទៅជា Object-Oriented Programming (OOP)?",
        "start": 0.0,
        "timeLabel": "0:00"
      },
      {
        "title": "២. Class ទល់នឹង Object",
        "heading": "ភាពខុសគ្នារវាង Class (ពុម្ពគំរូ) និង Object (វត្ថុជាក់ស្ដែង)",
        "start": 23.31,
        "timeLabel": "0:23"
      },
      {
        "title": "៣. __init__ និង self",
        "heading": "អនុគមន៍ស្វ័យប្រវត្តិ __init__ និងពាក្យគន្លឹះ self",
        "start": 47.11,
        "timeLabel": "0:47"
      },
      {
        "title": "៤. Methods និង __str__",
        "heading": "សកម្មភាពរបស់វត្ថុ (Methods) និងការបង្ហាញអត្ថបទ (__str__)",
        "start": 69.58,
        "timeLabel": "1:09"
      },
      {
        "title": "៥. Inheritance & super()",
        "heading": "ការផ្ទេរមរតកកូដ (Inheritance) និងការប្រើ super()",
        "start": 91.68,
        "timeLabel": "1:31"
      }
    ]
  }
};
