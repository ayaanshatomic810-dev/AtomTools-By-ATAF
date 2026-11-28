# AtomTools | ATAF

**Tools for everything.** A fast, lightweight collection of **110+ free online tools** across **14 categories**—designed to work offline with zero accounts, logins, or servers required.

## Features
- **110+ Built-in Utilities**: Instant tools across Math, Text, Writing, Converters, Time, Generators, Color, Developer, Web, School, Finance, Images, Everyday, and Fun.
- **No-Account Data Backup (`💾 Save` / `📂 Load`)**: Export your starred favorites, recent history, shopping lists, and habit trackers to a local `.json` file and restore them on any device.
- **Offline & Installable (PWA)**: Powered by a Service Worker (`sw.js`) and Web App Manifest (`manifest.json`) so the entire suite can be installed to your device and used without an internet connection.
- **Real-Time Search & Filtering**: Filter tools instantly by keyword, category, Favorites (`⭐`), or Recently Used (`🕘`).
- **Dark & Light Theme**: Built-in theme switcher (`🌙` / `☀️`) saved automatically in your browser.

## Tool Categories

| Category | Included Tools |
| :--- | :--- |
| **Math (20)** | Calculator, Scientific Calculator, Percentage, Average, Ratio Simplifier, Prime Checker, Factor Finder, Multiplication Table, Random Number, Fraction Tools, Tip, Discount, GCD/LCM, Exponent, Quadratic Solver, Pythagorean, Square Root |
| **Text (16)** | Word & Character Counter, Case Converter, Text Reverser, Space Cleaner, Find & Replace, Sorter, Duplicate Remover, Palindrome Checker, Reading Time, Word Frequency, Line Counter, Slug Generator, Reverse Words, Morse Code, NATO Alphabet |
| **Developer (15)** | CSS Minifier, JSON Formatter, Base64/URL/HTML Encoders & Decoders, Binary Converter, Regex Tester, Timestamp Converter, Hash Generator, HTML/CSS/JS Playgrounds |
| **Converters (8)** | Length, Weight, Temperature, Speed, Time, Data Size, Area, Volume |
| **Generators (8)** | Random Password, Name Picker, Coin Flipper, Dice Roller, Random Letter, UUID Generator, Emoji Picker, Username Generator |
| **Fun (7)** | Rock Paper Scissors, Magic 8 Ball, Reaction Test, Tic Tac Toe, Memory Game, Number Guessing Game, Word Scramble |
| **Color (6)** | Color Picker, HEX ↔ RGB Converters, Gradient Generator, Contrast Checker, Color Palette |
| **School (6)** | Grade Calculator, GPA Calculator, Quiz Score Calculator, Flashcard Maker, Exam Countdown, Study Planner |
| **Time (5)** | Days Between Dates, Age Calculator, Countdown Calculator, Stopwatch, Study Timer |
| **Web (5)** | URL Parser, Meta Tag Previewer, Robots.txt Creator, Sitemap XML Creator, QR Text Helper |
| **Finance (5)** | Compound Interest, Simple Interest, Loan Calculator, Savings Calculator, Unit Price Calculator |
| **Images (4)** | Image Resizer, Image to Base64, Image Compressor, Image Color Extractor |
| **Everyday (4)** | File Size Converter, BMI Calculator, Shopping List, Habit Tracker |
| **Writing (3)** | Lorem Ipsum Generator, Markdown Previewer, Sentence Formatter |

## Project Structure
```text
atomtools-ataf/
├── index.html      # Main UI layout, header controls, catalog grid, and tool workspace
├── style.css       # Responsive styling and dark/light mode themes
├── script.js       # Tool catalog, workspace engine, localStorage state, and JSON backup/restore
├── manifest.json   # Progressive Web App (PWA) metadata and app icon
├── sw.js           # Service Worker for offline caching
└── README.md       # Project documentation
```

## Technologies Used
- **HTML5**: Semantic structure with inline SVG favicon and PWA manifest linking.
- **CSS3**: Responsive grid layout and CSS class-based theming.
- **Vanilla JavaScript (ES6+)**: Zero-dependency DOM rendering, `localStorage` state persistence, FileReader/Blob JSON backups, and Service Worker caching.

## How to Run & Install
1. **Online / Local Browser**: Open `index.html` in any modern web browser or run via Code.org Web Lab.
2. **Install as an App**: When hosted over HTTPS (such as GitHub Pages, Netlify, or Vercel), click the **Install** icon in your browser's address bar to run AtomTools offline as a standalone desktop or mobile app.
3. **Transfer Data**: Click **💾 Save** in the top-right header to download `utility-suite-backup.json`, and **📂 Load** on another browser or device to restore your data.

## Credits
**ATAF · AtomTools** — Free tools for everyone.
