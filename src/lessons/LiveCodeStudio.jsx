// LiveCodeStudio.jsx
// Built-in in-browser HTML + JavaScript live coding studio so the instructor never needs to leave the website.
// Includes preset HTML/JS files from the session and a 1-click "Link script.js -> index.html" toggle!

import { useState, useEffect, useMemo } from 'react';

const TEMPLATES = [
  {
    id: 'basic-html',
    label: '01. Basic HTML Page',
    html: `<h1>Hello, IgniteX!</h1>
<p>HTML is the skeleton of the page.</p>
<a href="https://react.dev" target="_blank">Learn React →</a>
<br /><br />
<button id="btn">Click me</button>`,
    js: `// Click "Link script.js → index.html" to make this button respond!
const btn = document.getElementById('btn');
btn.addEventListener('click', () => {
  btn.textContent = 'Clicked! JS is linked 🎉';
  console.log('Button was clicked!');
});`,
  },
  {
    id: 'plain-counter',
    label: '02. Plain JS Counter',
    html: `<h2>Count: <span id="count">0</span></h2>
<button id="plus">+1 Add</button>`,
    js: `let count = 0;
const countEl = document.getElementById('count');

document.getElementById('plus').addEventListener('click', () => {
  count++;
  countEl.textContent = count; // Manual DOM update!
  console.log('Updated count to:', count);
});`,
  },
  {
    id: 'async-fetch',
    label: '03. Async Fetch API',
    html: `<h3>Fetch Live Data</h3>
<button id="loadBtn">Get Todo #1</button>
<pre id="output">Click the button to fetch...</pre>`,
    js: `document.getElementById('loadBtn').addEventListener('click', async () => {
  const out = document.getElementById('output');
  out.textContent = 'Loading...';
  const res = await fetch('https://jsonplaceholder.typicode.com/todos/1');
  const data = await res.json();
  out.textContent = JSON.stringify(data, null, 2);
  console.log('Fetched:', data.title);
});`,
  },
];

export default function LiveCodeStudio({ onBack }) {
  const [activeTpl, setActiveTpl] = useState(TEMPLATES[1].id);
  const [htmlCode, setHtmlCode] = useState(TEMPLATES[1].html);
  const [jsCode, setJsCode] = useState(TEMPLATES[1].js);
  const [isJsLinked, setIsJsLinked] = useState(false);
  const [logs, setLogs] = useState([]);
  const [runKey, setRunKey] = useState(0);

  function loadTemplate(tpl) {
    setActiveTpl(tpl.id);
    setHtmlCode(tpl.html);
    setJsCode(tpl.js);
    setLogs([]);
    setRunKey((k) => k + 1);
  }

  // Listen for console.log messages sent from the preview iframe
  useEffect(() => {
    function onMessage(e) {
      if (e.data && e.data.type === 'studio-log') {
        setLogs((prev) => [...prev.slice(-5), e.data.text]);
      }
    }
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, []);

  // Build full HTML document for the iframe
  const srcDoc = useMemo(() => {
    const consoleBridge = `
      <script>
        const origLog = console.log;
        console.log = (...args) => {
          window.parent.postMessage({ type: 'studio-log', text: args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' ') }, '*');
          origLog(...args);
        };
      </script>
    `;
    const linkedScript = isJsLinked ? `<script>${jsCode}<\/script>` : '';

    return `<!DOCTYPE html>
<html>
  <head>
    <style>
      body { font-family: system-ui, sans-serif; padding: 18px; color: #161614; background: #ffffff; margin: 0; }
      button { padding: 8px 14px; border-radius: 8px; border: 1px solid #16161422; background: #eab949; font-weight: 600; cursor: pointer; }
      button:hover { background: #f0c257; }
      pre { background: #1b1b18; color: #f3f1ea; padding: 10px; border-radius: 8px; font-size: 12px; overflow-x: auto; }
      a { color: #b8861d; font-weight: 600; }
    </style>
    ${consoleBridge}
  </head>
  <body>
    ${htmlCode}
    ${linkedScript}
  </body>
</html>`;
  }, [htmlCode, jsCode, isJsLinked]);

  return (
    <div className="lesson-stack">
      <section className="glass panel">
        <div className="section-header" style={{ marginBottom: '14px' }}>
          <span className="section-tag">In-Browser Playground</span>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
            <h2 className="section-title">
              Live Code <em>Studio</em>
            </h2>

            {/* 1-Click Link JS to HTML button */}
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <button
                className={isJsLinked ? 'btn-funky' : 'btn-ghost'}
                onClick={() => {
                  setIsJsLinked((linked) => !linked);
                  setLogs([]);
                  setRunKey((k) => k + 1);
                }}
              >
                {isJsLinked ? '✓ script.js Linked to index.html' : '🔗 Link script.js → index.html (1-Click)'}
              </button>
              <button
                className="btn-ghost"
                onClick={() => {
                  setLogs([]);
                  setRunKey((k) => k + 1);
                }}
              >
                ↻ Re-Run
              </button>
            </div>
          </div>
          <p className="section-sub">
            Pick a preset HTML file, edit code live, and click <strong>Link script.js → index.html</strong> to connect JavaScript to the DOM in one click.
          </p>
        </div>

        {/* Preset File Selector */}
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '16px' }}>
          {TEMPLATES.map((tpl) => (
            <button
              key={tpl.id}
              onClick={() => loadTemplate(tpl)}
              className={activeTpl === tpl.id ? 'btn-funky' : 'btn-ghost'}
              style={{ padding: '7px 14px', fontSize: '0.82rem' }}
            >
              {tpl.label}
            </button>
          ))}
        </div>

        {/* Editors: index.html + script.js */}
        <div className="grid-2" style={{ marginBottom: '16px' }}>
          <div className="glass-sm card-inner" style={{ gap: '8px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span className="card-label">index.html</span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                Structure
              </span>
            </div>
            <textarea
              value={htmlCode}
              onChange={(e) => setHtmlCode(e.target.value)}
              spellCheck={false}
              style={{
                width: '100%',
                minHeight: '175px',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.8rem',
                lineHeight: 1.5,
                padding: '12px',
                borderRadius: '12px',
                border: '1px solid rgba(22,22,20,0.14)',
                background: '#1b1b18',
                color: '#f3f1ea',
                resize: 'vertical',
              }}
            />
          </div>

          <div className="glass-sm card-inner" style={{ gap: '8px', opacity: isJsLinked ? 1 : 0.78 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span className="card-label">script.js</span>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.72rem',
                  color: isJsLinked ? 'var(--gold-deep)' : 'var(--text-muted)',
                  fontWeight: 600,
                }}
              >
                {isJsLinked ? '● LINKED' : '○ NOT LINKED YET'}
              </span>
            </div>
            <textarea
              value={jsCode}
              onChange={(e) => setJsCode(e.target.value)}
              spellCheck={false}
              style={{
                width: '100%',
                minHeight: '175px',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.8rem',
                lineHeight: 1.5,
                padding: '12px',
                borderRadius: '12px',
                border: '1px solid rgba(22,22,20,0.14)',
                background: '#1b1b18',
                color: '#f3f1ea',
                resize: 'vertical',
              }}
            />
          </div>
        </div>

        {/* Live Browser Output + Console */}
        <div className="grid-2">
          <div className="glass-sm card-inner" style={{ gap: '8px' }}>
            <span className="card-label">Live Browser Preview</span>
            <iframe
              key={runKey}
              title="Live HTML & JS Preview"
              srcDoc={srcDoc}
              sandbox="allow-scripts"
              style={{
                width: '100%',
                height: '180px',
                borderRadius: '12px',
                border: '1px solid rgba(22, 22, 20, 0.12)',
                background: '#ffffff',
              }}
            />
          </div>

          <div className="glass-sm card-inner" style={{ gap: '8px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="card-label">Console Output</span>
              <button
                className="btn-ghost"
                style={{ padding: '2px 8px', fontSize: '0.72rem' }}
                onClick={() => setLogs([])}
              >
                Clear
              </button>
            </div>
            <pre className="code-chip" style={{ height: '180px', margin: 0 }}>
              {logs.length > 0
                ? logs.map((l, i) => `> ${l}`).join('\n')
                : isJsLinked
                  ? '// Console ready. Interact with the preview to see console.log() output!'
                  : '// Tip: Click "Link script.js → index.html" above to run JavaScript!'}
            </pre>
          </div>
        </div>
      </section>

      <div className="lesson-footer">
        <button className="btn-ghost" onClick={onBack}>
          ← Back to Lessons
        </button>
      </div>
    </div>
  );
}
