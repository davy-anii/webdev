// GlossaryPage.jsx
// Lists every technical term introduced across Lessons 1-10 with a plain-English one-sentence definition.

import { useState } from 'react';

const TERMS = [
  { term: 'Browser', def: 'The program on your device (like Chrome or Safari) that displays websites and runs frontend code.' },
  { term: 'Server', def: 'A computer that listens for requests over the network, processes rules, and sends back data.' },
  { term: 'Request', def: 'A message sent by the browser asking a server for data or asking it to save something.' },
  { term: 'Response', def: 'The reply a server sends back to the browser, containing a status code and usually JSON data.' },
  { term: 'Component', def: 'A reusable JavaScript function in React whose name starts with a capital letter and returns UI.' },
  { term: 'JSX', def: 'A syntax that lets you write HTML-like tags directly inside JavaScript.' },
  { term: 'Props', def: 'Read-only inputs passed from a parent component down to a child component.' },
  { term: 'State', def: 'A component’s own private memory that triggers a screen update when changed.' },
  { term: 'useState', def: 'A React hook that creates a state variable and a setter function to update it.' },
  { term: 'Hook', def: 'A special React function starting with "use" that lets components use state, effects, or reusable logic.' },
  { term: 'useEffect', def: 'A React hook that runs side-effect code (like fetching data or starting a timer) after a render.' },
  { term: 'Custom Hook', def: 'Your own "useSomething" function that bundles hook logic so multiple components can reuse it.' },
  { term: 'Re-render', def: 'When React runs a component function again because its state or props changed.' },
  { term: 'Virtual DOM', def: 'React’s lightweight in-memory copy of the page used to figure out the smallest update needed.' },
  { term: 'Event', def: 'A user action in the browser, such as clicking a button (onClick) or typing in an input (onChange).' },
  { term: 'HTTP', def: 'The standard rulebook browsers and servers use to send requests and responses.' },
  { term: 'GET & POST', def: 'HTTP methods where GET asks to read data and POST sends new data to the server.' },
  { term: 'Status Code', def: 'A 3-digit number in a server response (200 = OK, 404 = Not Found, 500 = Server Error).' },
  { term: 'JSON', def: 'A lightweight plain-text format for data that looks like JavaScript objects and arrays.' },
  { term: 'Node.js', def: 'A runtime that lets JavaScript run outside the browser on a computer or server.' },
  { term: 'Express', def: 'A minimal web framework built on Node.js that makes creating API routes and middleware simple.' },
  { term: 'Route', def: 'A URL path and HTTP method (like GET /api/tasks) that a server listens for and responds to.' },
  { term: 'Middleware', def: 'A helper function in Express that runs before your route handler, such as parsing JSON bodies.' },
];

export default function GlossaryPage({ onBack }) {
  const [query, setQuery] = useState('');

  const filtered = TERMS.filter(
    (item) =>
      item.term.toLowerCase().includes(query.toLowerCase()) ||
      item.def.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="lesson-stack">
      <section className="glass panel">
        <div className="section-header" style={{ marginBottom: '14px' }}>
          <span className="section-tag">Reference · A–Z</span>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
            <h2 className="section-title">
              Session <em>Glossary</em>
            </h2>
            <input
              className="input-glass"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search terms..."
              style={{ minWidth: '220px' }}
            />
          </div>
          <p className="section-sub">
            Every technical term from Lessons 1–10 in one plain-English sentence.
          </p>
        </div>

        <div className="grid-2">
          {filtered.map((item) => (
            <div key={item.term} className="glass-sm card-inner" style={{ gap: '6px' }}>
              <strong style={{ fontSize: '1.02rem', color: 'var(--charcoal)' }}>
                {item.term}
              </strong>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                {item.def}
              </p>
            </div>
          ))}
        </div>
      </section>

      <div className="lesson-footer">
        <button className="btn-ghost" onClick={onBack}>
          ← Back to Lesson 10
        </button>
      </div>
    </div>
  );
}
