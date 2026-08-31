# 🔢 Counter Pro — Interactive Multi-Tally &amp; Goal Tracker

[![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/)
[![CSS3](https://img.shields.io/badge/CSS3-Glassmorphism-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)

An interactive, responsive multi-counter productivity web application built with **Vanilla JavaScript (ES6+)**, **HTML5**, and **CSS3**. Features SVG circular progress goal rings, multi-counter tabs, custom step increments, Web Audio sound synthesis, keyboard hotkeys, and CSV export.

---

## 🌟 Key Features

- 📑 **Multi-Counter Management**: Create, rename, switch, and delete multiple independent tally counters (e.g. Daily Water, Workout Reps, Habit Streaks, Inventory).
- 🎯 **Circular Goal Progress Ring**: Animated SVG circle tracking percentage toward custom goals with confetti celebrations on completion.
- ⚡ **Configurable Step Multipliers**: Toggle between step sizes (&plusmn;1, &plusmn;5, &plusmn;10, &plusmn;50, &plusmn;100).
- 🔊 **Audio Synthesizer**: Browser-native sound feedback using the **Web Audio API** (toggleable).
- ⌨️ **Keyboard Hotkeys**: Rapid tallying with `[Spacebar]`, `[Up/Down Arrow]`, and `[R]` for reset.
- 💾 **Automatic Persistence**: Saves all counters, active goals, and history in `localStorage`.
- 📊 **Activity History &amp; CSV Export**: Timestamped tally log with one-click `.csv` data export.

---

## 🕹️ Keyboard Shortcuts

| Key | Action |
|---|---|
| `Space` or `↑ (Up Arrow)` | Increment by active step |
| `↓ (Down Arrow)` | Decrement by active step |
| `R` | Reset current counter to 0 |

---

## 🚀 Quickstart Guide

### 1. Clone the Repository
```bash
git clone https://github.com/hemantgnandane/interactive-counter-pro.git
cd interactive-counter-pro
```

### 2. Open in Browser
Double-click `index.html` or serve with any static web server:
```bash
npx serve
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📂 Project Structure

```
interactive-counter-pro/
├── index.html         # Main web application interface
├── style.css          # Glassmorphism, animations & SVG progress ring
├── index.js           # Multi-counter engine, sound synthesizer & persistence
├── .gitignore         # Git ignore rules
└── README.md          # Project documentation
```

---

## 🛠️ Built With

- **Vanilla JavaScript (ES6+)**
- **HTML5 & CSS3** (SVG Stroke Dashoffset, CSS Grid, Glassmorphism)
- **Web Audio API**
- **Canvas Confetti**

---

## 👤 Author

**Hemant Nandane**
- GitHub: [@hemantgnandane](https://github.com/hemantgnandane)

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
