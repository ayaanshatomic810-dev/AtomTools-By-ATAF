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
  $("preview").classList.add("hidden");

  let f = $("form"), t = name;
  const addhtml = s => f.innerHTML += s;
  const txt = () => addhtml(area("Enter text", "a"));
  const one = (label = "Number", type = "number", ph = "Enter a value") => addhtml(field(label, "a", type, ph));
  const two = (a = "First number", b = "Second number") => {
    addhtml(field(a, "a", "number"));
    addhtml(field(b, "b", "number"));
  };
  const three = (a = "First", b = "Second", c = "Third") => {
    addhtml(field(a, "a", "number"));
    addhtml(field(b, "b", "number"));
    addhtml(field(c, "c", "number"));
  };
  const go = (label, fn) => act(label, fn);

  switch (t) {
    case "Calculator":
    case "Scientific Calculator":
      one("Math expression", "text", "Example: sin(30), sqrt(25), 5^2");
      addhtml(select("Angle mode", "mode", [["deg", "Degrees"], ["rad", "Radians"]]));
      go("Calculate", () => {
        let s = v("a").replace(/\^/g, "**");
        if (!/^[0-9+\-*/().,%\sA-Za-z*]+$/.test(s)) throw 0;
        let mode = v("mode"), rad = mode === "deg";
        let scope = {
          sqrt: Math.sqrt,
          sin: x => Math.sin(rad ? x * Math.PI / 180 : x),
          cos: x => Math.cos(rad ? x * Math.PI / 180 : x),
          tan: x => Math.tan(rad ? x * Math.PI / 180 : x),
          log: Math.log10,
          ln: Math.log,
          abs: Math.abs,
          pi: Math.PI,
          e: Math.E,
          pow: Math.pow
        };
        let fn = Function(...Object.keys(scope), '"use strict";return (' + s + ')');
        return fn(...Object.values(scope));
      });
      break;

    case "Percentage Calculator":
      two("Percentage", "Number");
      go("Calculate", () => n("a") / 100 * n("b"));
      break;

    case "Average Calculator":
      txt();
      go("Calculate", () => {
        let a = v("a").split(/[,\s]+/).filter(Boolean).map(Number);
        if (!a.length || a.some(Number.isNaN)) throw 0;
        return a.reduce((x, y) => x + y, 0) / a.length;
      });
      break;

    case "Ratio Simplifier":
      two();
      go("Simplify", () => {
        let a = Math.abs(n("a")), b = Math.abs(n("b"));
        if (!a || !b) throw 0;
        let gcd = (x, y) => y ? gcd(y, x % y) : x, g = gcd(a, b);
        return `${a / g} : ${b / g}`;
      });
      break;

    case "Prime Checker":
    case "Factor Finder":
    case "GCD Calculator":
    case "LCM Calculator":
      one();
      if (t === "GCD Calculator" || t === "LCM Calculator") addhtml(field("Second number", "b", "number"));
      go("Calculate", () => {
        let a = Math.abs(n("a")), b = Math.abs(n("b"));
        if (!Number.isInteger(a) || !a) throw 0;
        let gcd = (x, y) => y ? gcd(y, x % y) : x;
        if (t === "Prime Checker") {
          if (a < 2) return "Not prime";
          for (let i = 2; i <= Math.sqrt(a); i++) if (a % i === 0) return "Not prime";
          return "Prime number!";
        }
        if (t === "Factor Finder") return Array.from({ length: a }, (_, i) => i + 1).filter(x => a % x === 0).join(", ");
        if (!Number.isInteger(b) || !b) throw 0;
        return t === "GCD Calculator" ? gcd(a, b) : a * b / gcd(a, b);
      });
      break;

    case "Multiplication Table":
      one();
      go("Generate", () => Array.from({ length: 20 }, (_, i) => `${n("a")} × ${i + 1} = ${n("a") * (i + 1)}`).join("\n"));
      break;

    case "Random Number":
      two("Minimum", "Maximum");
      go("Generate", () => {
        let a = n("a"), b = n("b");
        if (a > b) throw 0;
        return Math.floor(Math.random() * (b - a + 1)) + a;
      });
      break;

    case "Fraction Calculator":
      two("Numerator", "Denominator");
      addhtml(field("Second numerator", "c", "number"));
      addhtml(field("Second denominator", "d", "number"));
      addhtml(select("Operation", "op", [["+", "Add"], ["-", "Subtract"], ["*", "Multiply"], ["/", "Divide"]]));
      go("Calculate", () => {
        let a = n("a"), b = n("b"), c = n("c"), d = n("d");
        if (!b || !d) throw 0;
        let top, bot;
        switch (v("op")) {
          case "+": top = a * d + c * b; bot = b * d; break;
          case "-": top = a * d - c * b; bot = b * d; break;
          case "*": top = a * c; bot = b * d; break;
          case "/": top = a * d; bot = b * c;
        }
        if (!bot) throw 0;
        let gcd = (x, y) => y ? gcd(y, x % y) : Math.abs(x), g = gcd(top, bot);
        return `${top / g}/${bot / g} = ${top / bot}`;
      });
      break;

    case "Fraction to Decimal":
      two("Numerator", "Denominator");
      go("Convert", () => { if (!n("b")) throw 0; return n("a") / n("b"); });
      break;

    case "Decimal to Fraction":
      one();
      go("Convert", () => {
        let x = n("a"), d = 1000000, a = Math.round(x * d), g = (x, y) => y ? g(y, x % y) : x, z = g(Math.abs(a), d);
        return `${a / z}/${d / z}`;
      });
      break;

    case "Tip Calculator":
    case "Discount Calculator":
      two("Amount", "Percentage");
      go("Calculate", () => t === "Tip Calculator"
        ? `Tip: $${(n("a") * n("b") / 100).toFixed(2)}\nTotal: $${(n("a") * (1 + n("b") / 100)).toFixed(2)}`
        : `Savings: $${(n("a") * n("b") / 100).toFixed(2)}\nFinal price: $${(n("a") * (1 - n("b") / 100)).toFixed(2)}`
      );
      break;

    case "Exponent Calculator":
      two("Base", "Exponent");
      go("Calculate", () => n("a") ** n("b"));
      break;

    case "Square Root Calculator":
      one();
      go("Calculate", () => Math.sqrt(n("a")));
      break;

    case "Quadratic Solver":
      three("a coefficient", "b coefficient", "c coefficient");
      go("Solve", () => {
        let a = n("a"), b = n("b"), c = n("c");
        if (!a) throw 0;
        let d = b * b - 4 * a * c;
        if (d < 0) return "No real roots.";
        return `x₁ = ${(-b + Math.sqrt(d)) / (2 * a)}\nx₂ = ${(-b - Math.sqrt(d)) / (2 * a)}`;
      });
      break;

    case "Pythagorean Calculator":
      two("Side A", "Side B");
      go("Calculate hypotenuse", () => Math.hypot(n("a"), n("b")));
      break;

    case "Word Counter":
    case "Character Counter":
    case "Line Counter":
    case "Reading Time":
    case "Word Frequency":
      txt();
      go("Analyze", () => {
        let s = v("a"), w = s.trim() ? s.trim().split(/\s+/) : [];
        if (t === "Word Counter") return `Words: ${w.length}\nCharacters: ${s.length}\nNo spaces: ${s.replace(/\s/g, "").length}\nSentences: ${(s.match(/[.!?]+/g) || []).length}`;
        if (t === "Character Counter") return `Characters: ${s.length}\nWithout spaces: ${s.replace(/\s/g, "").length}`;
        if (t === "Line Counter") return `Lines: ${s ? s.split("\n").length : 0}`;
        if (t === "Reading Time") return `About ${Math.max(1, Math.ceil(w.length / 200))} minute(s)`;
        let m = {};
        w.forEach(x => { x = x.toLowerCase().replace(/[^\w]/g, ""); if (x) m[x] = (m[x] || 0) + 1; });
        return Object.entries(m).sort((a, b) => b[1] - a[1]).map(x => x.join(": ")).join("\n");
      });
      break;

    case "Case Converter":
    case "Uppercase Converter":
    case "Lowercase Converter":
    case "Sentence Formatter":
      txt();
      go("Convert", () => t === "Uppercase Converter"
        ? v("a").toUpperCase()
        : t === "Lowercase Converter"
          ? v("a").toLowerCase()
          : t === "Sentence Formatter"
            ? v("a").toLowerCase().replace(/(^\s*\w|[.!?]\s*\w)/g, x => x.toUpperCase())
            : v("a").replace(/\b\w/g, x => x.toUpperCase())
      );
      break;

    case "Text Reverser":
    case "Reverse Words":
    case "Space Cleaner":
    case "Text Slug Generator":
      txt();
      go("Convert", () => t === "Text Reverser"
        ? [...v("a")].reverse().join("")
        : t === "Reverse Words"
          ? v("a").trim().split(/\s+/).reverse().join(" ")
          : t === "Space Cleaner"
            ? v("a").trim().replace(/\s+/g, " ")
            : v("a").toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")
      );
      break;

    case "Find and Replace":
      txt();
      addhtml(field("Find", "b"));
      addhtml(field("Replace with", "c"));
      go("Replace", () => v("a").split(v("b")).join(v("c")));
      break;

    case "Text Sorter":
    case "Duplicate Remover":
      txt();
      go("Process", () => {
        let a = v("a").split("\n");
        return (t === "Text Sorter" ? a.sort((x, y) => x.localeCompare(y)) : [...new Set(a)]).join("\n");
      });
      break;

    case "Palindrome Checker":
      txt();
      go("Check", () => {
        let s = v("a").toLowerCase().replace(/[^a-z0-9]/g, "");
        return s && s === [...s].reverse().join("") ? "Yes, palindrome!" : "Not a palindrome.";
      });
      break;

    case "Morse Code":
      txt();
      addhtml(select("Direction", "dir", [["enc", "Text to Morse"], ["dec", "Morse to text"]]));
      go("Convert", () => {
        let letters = "abcdefghijklmnopqrstuvwxyz0123456789".split("");
        let codes = [".-", "-...", "-.-.", "-..", ".", "..-.", "--.", "....", "..", ".---", "-.-", ".-..", "--", "-.", "---", ".--.", "--.-", ".-.", "...", "-", "..-", "...-", ".--", "-..-", "-.--", "--..", "-----", ".----", "..---", "...--", "....-", ".....", "-....", "--...", "---..", "----."];
        let map = Object.fromEntries(letters.map((x, i) => [x, codes[i]]));
        return v("dir") === "enc"
          ? v("a").toLowerCase().split("").map(x => x === " " ? "/" : map[x] || "?").join(" ")
          : v("a").trim().split(" ").map(x => x === "/" ? " " : letters[codes.indexOf(x)] || "?").join("");
      });
      break;

    case "NATO Alphabet":
      txt();
      go("Convert", () => {
        let a = "Alpha Bravo Charlie Delta Echo Foxtrot Golf Hotel India Juliett Kilo Lima Mike November Oscar Papa Quebec Romeo Sierra Tango Uniform Victor Whiskey X-ray Yankee Zulu".split(" ");
        let map = Object.fromEntries("abcdefghijklmnopqrstuvwxyz".split("").map((x, i) => [x, a[i]]));
        return v("a").toLowerCase().split("").map(x => map[x] || x).join(" ");
      });
      break;

    case "Lorem Ipsum":
      one("Number of paragraphs", "number");
      go("Generate", () => Array.from({ length: Math.min(20, Math.max(1, n("a"))) }, () => "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer vitae sapien sed lectus facilisis posuere. Donec euismod, nibh at tristique aliquet, sapien sem commodo est, vitae aliquet nisl justo at sapien.").join("\n\n"));
      break;

    case "Markdown Previewer":
      txt();
      $("preview").classList.remove("hidden");
      go("Preview", () => {
        let s = v("a");
        $("preview").innerHTML = s
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/\*\*(.*?)\*\*/g, "<b>$1</b>")
          .replace(/\*(.*?)\*/g, "<i>$1</i>")
          .replace(/^### (.*)$/gm, "<h3>$1</h3>")
          .replace(/^## (.*)$/gm, "<h2>$1</h2>")
          .replace(/^# (.*)$/gm, "<h1>$1</h1>")
          .replace(/\n/g, "<br>");
        return "Preview updated below.";
      });
      break;

    case "Length Converter":
    case "Weight Converter":
    case "Distance Converter":
    case "Volume Converter":
    case "Area Converter":
    case "Speed Converter":
      one("Value");
      let units = t === "Weight Converter"
        ? [["kg", "Kilograms"], ["lb", "Pounds"], ["g", "Grams"]]
        : t === "Volume Converter"
          ? [["l", "Liters"], ["ml", "Milliliters"], ["gal", "US gallons"]]
          : t === "Area Converter"
            ? [["m2", "Square meters"], ["ft2", "Square feet"], ["ha", "Hectares"]]
            : t === "Speed Converter"
              ? [["kmh", "km/h"], ["mph", "mph"], ["ms", "m/s"]]
              : [["m", "Meters"], ["km", "Kilometers"], ["mi", "Miles"], ["ft", "Feet"], ["cm", "Centimeters"]];
      addhtml(select("From", "u", units));
      addhtml(select("To", "w", units));
      go("Convert", () => {
        let factors = { kg: 1, lb: 0.45359237, g: 0.001, l: 1, ml: 0.001, gal: 3.78541, m2: 1, ft2: 0.092903, ha: 10000, kmh: 1, mph: 1.609344, ms: 3.6, m: 1, km: 1000, mi: 1609.344, ft: 0.3048, cm: 0.01 };
        return n("a") * factors[v("u")] / factors[v("w")];
      });
      break;

    case "Temperature Converter":
      one("Temperature");
      addhtml(select("Direction", "b", [["ctf", "Celsius → Fahrenheit"], ["ftc", "Fahrenheit → Celsius"]]));
      go("Convert", () => v("b") === "ctf" ? n("a") * 9 / 5 + 32 : (n("a") - 32) * 5 / 9);
      break;

    case "Time Converter":
      one("Seconds");
      go("Convert", () => `${Math.floor(n("a") / 3600)} hours, ${Math.floor(n("a") % 3600 / 60)} minutes, ${n("a") % 60} seconds`);
      break;

    case "Data Size Converter":
    case "File Size Converter":
      one("Bytes");
      go("Convert", () => `${n("a") / 1024} KB\n${n("a") / 1048576} MB\n${n("a") / 1073741824} GB`);
      break;

    case "Days Between Dates":
    case "Age Calculator":
      addhtml(field("First / birth date", "a", "date"));
      addhtml(field("Second date (optional)", "b", "date"));
      go("Calculate", () => {
        let a = new Date(v("a")), b = v("b") ? new Date(v("b")) : new Date();
        if (isNaN(a)) throw 0;
        let days = Math.floor(Math.abs(b - a) / 86400000);
        return t === "Age Calculator" ? `${Math.floor(days / 365.2425)} years old (${days} days)` : days + " days";
      });
      break;

    case "Countdown Calculator":
    case "Exam Countdown":
      addhtml(field("Target date", "a", "datetime-local"));
      go("Calculate", () => {
        let d = new Date(v("a")) - Date.now();
        if (d < 0) return "Date has passed.";
        return `${Math.floor(d / 86400000)} days, ${Math.floor(d % 86400000 / 3600000)} hours, ${Math.floor(d % 3600000 / 60000)} minutes`;
      });
      break;

    case "Random Password":
      one("Password length", "number");
      go("Generate", () => {
        let s = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%&*", l = n("a");
        if (l < 4 || l > 128) throw 0;
        let a = new Uint32Array(l);
        crypto.getRandomValues(a);
        return [...a].map(x => s[x % s.length]).join("");
      });
      break;

    case "Random Name Picker":
      txt();
      go("Pick name", () => {
        let a = v("a").split("\n").filter(x => x.trim());
        if (!a.length) throw 0;
        return a[Math.floor(Math.random() * a.length)];
      });
      break;

    case "Coin Flipper":
      go("Flip", () => Math.random() < 0.5 ? "Heads" : "Tails");
      break;

    case "Dice Roller":
      one("Number of dice", "number");
      go("Roll", () => {
        let k = n("a");
        if (k < 1 || k > 100) throw 0;
        let a = Array.from({ length: k }, () => 1 + Math.floor(Math.random() * 6));
        return a.join(", ") + "\nTotal: " + a.reduce((x, y) => x + y, 0);
      });
      break;

    case "Random Letter":
    case "Emoji Picker":
      go("Pick", () => t === "Random Letter"
        ? String.fromCharCode(65 + Math.floor(Math.random() * 26))
        : ["😀", "🚀", "🌈", "🐱", "⚽", "🍕", "⭐", "🔥", "🎨", "🧠", "🎮", "🦄", "🌍", "🎵", "🏆", "🤖"][Math.floor(Math.random() * 16)]
      );
      break;

    case "UUID Generator":
      go("Generate", () => crypto.randomUUID());
      break;

    case "Username Generator":
      txt();
      go("Generate", () => {
        let a = v("a").trim().split(/\s+/).join("");
        if (!a) throw 0;
        return [a, a + "_" + Math.floor(Math.random() * 9999), "The" + a + Math.floor(Math.random() * 99)].join("\n");
      });
      break;

    case "Color Picker":
      addhtml(`<div class="field"><label>Choose color</label><input id="a" type="color" value="#3869ef"></div>`);
      go("Show", () => {
        let h = v("a");
        return `${h}\nRGB: ${parseInt(h.slice(1, 3), 16)}, ${parseInt(h.slice(3, 5), 16)}, ${parseInt(h.slice(5, 7), 16)}`;
      });
      break;

    case "HEX to RGB":
      one("HEX color");
      go("Convert", () => {
        let h = v("a").replace("#", "");
        if (!/^[0-9a-f]{6}$/i.test(h)) throw 0;
        return `RGB(${parseInt(h.slice(0, 2), 16)}, ${parseInt(h.slice(2, 4), 16)}, ${parseInt(h.slice(4, 6), 16)})`;
      });
      break;

    case "RGB to HEX":
      three("Red", "Green", "Blue");
      go("Convert", () => "#" + ["a", "b", "c"].map(x => {
        let z = n(x);
        if (z < 0 || z > 255) throw 0;
        return Math.round(z).toString(16).padStart(2, "0");
      }).join(""));
      break;

    case "Gradient Generator":
      addhtml(`<div class="field"><label>Color 1</label><input id="a" type="color" value="#3869ef"></div><div class="field"><label>Color 2</label><input id="b" type="color" value="#a855f7"></div>`);
      go("Generate CSS", () => `background: linear-gradient(135deg,${v("a")},${v("b")});`);
      break;

    case "JSON Formatter":
    case "CSS Minifier":
    case "Base64 Encoder":
    case "Base64 Decoder":
    case "URL Encoder":
    case "URL Decoder":
    case "HTML Encoder":
    case "HTML Decoder":
      txt();
      go("Process", () => {
        let s = v("a");
        if (t === "JSON Formatter") return JSON.stringify(JSON.parse(s), null, 2);
        if (t === "CSS Minifier") return s.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\s+/g, " ").replace(/\s*([{}:;,])\s*/g, "$1").trim();
        if (t === "Base64 Encoder") return btoa(unescape(encodeURIComponent(s)));
        if (t === "Base64 Decoder") return decodeURIComponent(escape(atob(s)));
        if (t === "URL Encoder") return encodeURIComponent(s);
        if (t === "URL Decoder") return decodeURIComponent(s);
        if (t === "HTML Encoder") return s.replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
        let x = document.createElement("textarea");
        x.innerHTML = s;
        return x.value;
      });
      break;

    case "Binary Converter":
      txt();
      addhtml(select("Direction", "b", [["to", "Text to binary"], ["from", "Binary to text"]]));
      go("Convert", () => v("b") === "to"
        ? [...v("a")].map(x => x.charCodeAt(0).toString(2).padStart(8, "0")).join(" ")
        : v("a").trim().split(/\s+/).map(x => String.fromCharCode(parseInt(x, 2))).join("")
      );
      break;

    case "Timestamp Converter":
      one("Unix timestamp");
      go("Convert", () => new Date(n("a") * 1000).toString());
      break;

    case "URL Parser":
      one("URL", "url", "https://example.com/path?q=test");
      go("Parse", () => {
        let u = new URL(v("a"));
        return `Protocol: ${u.protocol}\nHost: ${u.host}\nPath: ${u.pathname}\nQuery: ${u.search}\nHash: ${u.hash}`;
      });
      break;

    case "Meta Tag Previewer":
      one("Page title", "text");
      addhtml(field("Description", "b"));
      go("Preview", () => `<title>${v("a")}</title>\n<meta name="description" content="${v("b")}">`);
      break;

    case "Robots.txt Creator":
      addhtml(select("Search engine access", "a", [["allow", "Allow all"], ["block", "Block all"]]));
      go("Generate", () => v("a") === "allow" ? "User-agent: *\nAllow: /" : "User-agent: *\nDisallow: /");
      break;

    case "Sitemap XML Creator":
      txt();
      go("Generate", () => {
        let urls = v("a").split("\n").filter(x => x.startsWith("http"));
        return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(x => `<url><loc>${x}</loc></url>`).join("\n")}\n</urlset>`;
      });
      break;

    case "QR Text Helper":
      txt();
      go("Prepare QR text", () => {
        let s = v("a");
        if (!s) throw 0;
        return "Text prepared. Copy it into a QR code generator:\n" + s;
      });
      break;

    case "Grade Calculator":
    case "Quiz Score Calculator":
      two("Correct answers", "Total questions");
      go("Calculate", () => {
        if (n("b") <= 0 || n("a") < 0 || n("a") > n("b")) throw 0;
        let p = n("a") / n("b") * 100;
        return `${p.toFixed(1)}%\nGrade: ${p >= 90 ? "A" : p >= 80 ? "B" : p >= 70 ? "C" : p >= 60 ? "D" : "F"}`;
      });
      break;

    case "GPA Calculator":
      txt();
      go("Calculate", () => {
        let a = v("a").split(/[,\s]+/).map(Number);
        if (!a.length || a.some(x => x < 0 || x > 4 || Number.isNaN(x))) throw 0;
        return (a.reduce((x, y) => x + y, 0) / a.length).toFixed(2);
      });
      break;

    case "Flashcard Maker":
      txt();
      addhtml(field("Answer", "b"));
      go("Create flashcard", () => `Question: ${v("a")}\nAnswer: ${v("b")}`);
      break;

    case "Compound Interest":
    case "Simple Interest":
      addhtml(field("Starting amount", "a", "number"));
      addhtml(field("Annual interest rate (%)", "b", "number"));
      addhtml(field("Years", "c", "number"));
      go("Calculate", () => {
        let p = n("a"), r = n("b") / 100, y = n("c");
        let total = t === "Compound Interest" ? p * Math.pow(1 + r, y) : p * (1 + r * y);
        return `Final amount: $${total.toFixed(2)}\nInterest earned: $${(total - p).toFixed(2)}`;
      });
      break;

    case "Loan Calculator":
      addhtml(field("Loan amount", "a", "number"));
      addhtml(field("Annual interest rate (%)", "b", "number"));
      addhtml(field("Term in years", "c", "number"));
      go("Calculate", () => {
        let p = n("a"), r = n("b") / 1200, m = n("c") * 12;
        if (!m) throw 0;
        let payment = r ? p * r / (1 - Math.pow(1 + r, -m)) : p / m;
        return `Monthly payment: $${payment.toFixed(2)}\nTotal paid: $${(payment * m).toFixed(2)}`;
      });
      break;

    case "Savings Calculator":
      three("Starting savings", "Monthly deposit", "Months");
      go("Calculate", () => n("a") + n("b") * n("c"));
      break;

    case "Unit Price Calculator":
      two("Price", "Quantity");
      go("Calculate", () => { if (!n("b")) throw 0; return "$" + (n("a") / n("b")).toFixed(2) + " per unit"; });
      break;

    case "Image Resizer":
    case "Image Compressor":
    case "Image to Base64":
      addhtml(`<div class="field"><label>Select image</label><input type="file" id="file" accept="image/*"></div>`);
      if (t === "Image Resizer") {
        addhtml(field("Width", "width", "number", "800"));
        addhtml(field("Height", "height", "number", "600"));
      }
      if (t === "Image Compressor") addhtml(field("Quality (0.1–1)", "quality", "number", "0.7"));
      go("Process image", async () => {
        let file = $("file").files[0];
        if (!file) throw 0;
        let data = await new Promise((resolve, reject) => {
          let r = new FileReader();
          r.onload = () => resolve(r.result);
          r.onerror = reject;
          r.readAsDataURL(file);
        });
        if (t === "Image to Base64") return data;
        let img = new Image();
        await new Promise((resolve, reject) => { img.onload = resolve; img.onerror = reject; img.src = data; });
        let w = t === "Image Resizer" ? n("width") : img.width, h = t === "Image Resizer" ? n("height") : img.height;
        if (w < 1 || h < 1) throw 0;
        let c = document.createElement("canvas");
        c.width = w;
        c.height = h;
        c.getContext("2d").drawImage(img, 0, 0, w, h);
        let blob = c.toDataURL("image/jpeg", t === "Image Compressor" ? Math.min(1, Math.max(0.1, n("quality"))) : 0.92);
        let a = document.createElement("a");
        a.href = blob;
        a.download = "atomtools-image.jpg";
        a.click();
        return `Image processed: ${w} × ${h}. Download started.`;
      });
      break;

    case "Image Color Extractor":
      addhtml(`<div class="field"><label>Select image</label><input type="file" id="file" accept="image/*"></div>`);
      go("Extract colors", async () => {
        let file = $("file").files[0];
        if (!file) throw 0;
        let u = URL.createObjectURL(file), img = new Image();
        img.src = u;
        await img.decode();
        let c = document.createElement("canvas");
        c.width = 50;
        c.height = 50;
        let ctx = c.getContext("2d");
        ctx.drawImage(img, 0, 0, 50, 50);
        let d = ctx.getImageData(0, 0, 50, 50).data, m = {};
        for (let i = 0; i < d.length; i += 16) {
          let h = "#" + [d[i], d[i + 1], d[i + 2]].map(x => x.toString(16).padStart(2, "0")).join("");
          m[h] = (m[h] || 0) + 1;
        }
        URL.revokeObjectURL(u);
        return Object.entries(m).sort((a, b) => b[1] - a[1]).slice(0, 10).map(x => x[0]).join("\n");
      });
      break;

    case "BMI Calculator":
      two("Weight (kg)", "Height (cm)");
      go("Calculate", () => {
        let w = n("a"), h = n("b") / 100;
        if (!w || !h) throw 0;
        let bmi = w / (h * h);
        let cat = bmi < 18.5 ? "Underweight" : bmi < 25 ? "Normal weight" : bmi < 30 ? "Overweight" : "Obese";
        return `BMI: ${bmi.toFixed(1)} (${cat})`;
      });
      break;

    case "Rock Paper Scissors":
      addhtml(select("Your move", "a", [["Rock", "✊ Rock"], ["Paper", "✋ Paper"], ["Scissors", "✌️ Scissors"]]));
      go("Play", () => {
        const moves = ["Rock", "Paper", "Scissors"];
        const user = v("a"), cpu = moves[Math.floor(Math.random() * 3)];
        if (user === cpu) return `You: ${user} | CPU: ${cpu}\nResult: Tie!`;
        const win = (user === "Rock" && cpu === "Scissors") || (user === "Paper" && cpu === "Rock") || (user === "Scissors" && cpu === "Paper");
        return `You: ${user} | CPU: ${cpu}\nResult: ${win ? "You win!" : "CPU wins!"}`;
      });
      break;

    case "Magic 8 Ball":
      one("Ask a yes/no question", "text", "Will I have a great day?");
      go("Shake", () => {
        const answers = ["Yes, definitely.", "Without a doubt.", "Ask again later.", "Cannot predict now.", "Don't count on it.", "My sources say no.", "Outlook good.", "Signs point to yes."];
        return answers[Math.floor(Math.random() * answers.length)];
      });
      break;

    case "Word Scramble":
      one("Enter a word", "text", "javascript");
      go("Scramble", () => {
        let arr = v("a").trim().split("");
        if (!arr.length) throw 0;
        for (let i = arr.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        return arr.join("");
      });
      break;

    default:
      txt();
      go("Run", () => v("a") || `${name} is ready!`);
  }

  act("Copy result", () => {
    navigator.clipboard.writeText($("output").textContent);
    return $("output").textContent + "\n(Copied to clipboard!)";
  });
}

render();
