// server/index.js
// A minimal Express.js backend server that powers the HTTP & Fetch demos in Lessons 7, 8, 9, and 10.

import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 3001;

// Middleware: allow requests from our React app (running on Vite) and parse JSON request bodies
app.use(cors());
app.use(express.json());

// In-memory sample data (resets when the server restarts)
const studentTasks = [
  { id: 1, title: 'Install Node.js and VS Code', done: true },
  { id: 2, title: 'Build my first React component', done: false },
];

const classRoster = [
  { id: 1, name: 'Asha Sen', major: 'Computer Science', year: 1 },
  { id: 2, name: 'Kabir Das', major: 'Information Tech', year: 1 },
  { id: 3, name: 'Meera Roy', major: 'Electronics', year: 1 },
];

// Route 1: GET all student tasks
app.get('/api/tasks', (req, res) => {
  res.json({ tasks: studentTasks });
});

// Route 2: POST a new student task
app.post('/api/tasks', (req, res) => {
  const { title } = req.body;
  if (!title || !title.trim()) {
    return res.status(400).json({ error: 'Task title is required.' });
  }
  const newTask = { id: Date.now(), title: title.trim(), done: false };
  studentTasks.push(newTask);
  res.status(201).json({ message: 'Task created!', task: newTask });
});

// Route 3: GET the class roster
app.get('/api/roster', (req, res) => {
  res.json({ students: classRoster });
});

// Route 4: List all routes this Express server exposes (used in Lesson 9)
app.get('/api/routes', (req, res) => {
  res.json({
    routes: [
      { method: 'GET', path: '/api/tasks', description: 'Returns the student to-do list' },
      { method: 'POST', path: '/api/tasks', description: 'Adds a new task to the list' },
      { method: 'GET', path: '/api/roster', description: 'Returns the first-year class roster' },
      { method: 'GET', path: '/api/routes', description: 'Lists all exposed Express routes' },
    ],
  });
});

// Catch-all 404 handler for unknown routes (returns clean JSON instead of HTML)
app.use((req, res) => {
  res.status(404).json({ error: `Route ${req.method} ${req.originalUrl} not found` });
});

app.listen(PORT, () => {
  console.log(`Express teaching server running at http://localhost:${PORT}`);
});
