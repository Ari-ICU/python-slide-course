# Python Programming — Interactive Short Course Slides

A modern, clean, interactive presentation deck for teaching and learning Python Programming, built with **Next.js**, **Tailwind CSS**, **shadcn/ui**, **Motion**, **Lucide Icons**, and an integrated zero-dependency **in-browser Python runner**.

## Features

- **35 Part-by-Part Slides across 7 Modules (`00` – `06`)**: Welcome & IDE Intro, Variables & Types, Logic & Decisions, Loops, Lists & Dicts, Functions & Error Handling, and Object-Oriented Programming (OOP), with interactive syntax breakdowns on key slides.
- **Live Editable Python Playground**: Students and teachers can edit and run Python snippets directly on the slides with syntax highlighting, line numbers, Tab indentation, and instant console output.
- **Step-by-Step Memory Tracer**: Step through code line-by-line while watching variable boxes update live in memory.
- **Interactive Checkpoints & Practice Labs**: Built-in multiple-choice quizzes with instant explanations and guided coding labs with hints and sample solutions.
- **Khmer Video Lessons Studio (`/videos` or `V`)**: Dedicated Full-HD Khmer video learning page covering all 7 modules (`00` – `06`) with chapter-segmented timeline scrubbing, searchable live Khmer transcript, Theater mode, watch progress tracking, and direct links to each module's slides and labs.
- **Python IDE Scratchpad (`/scratchpad` or `P`)**: Full in-browser Python 3 IDE (`Pyodide` CPython WebAssembly with offline fallback) featuring multi-file tabs, standard library imports, smart indentation, interactive `input()`, and a live Variables inspector.
- **Classroom Ready**: Light/Dark theme toggle (`T`), Fullscreen (`F`), Slides Overview grid (`O`), URL hash linking (`#slide-12`), and Print / Save PDF export.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Keyboard Shortcuts

- `←` / `→` / `Space`: Previous / Next slide
- `O`: Toggle Slides Overview grid
- `V`: Open the Khmer Video Lessons Studio page (`/videos`)
- `P`: Open the Python IDE Scratchpad page (`/scratchpad`)
- `T`: Toggle Light / Dark theme
- `F`: Toggle Fullscreen

## Customizing Slides

Edit modules, slide content, code demos, quizzes, and teacher notes in [`src/data/slides.ts`](./src/data/slides.ts).

## Deploying with GitHub Pages

This project includes a GitHub Actions workflow at [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml) configured for Next.js static export (`output: "export"`).

1. In your GitHub repository, open **Settings → Pages** and set **Source** to **GitHub Actions**.
2. Push to the `main` branch (or trigger the workflow manually from **Actions → Deploy to GitHub Pages**).
3. Your slides will deploy to `https://ari-icu.github.io/python-slide-course/`.
