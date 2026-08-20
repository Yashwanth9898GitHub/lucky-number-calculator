# 🍀 Lucky Number Calculator

A lightweight, client-side web app that calculates a numerology-style "lucky number" from the last 4 digits of your vehicle registration number — with history, sharing, and light/dark themes.

**Live concept:** Enter the last 4 digits of your bike/vehicle number, and the app reduces them to a single digit (1–9) along with a short meaning for that number.

---

## ✨ Features

- **Instant calculation** — digit-sum (digital root) style reduction of a 4-digit number to a single lucky number (1–9)
- **Input validation** — numeric-only filtering, 4-digit limit, live character counter, inline error messages
- **Number meanings** — each lucky number (1–9) comes with a short numerology-style description
- **Recent history** — last 8 searches saved locally (via `localStorage`), click any entry to reuse it, or clear all
- **Copy & Share** — copy the result to your clipboard or share it via the native Web Share API (mobile-friendly)
- **Light / dark theme** — toggle button with preference saved in `localStorage`, defaults to your OS theme
- **Responsive & accessible** — mobile-first layout, semantic labels, `aria-live` regions, reduced-motion support
- **No build step, no dependencies** — plain HTML, CSS, and vanilla JavaScript

## 🚀 Getting Started

No installation required — this is a static site.

1. Clone the repo:
   ```bash
   git clone https://github.com/<your-username>/lucky-number-calculator.git
   cd lucky-number-calculator
   ```
2. Open `wt.html` directly in a browser, **or** serve it locally:
   ```bash
   npx serve .
   ```

## 📦 Deployment

This project includes a `vercel.json` for zero-config deployment on [Vercel](https://vercel.com):

```bash
npm i -g vercel
vercel
```

## 🗂️ Project Structure

```
.
├── wt.html        # Main HTML page (markup & structure)
├── cal.js         # App logic — validation, calculation, history, theme, share/copy
├── style.css      # Styling — theming, layout, animations
├── vercel.json    # Vercel deployment configuration
└── 3592227.jpg    # Background image
```

## 🧮 How It Works

The lucky number is derived using a digital-root-style formula:

```
result = (number % 9 === 0) ? 9 : number % 9
```

For example, `4521` → `4 + 5 + 2 + 1 = 12` → `1 + 2 = 3`, so the lucky number is **3**.

## 🛠️ Tech Stack

- HTML5
- CSS3 (custom properties, backdrop-filter, animations)
- Vanilla JavaScript (ES5+, no frameworks)
- `localStorage` for history & theme persistence
- Web Share API / Clipboard API for sharing results

## 📄 License

This project is released for personal/educational use. Add a license of your choice (e.g., MIT) if you plan to distribute it publicly.

## © Copyright

© 2026 Lucky_No
