const categories = ["Math", "Text", "Writing", "Converters", "Time", "Generators", "Color", "Developer", "Web", "School", "Finance", "Images", "Everyday", "Fun"];
const data = [];
function add(name, cat, icon, desc) { data.push({ name, cat, icon, desc }); }

[
  ["Calculator", "Math", "🧮"], ["Scientific Calculator", "Math", "🧪"], ["Percentage Calculator", "Math", "％"], ["Average Calculator", "Math", "📊"], ["Ratio Simplifier", "Math", "⚖️"], ["Prime Checker", "Math", "🔢"], ["Factor Finder", "Math", "🧩"], ["Multiplication Table", "Math", "✖️"], ["Random Number", "Math", "🎯"], ["Fraction Calculator", "Math", "½"], ["Fraction to Decimal", "Math", "➗"], ["Decimal to Fraction", "Math", "🔢"], ["Tip Calculator", "Math", "💵"], ["Discount Calculator", "Math", "🏷️"], ["GCD Calculator", "Math", "➗"], ["LCM Calculator", "Math", "➕"], ["Exponent Calculator", "Math", "x²"], ["Quadratic Solver", "Math", "📐"], ["Pythagorean Calculator", "Math", "📏"], ["Square Root Calculator", "Math", "√"],
  ["Word Counter", "Text", "📝"], ["Character Counter", "Text", "🔤"], ["Case Converter", "Text", "🔠"], ["Text Reverser", "Text", "↩️"], ["Space Cleaner", "Text", "🧹"], ["Find and Replace", "Text", "🔎"], ["Text Sorter", "Text", "↕️"], ["Duplicate Remover", "Text", "📋"], ["Palindrome Checker", "Text", "🔁"], ["Reading Time", "Text", "📖"], ["Word Frequency", "Text", "📈"], ["Line Counter", "Text", "📄"], ["Text Slug Generator", "Text", "🔗"], ["Reverse Words", "Text", "🔃"], ["Morse Code", "Text", "📡"], ["NATO Alphabet", "Text", "🔠"],
  ["Lorem Ipsum", "Writing", "📃"], ["Markdown Previewer", "Writing", "✍️"], ["Sentence Formatter", "Writing", "📝"],
  ["Length Converter", "Converters", "📏"], ["Weight Converter", "Converters", "⚖️"], ["Temperature Converter", "Converters", "🌡️"], ["Speed Converter", "Converters", "🏎️"], ["Time Converter", "Converters", "⏰"], ["Data Size Converter", "Converters", "💾"], ["Area Converter", "Converters", "📐"], ["Volume Converter", "Converters", "🧪"],
  ["Days Between Dates", "Time", "📅"], ["Age Calculator", "Time", "🎂"], ["Countdown Calculator", "Time", "⌛"], ["Stopwatch", "Time", "⏱️"], ["Study Timer", "Time", "📚"],
  ["Random Password", "Generators", "🔐"], ["Random Name Picker", "Generators", "🎲"], ["Coin Flipper", "Generators", "🪙"], ["Dice Roller", "Generators", "🎲"], ["Random Letter", "Generators", "🔤"], ["UUID Generator", "Generators", "🆔"], ["Emoji Picker", "Generators", "😄"], ["Username Generator", "Generators", "👤"],
  ["Color Picker", "Color", "🎨"], ["HEX to RGB", "Color", "🖌️"], ["RGB to HEX", "Color", "🌈"], ["Gradient Generator", "Color", "🌅"], ["Contrast Checker", "Color", "◐"], ["Color Palette", "Color", "🧩"],
  ["CSS Minifier", "Developer", "💻"], ["JSON Formatter", "Developer", "{}"], ["Base64 Encoder", "Developer", "🔏"], ["Base64 Decoder", "Developer", "🔓"], ["URL Encoder", "Developer", "🌐"], ["URL Decoder", "Developer", "🔗"], ["HTML Encoder", "Developer", "</>"], ["HTML Decoder", "Developer", "🧩"], ["Binary Converter", "Developer", "01"], ["Regex Tester", "Developer", "🔍"], ["Timestamp Converter", "Developer", "🕰️"], ["Hash Generator", "Developer", "🔑"], ["HTML Playground", "Developer", "🌐"], ["CSS Playground", "Developer", "🎨"], ["JavaScript Playground", "Developer", "⚡"],
  ["URL Parser", "Web", "🔗"], ["Meta Tag Previewer", "Web", "🔖"], ["Robots.txt Creator", "Web", "🤖"], ["Sitemap XML Creator", "Web", "🗺️"], ["QR Text Helper", "Web", "▦"],
  ["Grade Calculator", "School", "🎓"], ["GPA Calculator", "School", "📚"], ["Quiz Score Calculator", "School", "📓"], ["Flashcard Maker", "School", "🃏"], ["Exam Countdown", "School", "⏳"], ["Study Planner", "School", "🗓️"],
  ["Compound Interest", "Finance", "📈"], ["Simple Interest", "Finance", "💰"], ["Loan Calculator", "Finance", "🏦"], ["Savings Calculator", "Finance", "🐷"], ["Unit Price Calculator", "Finance", "🛒"],
  ["Image Resizer", "Images", "🖼️"], ["Image to Base64", "Images", "📷"], ["Image Compressor", "Images", "📦"], ["Image Color Extractor", "Images", "🎨"],
  ["File Size Converter", "Everyday", "💾"], ["BMI Calculator", "Everyday", "⚖️"], ["Shopping List", "Everyday", "🛍️"], ["Habit Tracker", "Everyday", "📆"],
  ["Rock Paper Scissors", "Fun", "✊"], ["Magic 8 Ball", "Fun", "🔮"], ["Reaction Test", "Fun", "⚡"], ["Tic Tac Toe", "Fun", "⭕"], ["Memory Game", "Fun", "🧠"], ["Number Guessing Game", "Fun", "🎯"], ["Word Scramble", "Fun", "🔤"]
].forEach(x => add(x[0], x[1], x[2], x[0] + " — free online tool."));

const $ = id => document.getElementById(id);
let category = "All", active = null;
let favorites = JSON.parse(localStorage.getItem("atFav") || "[]");
let recent = JSON.parse(localStorage.getItem("atRecent") || "[]");

function save() {
  localStorage.setItem("atFav", JSON.stringify(favorites));
  localStorage.setItem("atRecent", JSON.stringify(recent));
}

$("categories").innerHTML = categories.map(c => `<button class="cat" data-cat="${c}">${c}</button>`).join("");
document.querySelectorAll(".cat").forEach(b => b.onclick = () => {
  category = b.dataset.cat;
  document.querySelectorAll(".cat").forEach(x => x.classList.toggle("active", x === b));
  render();
});

function render() {
  let q = $("search").value.toLowerCase();
  let list = data.filter(x => (
    category === "All" ||
    x.cat === category ||
    (category === "Favorites" && favorites.includes(x.name)) ||
    (category === "Recent" && recent.includes(x.name))
  ) && (x.name + " " + x.cat).toLowerCase().includes(q));

  $("heading").textContent = category === "All" ? "All tools" : category;
  $("count").textContent = list.length + " tools";
  $("grid").innerHTML = list.map(x => `<button class="tool" data-name="${x.name}"><span class="star" data-star="${x.name}">${favorites.includes(x.name) ? "★" : "☆"}</span><div class="ico">${x.icon}</div><strong>${x.name}</strong><small>${x.desc}</small></button>`).join("");

  document.querySelectorAll(".tool").forEach(b => b.onclick = e => {
    if (e.target.classList.contains("star")) return;
    openTool(b.dataset.name);
  });

  document.querySelectorAll(".star").forEach(b => b.onclick = e => {
    e.stopPropagation();
    let n = b.dataset.star;
    favorites = favorites.includes(n) ? favorites.filter(x => x !== n) : [...favorites, n];
    save();
    render();
  });
}

$("search").oninput = render;
$("theme").onclick = () => {
  document.body.classList.toggle("dark");
  let dark = document.body.classList.contains("dark");
  $("theme").textContent = dark ? "☀️ Theme" : "🌙 Theme";
  localStorage.setItem("atTheme", dark ? "dark" : "light");
};
if (localStorage.getItem("atTheme") === "dark") $("theme").click();

$("back").onclick = () => {
  $("workspace").classList.remove("show");
  $("catalog").classList.remove("hidden");
  render();
};

function field(label, id, type = "text", placeholder = "") {
  return `<div class="field"><label>${label}</label><input id="${id}" type="${type}" placeholder="${placeholder}"></div>`;
}
function area(label, id, placeholder = "Enter text here...") {
  return `<div class="field"><label>${label}</label><textarea id="${id}" placeholder="${placeholder}"></textarea></div>`;
}
function select(label, id, options) {
  return `<div class="field"><label>${label}</label><select id="${id}">${options.map(o => `<option value="${o[0]}">${o[1]}</option>`).join("")}</select></div>`;
}
function n(id) { return Number($(id).value); }
function v(id) { return $(id).value; }
function out(s) { $("output").classList.remove("hidden"); $("output").textContent = String(s); }

function act(label, fn) {
  let b = document.createElement("button");
  b.className = "btn primary";
  b.textContent = label;
  b.onclick = async () => {
    try { out(await fn()); }
    catch (e) { out("Please check your input and try again."); }
  };
  $("actions").append(b);
}

// ==========================================
// NO-ACCOUNT DATA BACKUP & RESTORE
// ==========================================
function exportData() {
  const dataStr = JSON.stringify(localStorage);
  const blob = new Blob([dataStr], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "utility-suite-backup.json";
  a.click();
  URL.revokeObjectURL(url);
}

function importData() {
  const input = document.createElement("input");
  input.type = "file";
  input.accept = ".json";
  input.onchange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const saved = JSON.parse(ev.target.result);
        Object.keys(saved).forEach(key => localStorage.setItem(key, saved[key]));
        alert("Backup restored! Reloading...");
        location.reload();
      } catch (err) {
        alert("Invalid backup file.");
      }
    };
    reader.readAsText(file);
  };
  input.click();
}

// ==========================================
// TOOL WORKSPACE LOADER
// ==========================================
function openTool(name) {
  active = name;
  recent = [name, ...recent.filter(x => x !== name)].slice(0, 12);
  save();

  $("catalog").classList.add("hidden");
  $("workspace").classList.add("show");
  $("toolTitle").textContent = name;
  $("form").innerHTML = "";
  $("actions").innerHTML = "";
  $("output").classList.add("hidden");

  // PASTE YOUR ORIGINAL TOOL IF/SWITCH STATEMENTS HERE
  // Example:
  // if (name === "Calculator") { ... }
}

// ==========================================
// INITIALIZE & REGISTER OFFLINE SERVICE WORKER
// ==========================================
render();

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js")
      .catch((err) => console.log("Service Worker skipped:", err));
  });
}
