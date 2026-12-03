// Lesson8FetchingReact.jsx
// Demonstrates fetching data in React inside useEffect, handling loading, success, and error states.

import { useState, useEffect } from 'react';
import LessonLayout from '../components/LessonLayout';

export default function Lesson8FetchingReact(navProps) {
  const [students, setStudents] = useState([]);
  const [status, setStatus] = useState('loading'); // 'loading' | 'success' | 'error'
  const [errorMsg, setErrorMsg] = useState('');
  const [endpoint, setEndpoint] = useState('http://localhost:3001/api/roster');
  const [trigger, setTrigger] = useState(0);

  useEffect(() => {
    let isMounted = true;

    async function loadRoster() {
      setStatus('loading');
      setErrorMsg('');
      try {
        const res = await fetch(endpoint);
        if (!res.ok) {
          throw new Error(`Server replied with status ${res.status}`);
        }
        const data = await res.json();
        if (isMounted) {
          setStudents(data.students || []);
          setStatus('success');
        }
      } catch (err) {
        if (isMounted) {
          setErrorMsg(err.message);
          setStatus('error');
        }
      }
    }

    loadRoster();
    return () => {
      isMounted = false;
    };
  }, [endpoint, trigger]);

  return (
    <LessonLayout
      {...navProps}
      number={8}
      title="Fetching Data"
      italicWord="in React"
      cheatSheet={[
        { label: '1. Loading State', detail: 'Show a loading indicator while waiting so the screen never looks broken.' },
        { label: '2. Success State', detail: 'Save data with setState and render the UI once response.json() finishes.' },
        { label: '3. Error State', detail: 'Always check if (!res.ok) throw Error() because fetch ignores 404/500!' },
        { label: 'Async inside useEffect', detail: 'Define async function load() inside useEffect, then call load().' },
      ]}
      explanation={
        <>
          <p>
            When a component opens, we often want it to load data from a server automatically. We
            put our <code>fetch</code> call inside <span className="term-pill">useEffect</span> with
            an empty dependency array <code>[]</code> so it runs once when the component first
            appears.
          </p>
          <p>
            Every real-world fetch has <strong>three states</strong>: (1){' '}
            <span className="term-pill">Loading</span> (so the user sees a spinner instead of a
            blank screen), (2) <span className="term-pill">Success</span> (we show the data), and
            (3) <span className="term-pill">Error</span> (if the internet drops or the server
            crashes, we show a helpful message instead of breaking the page).
          </p>
        </>
      }
      demo={
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <button
              className="btn-funky"
              onClick={() => {
                setEndpoint('http://localhost:3001/api/roster');
                setTrigger((t) => t + 1);
              }}
            >
              Fetch Class Roster (Success)
            </button>
            <button
              className="btn-ghost"
              onClick={() => {
                setEndpoint('http://localhost:3001/api/broken-url');
                setTrigger((t) => t + 1);
              }}
            >
              Test Error State (404)
            </button>
          </div>

          <div className="glass-sm card-inner">
            <span className="card-label">Current UI State: {status.toUpperCase()}</span>

            {status === 'loading' && (
              <p style={{ color: 'var(--gold-deep)', fontFamily: 'var(--font-mono)' }}>
                Loading class roster from Express...
              </p>
            )}

            {status === 'error' && (
              <p style={{ color: '#b91c1c', fontWeight: 500 }}>
                Error: {errorMsg}
              </p>
            )}

            {status === 'success' && (
              <div className="grid-3">
                {students.map((s) => (
                  <div
                    key={s.id}
                    style={{
                      padding: '10px 12px',
                      borderRadius: '10px',
                      background: 'rgba(22, 22, 20, 0.04)',
                      border: '1px solid rgba(22, 22, 20, 0.08)',
                    }}
                  >
                    <strong>{s.name}</strong>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      {s.major} · Year {s.year}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      }
      codeTitle="useEffect with Loading, Success, and Error"
      code={`useEffect(() => {
  async function loadRoster() {
    setStatus('loading');
    try {
      const res = await fetch('http://localhost:3001/api/roster');
      if (!res.ok) throw new Error('Status ' + res.status);
      const data = await res.json();
      setStudents(data.students);
      setStatus('success');
    } catch (err) {
      setErrorMsg(err.message);
      setStatus('error');
    }
  }
  loadRoster();
}, []);`}
      tryIt="Click 'Test Error State (404)' to see how a well-built React app handles a failed request gracefully, then click 'Fetch Class Roster' to recover."
    />
  );
}
