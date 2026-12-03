// Lesson4Hooks.jsx
// Explains Hooks, the 3 forms of useEffect (every render, mount [], dependency [id]),
// cleanup, the Rules of Hooks, and a Custom Hook (useCounter) shared by two components.

import { useState, useEffect } from 'react';
import LessonLayout from '../components/LessonLayout';

// Custom Hook: starts with "use" and bundles reusable state logic.
function useCounter(initialValue = 0) {
  const [count, setCount] = useState(initialValue);
  const increment = () => setCount((c) => c + 1);
  const decrement = () => setCount((c) => Math.max(0, c - 1));
  return { count, increment, decrement };
}

function LibrarySeats() {
  const { count, increment, decrement } = useCounter(12);
  return (
    <div className="glass-sm card-inner">
      <span className="card-label">Component A · useCounter(12)</span>
      <strong>Open Library Seats: {count}</strong>
      <div style={{ display: 'flex', gap: '8px' }}>
        <button className="btn-ghost" onClick={decrement}>-1</button>
        <button className="btn-funky" onClick={increment}>+1</button>
      </div>
    </div>
  );
}

function BorrowedBooks() {
  const { count, increment, decrement } = useCounter(2);
  return (
    <div className="glass-sm card-inner">
      <span className="card-label">Component B · useCounter(2)</span>
      <strong>Books Borrowed Today: {count}</strong>
      <div style={{ display: 'flex', gap: '8px' }}>
        <button className="btn-ghost" onClick={decrement}>-1</button>
        <button className="btn-funky" onClick={increment}>+1</button>
      </div>
    </div>
  );
}

export default function Lesson4Hooks(navProps) {
  const [seconds, setSeconds] = useState(0);
  const [selectedDay, setSelectedDay] = useState('Monday');
  const [effectLog, setEffectLog] = useState('Mounted! Waiting for day change...');

  // Form 1: Runs ONCE after first render ([]) + Cleanup on unmount
  useEffect(() => {
    const timer = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(timer);
  }, []);

  // Form 2: Runs whenever [selectedDay] changes
  useEffect(() => {
    setEffectLog(`useEffect([selectedDay]) ran because day changed to "${selectedDay}"`);
  }, [selectedDay]);

  return (
    <LessonLayout
      {...navProps}
      number={4}
      title="React"
      italicWord="Hooks"
      cheatSheet={[
        { label: 'useEffect(fn)', detail: 'Runs after EVERY render (rarely needed).' },
        { label: 'useEffect(fn, [])', detail: 'Runs ONCE after the first render (great for fetching data).' },
        { label: 'useEffect(fn, [id])', detail: 'Runs on first render AND whenever id changes.' },
        { label: 'Rules of Hooks', detail: 'Only call hooks at the top level of a component or custom hook.' },
      ]}
      explanation={
        <>
          <p>
            A <span className="term-pill">Hook</span> is a special React function whose name starts
            with <strong>&ldquo;use&rdquo;</strong>. It lets function components use React features
            like memory (<code>useState</code>) and side effects (<code>useEffect</code>).
          </p>
          <p>
            <span className="term-pill">useEffect</span> runs code <em>after</em> the screen renders
            (for timers, API calls, or <code>localStorage</code>). Its second argument—the{' '}
            <strong>dependency array</strong>—controls when it runs: no array = after every render;{' '}
            <code>[]</code> = once on mount; <code>[day]</code> = whenever <code>day</code> changes.
            Forgetting <code>[]</code> when setting state inside an effect causes an infinite loop!
          </p>
          <p>
            <strong>Rules of Hooks:</strong> (1) Call hooks only at the top level—never inside{' '}
            <code>if</code>, loops, or nested functions. (2) Call hooks only inside React
            components or <span className="term-pill">Custom Hooks</span> (like{' '}
            <code>useCounter</code>).
          </p>
        </>
      }
      demo={
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {/* Interactive useEffect forms */}
          <div className="grid-2">
            <div className="glass-sm card-inner">
              <span className="card-label">useEffect(..., []) · Runs Once + Cleanup</span>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.9rem' }}>Live Timer on this lesson:</span>
                <strong style={{ fontFamily: 'var(--font-mono)', fontSize: '1.1rem', color: 'var(--gold-deep)' }}>
                  {seconds}s
                </strong>
              </div>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                Returns <code>clearInterval</code> to stop the timer when you leave.
              </span>
            </div>

            <div className="glass-sm card-inner">
              <span className="card-label">useEffect(..., [selectedDay]) · Runs on Change</span>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {['Monday', 'Wednesday', 'Friday'].map((day) => (
                  <button
                    key={day}
                    className={selectedDay === day ? 'btn-funky' : 'btn-ghost'}
                    style={{ padding: '6px 12px', fontSize: '0.8rem' }}
                    onClick={() => setSelectedDay(day)}
                  >
                    {day}
                  </button>
                ))}
              </div>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: 'var(--gold-deep)' }}>
                {effectLog}
              </span>
            </div>
          </div>

          {/* Two independent components sharing custom hook useCounter */}
          <div className="grid-2">
            <LibrarySeats />
            <BorrowedBooks />
          </div>
        </div>
      }
      codeTitle="The 3 Forms of useEffect + Custom Hook"
      code={`// 1. Three forms of useEffect:
useEffect(() => { /* runs after EVERY render */ });
useEffect(() => { /* runs ONCE on mount */ }, []);
useEffect(() => { /* runs when selectedDay changes */ }, [selectedDay]);

// 2. Custom Hook: reuse logic in multiple components
function useCounter(initialValue = 0) {
  const [count, setCount] = useState(initialValue);
  const increment = () => setCount(c => c + 1);
  return { count, increment };
}`}
      tryIt="Click Monday / Wednesday / Friday to trigger useEffect([selectedDay]), then click +1 on Open Library Seats to see how each component gets its own memory from useCounter."
    />
  );
}
