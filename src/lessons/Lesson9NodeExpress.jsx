// Lesson9NodeExpress.jsx
// Explains Node.js vs Express.js, routes, and middleware, plus fetches the live routes from Express.

import { useState, useEffect } from 'react';
import LessonLayout from '../components/LessonLayout';

export default function Lesson9NodeExpress(navProps) {
  const [routes, setRoutes] = useState([]);
  const [error, setError] = useState('');

  async function loadRoutes() {
    setError('');
    try {
      const res = await fetch('http://localhost:3001/api/routes');
      const data = await res.json();
      setRoutes(data.routes || []);
    } catch {
      setError('Express server is not running on port 3001.');
    }
  }

  useEffect(() => {
    loadRoutes();
  }, []);

  return (
    <LessonLayout
      {...navProps}
      number={9}
      title="Node.js &"
      italicWord="Express"
      cheatSheet={[
        { label: 'Node.js Runtime', detail: 'Lets you run JavaScript outside the browser on your computer/server.' },
        { label: 'Express Framework', detail: 'Built on Node.js; simplifies URL routing, JSON replies, and middleware.' },
        { label: 'Routes', detail: 'app.get("/path", fn) and app.post("/path", fn) handle specific URLs.' },
        { label: 'Middleware', detail: 'app.use(express.json()) & app.use(cors()) run before your routes.' },
      ]}
      explanation={
        <>
          <p>
            Originally, JavaScript could only run inside a browser.{' '}
            <span className="term-pill">Node.js</span> is a <strong>runtime</strong>—a program that
            lets you run JavaScript directly on your computer or a server, outside the browser.
          </p>
          <p>
            <span className="term-pill">Express</span> is a lightweight <strong>framework</strong>{' '}
            built on top of Node.js. Raw Node makes you check URLs and parse JSON by hand. Express
            gives you clean <span className="term-pill">Routes</span> (e.g.,{' '}
            <code>app.get(&apos;/api/tasks&apos;, ...)</code>) and{' '}
            <span className="term-pill">Middleware</span> (helper functions like{' '}
            <code>express.json()</code> that run before your route to read incoming JSON).
          </p>
        </>
      }
      demo={
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {/* Side-by-side comparison */}
          <div className="grid-2">
            <div className="glass-sm card-inner">
              <span className="card-label">Raw Node.js (More manual work)</span>
              <pre className="code-chip">{`import http from 'http';

const server = http.createServer((req, res) => {
  if (req.url === '/api/hello' && req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ msg: 'Hello!' }));
  }
});
server.listen(3001);`}</pre>
            </div>

            <div className="glass-sm card-inner">
              <span className="card-label">Express.js (Clean &amp; readable)</span>
              <pre className="code-chip">{`import express from 'express';

const app = express();
app.use(express.json()); // Middleware

app.get('/api/hello', (req, res) => {
  res.json({ msg: 'Hello!' });
});
app.listen(3001);`}</pre>
            </div>
          </div>

          {/* Live routes exposed by our Express server */}
          <div className="glass-sm card-inner">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="card-label">Live Routes Exposed by Our Express Server</span>
              <button className="btn-ghost" onClick={loadRoutes} style={{ padding: '5px 12px' }}>
                Refresh Routes
              </button>
            </div>

            {error ? (
              <p style={{ color: '#b91c1c', fontSize: '0.88rem' }}>{error}</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {routes.map((r, idx) => (
                  <div
                    key={idx}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: '9px 12px',
                      borderRadius: '10px',
                      background: 'rgba(22, 22, 20, 0.04)',
                      border: '1px solid rgba(22, 22, 20, 0.08)',
                      fontSize: '0.86rem',
                    }}
                  >
                    <div>
                      <span
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontWeight: 600,
                          background: r.method === 'POST' ? 'var(--gold)' : 'var(--stone)',
                          padding: '2px 8px',
                          borderRadius: '6px',
                          marginRight: '10px',
                          fontSize: '0.75rem',
                        }}
                      >
                        {r.method}
                      </span>
                      <code>{r.path}</code>
                    </div>
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>
                      {r.description}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      }
      codeTitle="server/index.js (Middleware + Route)"
      code={`app.use(cors());         // Middleware: allow React (port 5173) to talk to Express (3001)
app.use(express.json()); // Middleware: automatically parse JSON request bodies

app.get('/api/routes', (req, res) => {
  res.json({ routes: [...] });
});`}
      tryIt="Compare the Raw Node.js box with the Express.js box above. Notice how Express turns 6 lines of manual URL checking and JSON stringifying into 3 clean lines!"
    />
  );
}
