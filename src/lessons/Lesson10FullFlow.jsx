// Lesson10FullFlow.jsx
// Interactive 5-step diagram putting everything together: Browser -> React -> fetch -> Express -> React UI.

import { useState } from 'react';
import LessonLayout from '../components/LessonLayout';

const FLOW_STEPS = [
  {
    step: 1,
    title: 'Browser loads React',
    actor: 'Browser',
    detail: 'You open the website. The browser downloads index.html and starts your React app.',
  },
  {
    step: 2,
    title: 'Click changes State',
    actor: 'React (onClick)',
    detail: 'You click "Load Student To-Dos". React runs your click handler and sets loading = true.',
  },
  {
    step: 3,
    title: 'React calls Express',
    actor: 'fetch() → HTTP GET',
    detail: 'React uses fetch("http://localhost:3001/api/tasks") to send an HTTP Request over the network.',
  },
  {
    step: 4,
    title: 'Express replies with JSON',
    actor: 'Node + Express',
    detail: 'Express matches the /api/tasks route, reads the tasks, and sends back Status 200 + JSON.',
  },
  {
    step: 5,
    title: 'React updates the screen',
    actor: 'React (useState)',
    detail: 'React receives the JSON, calls setTasks(data), re-renders, and draws the tasks on screen!',
  },
];

export default function Lesson10FullFlow(navProps) {
  const [activeStep, setActiveStep] = useState(1);
  const [tasks, setTasks] = useState([]);
  const [loaded, setLoaded] = useState(false);

  async function runLiveDemo() {
    setActiveStep(2);
    setTimeout(() => setActiveStep(3), 500);
    try {
      const res = await fetch('http://localhost:3001/api/tasks');
      setTimeout(() => setActiveStep(4), 900);
      const data = await res.json();
      setTimeout(() => {
        setTasks(data.tasks || []);
        setLoaded(true);
        setActiveStep(5);
      }, 1350);
    } catch {
      setLoaded(false);
    }
  }

  return (
    <LessonLayout
      {...navProps}
      number={10}
      title="Putting It All"
      italicWord="Together"
      cheatSheet={[
        { label: '1. Browser + React', detail: 'Renders components and listens for user clicks/events.' },
        { label: '2. fetch() + HTTP', detail: 'Sends GET/POST JSON requests to your backend server.' },
        { label: '3. Express + Node', detail: 'Matches the route, runs logic, and replies with JSON + status code.' },
        { label: '4. setState()', detail: 'Updates React memory and re-renders only what changed on screen.' },
      ]}
      explanation={
        <>
          <p>
            Every modern web app—from Instagram to your college portal—follows this exact 5-step
            loop. Step through the diagram below using <strong>Next Step</strong> while narrating,
            or click <strong>Run Live Full-Stack Flow</strong> to watch it happen with our real
            Express server!
          </p>
        </>
      }
      demo={
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <button
                className="btn-ghost"
                onClick={() => setActiveStep((s) => (s >= 5 ? 1 : s + 1))}
              >
                Highlight Next Step ({activeStep}/5)
              </button>
              <button className="btn-funky" onClick={runLiveDemo}>
                Run Live Full-Stack Flow
              </button>
            </div>
            {loaded && (
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--gold-deep)' }}>
                Loaded {tasks.length} tasks from Express!
              </span>
            )}
          </div>

          {/* 5-step visual pipeline */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {FLOW_STEPS.map((item) => {
              const isActive = activeStep === item.step;
              return (
                <button
                  key={item.step}
                  onClick={() => setActiveStep(item.step)}
                  className={`glass-sm ${isActive ? 'active-layer' : ''}`}
                  style={{
                    textAlign: 'left',
                    padding: '14px 18px',
                    cursor: 'pointer',
                    color: 'inherit',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '12px',
                    flexWrap: 'wrap',
                  }}
                >
                  <div>
                    <span className="card-label" style={{ marginRight: '10px' }}>
                      Step {item.step}
                    </span>
                    <strong>{item.title}</strong>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                      {item.detail}
                    </div>
                  </div>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.75rem',
                      padding: '4px 10px',
                      borderRadius: '999px',
                      background: isActive ? 'var(--gold)' : 'var(--stone)',
                    }}
                  >
                    {item.actor}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      }
      codeTitle="The Full Stack in 12 Lines"
      code={`// FRONTEND (React)
async function handleLoadClick() {
  const res = await fetch('http://localhost:3001/api/tasks'); // Step 3
  const data = await res.json();
  setTasks(data.tasks);                                       // Step 5
}

// BACKEND (Express)
app.get('/api/tasks', (req, res) => {
  res.json({ tasks: studentTasks });                          // Step 4
});`}
      tryIt="Click 'Run Live Full-Stack Flow' and watch Steps 2 → 3 → 4 → 5 light up in order as React fetches real data from Express!"
    />
  );
}
