// Lesson7HttpRequest.jsx
// Explains HTTP methods (GET, POST), URLs, headers, bodies, status codes (200, 404, 500), and JSON.
// Sends real requests to the local Express server on http://localhost:3001.

import { useState } from 'react';
import LessonLayout from '../components/LessonLayout';

const SERVER_URL = 'http://localhost:3001';

export default function Lesson7HttpRequest(navProps) {
  const [newTask, setNewTask] = useState('Finish Lab 1');
  const [lastRequest, setLastRequest] = useState(null);
  const [lastResponse, setLastResponse] = useState(null);

  async function sendRequest(method, path, bodyObj = null) {
    const url = `${SERVER_URL}${path}`;
    const options = {
      method,
      headers: { 'Content-Type': 'application/json' },
    };
    if (bodyObj) {
      options.body = JSON.stringify(bodyObj);
    }

    setLastRequest({ method, url, headers: options.headers, body: bodyObj });

    try {
      const res = await fetch(url, options);
      const data = await res.json();
      setLastResponse({ status: res.status, ok: res.ok, data });
    } catch {
      setLastResponse({
        status: 'NETWORK ERROR',
        ok: false,
        data: { error: 'Could not reach Express server. Is it running on port 3001?' },
      });
    }
  }

  return (
    <LessonLayout
      {...navProps}
      number={7}
      title="What is an"
      italicWord="HTTP Request?"
      cheatSheet={[
        { label: 'GET vs POST', detail: 'GET reads data from a server. POST sends new data in the body.' },
        { label: 'Headers & Body', detail: 'Headers describe the format (application/json); Body holds the payload.' },
        { label: 'Status Codes', detail: '200/201 = Success · 404 = Not Found · 500 = Server Error.' },
        { label: 'JSON.stringify / parse', detail: 'Converts JS objects ↔ JSON text when sending/receiving over HTTP.' },
      ]}
      explanation={
        <>
          <p>
            <span className="term-pill">HTTP</span> is the rulebook browsers and servers use to talk.
            Every request has a <strong>Method</strong> (<span className="term-pill">GET</span> asks
            for data; <span className="term-pill">POST</span> sends new data), a{' '}
            <strong>URL</strong> (the server address), <strong>Headers</strong> (extra info like
            &ldquo;I am sending JSON&rdquo;), and an optional <strong>Body</strong> (the data you
            send in a POST).
          </p>
          <p>
            The server replies with a <strong>Status Code</strong>: <code>200</code> /{' '}
            <code>201</code> means Success, <code>404</code> means Not Found, and <code>500</code>{' '}
            means Server Error. The data inside usually uses{' '}
            <span className="term-pill">JSON</span>—a plain-text format that looks like a JavaScript
            object.
          </p>
        </>
      }
      demo={
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center' }}>
            <button className="btn-funky" onClick={() => sendRequest('GET', '/api/tasks')}>
              GET /api/tasks (200)
            </button>

            <input
              className="input-glass"
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
              placeholder="Task title"
              style={{ minWidth: '170px' }}
            />
            <button
              className="btn-ghost"
              onClick={() => sendRequest('POST', '/api/tasks', { title: newTask })}
            >
              POST /api/tasks (201)
            </button>

            <button className="btn-ghost" onClick={() => sendRequest('GET', '/api/does-not-exist')}>
              GET /api/missing (404)
            </button>
          </div>

          <div className="grid-2">
            <div className="glass-sm card-inner">
              <span className="card-label">Request Sent</span>
              <pre className="code-chip" style={{ minHeight: '120px' }}>
                {lastRequest
                  ? JSON.stringify(lastRequest, null, 2)
                  : '// Click a button above to send a real HTTP request'}
              </pre>
            </div>

            <div className="glass-sm card-inner">
              <span className="card-label">
                Response Received {lastResponse ? `(Status: ${lastResponse.status})` : ''}
              </span>
              <pre className="code-chip" style={{ minHeight: '120px' }}>
                {lastResponse
                  ? JSON.stringify(lastResponse, null, 2)
                  : '// Express server response will appear here'}
              </pre>
            </div>
          </div>
        </div>
      }
      codeTitle="Sending GET and POST with fetch()"
      code={`// GET request: ask the server for the student to-do list
const res = await fetch('http://localhost:3001/api/tasks');
const tasks = await res.json();

// POST request: send a new task as JSON in the Body
await fetch('http://localhost:3001/api/tasks', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ title: '${newTask}' }),
});`}
      tryIt="Type a new task, click 'POST /api/tasks', and then click 'GET /api/tasks'. You will see your new task saved in the Express server's memory!"
    />
  );
}
