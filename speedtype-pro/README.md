# ⚡ SpeedType Pro — 10-Mode Typing Speed & Accuracy Tester

A fast, modern, and responsive typing speed and accuracy web application built with **HTML5, CSS3, and Vanilla JavaScript**. Upgraded with **10 unique typing modes** and **100 curated paragraphs (10 per mode)** for developers, students, and everyday typists.

---

## ✨ Key Features

- **10 Distinct Typing Modes (100 Total Texts):**
  | # | Mode | Focus Area | Paragraphs |
  |---|------|------------|------------|
  | 1 | 📝 English | Motivational & software wisdom | 10 |
  | 2 | ⚡ JS Code | ES6+, async/await, DOM, array methods | 10 |
  | 3 | ✨ Shayari | Inspiring Hinglish poetry | 10 |
  | 4 | 🐍 Python | Python syntax, comprehensions, classes | 10 |
  | 5 | 🎨 HTML & CSS | Semantic tags, Flexbox, Grid, media queries | 10 |
  | 6 | ⚛️ React & MERN | Hooks (`useState`, `useEffect`), Express routes | 10 |
  | 7 | 🤖 Tech & AI | AI, Cloud, Cybersecurity, Open Source | 10 |
  | 8 | 💬 Hinglish | Relatable developer & student life | 10 |
  | 9 | 🔢 Numbers & Symbols | Emails, URLs, JSON, Regex, punctuation drills | 10 |
  | 10 | 📖 Story Mode | Short engaging stories for flow typing | 10 |
- **4 Built-in Sound Packs (Zero-Dependency Web Audio API):**
  - 🤡 **Funny Cartoon:** Rising bubble-pop on combos, mini celebration ding every 15 keys, hilarious cartoon *quack/womp* + box shake on mistakes, and comedic victory fanfare!
  - ⌨️ **Mechanical Keyboard:** Tactile clicky switch audio.
  - 🎮 **Retro 8-Bit Arcade:** Classic coin blips and level-complete jingle.
  - 🔇 **Mute:** Silent mode anytime.
- **Custom Timer Options:** Choose between `30s`, `60s`, and `120s` sessions.
- **Personal Best Tracking:** Automatically saves your highest WPM per mode in `localStorage`.
- **Live Feedback:** Green/red character highlighting, active cursor underline, live progress bar, WPM, Accuracy, and Mistakes counter.
- **Post-Test Summary Modal:** Displays Net WPM, CPM, Accuracy, Mistakes, and New Personal Best alert.
- **Anti-Paste Protection & Full Backspace Support:** Fair testing with accurate error recalculation.
- **Responsive Dark UI:** Clean, distraction-free interface across desktop and mobile.

---

## 📂 Project Structure

```text
speedtype-pro/
├── index.html      # App layout, toolbar, typing box & result modal
├── style.css       # Dark theme styling, responsive grid & highlights
├── data.js         # 10 typing modes × 10 paragraphs (100 curated texts)
├── sounds.js       # Web Audio API funny, mechanical & 8-bit sound engine
├── script.js       # Typing engine, timer, WPM/CPM formulas & localStorage
├── README.md       # Project documentation
├── LICENSE         # MIT License
└── .gitignore      # Ignored system/editor files
```

---

## 🚀 How to Run Locally

1. Clone or download this repository:
   ```bash
   git clone https://github.com/DharmendraAI/speedtype-pro.git
   cd speedtype-pro
   ```
2. Open `index.html` directly in your browser **or** use **Live Server** in VS Code.

---

## 🌐 Deploy Free on GitHub Pages

1. Upload all files inside `speedtype-pro/` to a new GitHub repository named `speedtype-pro`.
2. Go to **Repository Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/ (root)`, then click **Save**.
4. Your live app will be available at `https://dharmendraai.github.io/speedtype-pro/`.

---

## 🧮 WPM & Accuracy Formulas

- **Net WPM:** `((Typed Characters - Mistakes) / 5) / (Elapsed Seconds / 60)`
- **Accuracy:** `((Typed Characters - Mistakes) / Typed Characters) × 100`

---

## 👨‍💻 Author

**Dharmendra Kumar**  
GitHub: [@DharmendraAI](https://github.com/DharmendraAI)  
LinkedIn: [linkedin.com/in/dharmendra-kumar78](https://linkedin.com/in/dharmendra-kumar78)
