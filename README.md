# 🐛 Emotion Debugger

## Problem
Many people, especially young professionals and students, fail to recognize their emotional state (stress, burnout, anxiety) in time and don't understand its root cause. Over time, this negatively affects mental health.

## Solution
**Emotion Debugger** is a web app that lets you "debug" your emotions the same way developers debug code. The user describes their current mood in plain text, and the system analyzes it to produce an "error type," a "stack trace," and an actionable "fix" (recommendation).

## Features
- ✅ Text-based emotional state analysis
- ✅ Compiler-style animated output (stack trace)
- ✅ Practical, actionable fixes for each detected "error"
- ✅ Fully responsive design (mobile & desktop)
- ✅ Frontend + Backend integration

## Tech Stack
- **Frontend:** HTML, CSS, Vanilla JavaScript
- **Backend:** Node.js, Express.js
- **Analysis:** Keyword-based rule engine (rule-based NLP)

## Project Structure
emotion-debugger/
├── frontend/
│ ├── index.html
│ ├── style.css
│ └── script.js
├── backend/
│ ├── server.js
│ ├── analyzer.js
│ └── package.json
├── README.md
└── .gitignore

## Installation & Setup

```bash
git clone https://github.com/lochinbekxusanov/emotion-debugger.git
cd emotion-debugger/backend
npm install
npm start
```

Once the server is running, open in your browser:

http://localhost:5000
The frontend is served automatically through the backend — no separate server needed.

## How It Works
1. The user describes their current emotional state in plain text
2. They click "Run Debugger"
3. The backend analyzes the text and identifies the matching "error type"
4. The result is displayed as an animated terminal output: error type → stack trace → suggested fixes

## Future Improvements
- Integration with a real AI/LLM API (Claude, GPT) for deeper analysis
- User history and mood-progress charts
- Multi-language support

## Team
Hack Devengers 1.0 — [Lochinbek Xusanov]


