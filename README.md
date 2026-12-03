# WebDev.Init() — Frontend Live Session

An interactive, visual **React + Express** teaching website built for live web development workshops. Every lesson pairs a plain-English explanation and topic cheat sheet with a live interactive demo, the real source code behind it, and a "Try It Yourself" prompt—so learners can understand everything from basic HTML & JavaScript to React Hooks and full-stack HTTP requests without leaving the browser.

---

## Features

- **10 Guided Interactive Lessons** with sidebar navigation and Previous/Next controls
- **Per-Topic Cheat Sheets** inside every lesson + a dedicated **React & JS Cheat Sheet** page
- **Live Code Studio** built right into the browser (`index.html` + `script.js` editors, preset templates, **1-click JS-to-HTML linking**, live preview, and console output)
- **Session Glossary (A–Z)** with searchable, one-sentence definitions for every term
- **Real Express.js Backend** (`http://localhost:3001`) powering live `GET` / `POST` / `404` HTTP and `fetch()` demos

---

## Lesson Roadmap

| # | Lesson | What You Learn |
|---|--------|----------------|
| 01 | **What is web development?** | Browser, Server, and the HTTP Request–Response cycle |
| 02 | **Components & Props** | Reusable `<BookCard />` components, component types, and read-only props |
| 03 | **State & Lists** | `useState`, immutable array updates (`...spread`, `.map()`, `.filter()`), `key`, and conditional rendering |
| 04 | **Hooks & Custom Hooks** | `useState`, all 3 forms of `useEffect`, Rules of Hooks, and reusing logic with `useCounter` |
| 05 | **How React Works** | `UI = f(state)`, Virtual DOM, and live render counting (state vs plain variables) |
| 06 | **Events: Plain JS vs React** | `getElementById` + `addEventListener` vs `onClick` + state, plus passing functions as props |
| 07 | **HTTP Requests** | `GET`, `POST`, URLs, headers, bodies, status codes (`200`, `201`, `404`), and JSON |
| 08 | **Fetching Data in React** | Calling `fetch()` inside `useEffect` with Loading, Success, and Error states |
| 09 | **Node.js & Express** | Node runtime vs Express framework, routes, middleware, and live exposed routes |
| 10 | **Putting It All Together** | Interactive 5-step full-stack flow from Browser → React → Express → JSON → Screen |
| — | **Live Code Studio** | In-browser HTML + JS playground with 1-click `script.js → index.html` linking |
| — | **React & JS Cheat Sheet** | Quick-reference syntax cards & "Differences Worth Knowing" |
| — | **Glossary (A–Z)** | Searchable definitions for all 23 core web development terms |

---

## Prerequisites

- [Node.js](https://nodejs.org/) (v18+ recommended; includes `npm`)

---

## Setup & Running (Two Terminal Windows)

### 1. Clone & Install Dependencies
```bash
git clone https://github.com/davy-anii/webdev.git
cd webdev
npm install
```

### 2. Terminal 1 — Start the Express Backend Server
The Express server runs on `http://localhost:3001` and powers the HTTP, Fetch, and Node/Express demos (Lessons 7, 8, 9, and 10).
```bash
npm run server
```

### 3. Terminal 2 — Start the React Frontend App
The Vite dev server runs on `http://localhost:5173` (or the next available port printed in your terminal).
```bash
npm run dev
```

Open the **Local** URL printed in Terminal 2 in your browser to explore or present the lessons!

---

## Express API Endpoints (`http://localhost:3001`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/tasks` | Returns the student to-do list |
| `POST` | `/api/tasks` | Adds a new task (`{ "title": "..." }`) |
| `GET` | `/api/roster` | Returns the sample class roster |
| `GET` | `/api/routes` | Lists all exposed Express routes |

---

## Project Structure

```text
├── index.html                  # App entry HTML
├── package.json                # Scripts (dev, server, build) & dependencies
├── server/
│   └── index.js                # Express.js API server (port 3001)
└── src/
    ├── App.jsx                 # Main shell, topbar, and lesson router
    ├── index.css               # Warm editorial-morphism theme & layout styles
    ├── components/
    │   ├── CodeBlock.jsx       # Syntax block with Copy button
    │   ├── LessonLayout.jsx    # Shared lesson template + Topic Cheat Sheet
    │   └── SidebarNav.jsx      # Clickable session roadmap
    └── lessons/
        ├── Lesson1WebDev.jsx   # Lessons 1–10
        ├── ...
        ├── LiveCodeStudio.jsx  # In-browser HTML + JS playground
        ├── QuickRefPage.jsx    # React & JS Cheat Sheet
        └── GlossaryPage.jsx    # Searchable A–Z Glossary
```
