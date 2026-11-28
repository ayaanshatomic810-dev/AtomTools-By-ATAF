# All-in-One Online Utility Suite

A lightweight, browser-based web application featuring **110+ free online tools** organized across **14 categories**—from math calculators and developer utilities to productivity timers and mini-games.

## Features
- **110+ Built-in Tools**: Instant access to utilities across Math, Text, Writing, Converters, Time, Generators, Color, Developer, Web, School, Finance, Images, Everyday, and Fun.
- **Real-Time Search & Filtering**: Quickly locate tools by name or filter by category.
- **Favorites & Recent History**: Star frequently used tools (`★`) and automatically track your last 12 opened utilities via `localStorage`.
- **Dark & Light Mode**: Persistent theme toggle (`🌙` / `☀️`) saved locally in the browser.
- **Dynamic Workspace**: Single-page interface that swaps seamlessly between the tool catalog and an interactive workspace.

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

## Technologies Used
- **HTML5**: Semantic layout for the catalog grid and dynamic tool workspace.
- **CSS3**: Responsive grid styling and CSS class toggling for Dark/Light themes.
- **Vanilla JavaScript (ES6+)**: Dynamic DOM rendering, state management, and `localStorage` persistence (`atFav`, `atRecent`, `atTheme`) with zero external dependencies.

## File Structure
- `index.html` — Main application container (`#catalog`, `#workspace`, search bar, and category filters)
- `style.css` — Layout styles and `.dark` mode theme definitions
- `script.js` — Tool definitions, UI helper builders (`field`, `area`, `select`, `act`), search/filter logic, and tool execution handlers

## How to Run
1. Open the project in **Code.org Web Lab** (or open `index.html` directly in any modern web browser).
2. Browse by category or type into the search bar to find a tool.
3. Click any tool card to launch its workspace, enter your inputs, and run the action.

## License
Built for educational and personal utility use on [Code.org](https://code.org).
