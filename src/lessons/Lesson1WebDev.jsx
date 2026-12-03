// Lesson1WebDev.jsx
// Explains the Browser, the Server, and the Request-Response cycle with an interactive diagram.

import { useState } from 'react';
import LessonLayout from '../components/LessonLayout';

const STEPS = [
  { id: 'idle', label: 'Ready', text: 'Click "Send Request" to watch how a web page loads data.' },
  { id: 'browser-send', label: '1. Browser asks', text: 'The Browser (your laptop) sends a Request: "Please give me the class roster."' },
  { id: 'server-work', label: '2. Server thinks', text: 'The Server (a computer running 24/7) receives the request and prepares the data.' },
  { id: 'server-reply', label: '3. Server replies', text: 'The Server sends back a Response containing the data (usually as JSON text).' },
  { id: 'browser-show', label: '4. Browser draws', text: 'The Browser receives the Response and updates what you see on screen.' },
];

export default function Lesson1WebDev(navProps) {
  const [stepIndex, setStepIndex] = useState(0);

  function runCycle() {
    if (stepIndex > 0 && stepIndex < 4) return;
    setStepIndex(1);
    setTimeout(() => setStepIndex(2), 850);
    setTimeout(() => setStepIndex(3), 1700);
    setTimeout(() => setStepIndex(4), 2550);
  }

  const current = STEPS[stepIndex];

  return (
    <LessonLayout
      {...navProps}
      number={1}
      title="What is"
      italicWord="web development?"
      cheatSheet={[
        { label: 'Frontend (Browser)', detail: 'What users see & click. Built with HTML, CSS, JS, and React.' },
        { label: 'Backend (Server)', detail: 'Holds rules, auth, and logic. Built with Node.js and Express.' },
        { label: 'Database (Storage)', detail: 'Stores data permanently in the cloud (e.g. MongoDB, Postgres).' },
        { label: 'Security Rule', detail: 'Anyone can read frontend code via F12. Keep secrets on the server!' },
      ]}
      explanation={
        <>
          <p>
            Every website is a conversation between two computers. The{' '}
            <span className="term-pill">Browser</span> (like Chrome or Safari on your device) is
            what you see and click. It is called the <strong>frontend</strong>.
          </p>
          <p>
            The <span className="term-pill">Server</span> is a computer somewhere else that stores
            data, checks passwords, and enforces rules. It is called the <strong>backend</strong>.
          </p>
          <p>
            Whenever you click a link or submit a form, the browser sends a{' '}
            <span className="term-pill">Request</span> to the server, and the server sends back a{' '}
            <span className="term-pill">Response</span>. This back-and-forth is the{' '}
            <strong>request-response cycle</strong>.
          </p>
        </>
      }
      demo={
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
            <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
              {current.text}
            </span>
            <button className="btn-funky" onClick={runCycle}>
              {stepIndex > 0 && stepIndex < 4 ? 'Cycle Running...' : 'Send Request →'}
            </button>
          </div>

          <div className="grid-3" style={{ alignItems: 'center' }}>
            <div className={`glass-sm card-inner ${stepIndex === 1 || stepIndex === 4 ? 'active-layer' : ''}`}>
              <span className="card-label">Frontend</span>
              <strong>Your Browser</strong>
              <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                Draws buttons, text, and layouts using HTML, CSS &amp; React.
              </span>
            </div>

            <div className="glass-sm card-inner" style={{ textAlign: 'center' }}>
              <span className="card-label">Network</span>
              <strong>
                {stepIndex === 1 && 'Request ───→'}
                {stepIndex === 3 && '←─── Response'}
                {(stepIndex === 0 || stepIndex === 2 || stepIndex === 4) && 'HTTP / Internet'}
              </strong>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                {current.label}
              </span>
            </div>

            <div className={`glass-sm card-inner ${stepIndex === 2 ? 'active-layer' : ''}`}>
              <span className="card-label">Backend</span>
              <strong>The Server</strong>
              <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                Listens for requests, reads data, and sends back JSON.
              </span>
            </div>
          </div>
        </div>
      }
      codeTitle="How a Browser talks to a Server"
      code={`// 1. Browser sends a Request to the Server's address (URL)
const response = await fetch('http://localhost:3001/api/roster');

// 2. Server sends back a Response (JSON text), and Browser reads it
const students = await response.json();
console.log(students);`}
      tryIt="Press F12 (or Right-Click → Inspect) in your browser, open the Network tab, and refresh this page. Every row you see is a Request your browser just sent to a Server!"
    />
  );
}
