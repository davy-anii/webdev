// Lesson5HowReactWorks.jsx
// Explains UI = f(state) and demonstrates when React re-renders vs when it does not.

import { useState, useRef } from 'react';
import LessonLayout from '../components/LessonLayout';

export default function Lesson5HowReactWorks(navProps) {
  const [studentName, setStudentName] = useState('Riya');
  // useRef lets us count how many times this function ran without triggering another render
  const renderCount = useRef(0);
  renderCount.current += 1;

  // A plain JavaScript variable (NOT state) — changing this will NOT re-render the screen
  let plainVariable = 'Untracked';

  function changePlainVariable() {
    plainVariable = 'Changed!';
    alert(`plainVariable is now "${plainVariable}" in memory, but React did NOT re-render!`);
  }

  return (
    <LessonLayout
      {...navProps}
      number={5}
      title="How React"
      italicWord="Works"
      cheatSheet={[
        { label: 'Declarative UI', detail: 'Describe what the UI should look like for state; React handles DOM.' },
        { label: 'Virtual DOM', detail: 'Lightweight in-memory copy React uses to diff old vs new UI.' },
        { label: 'Re-render Trigger', detail: 'Happens ONLY when State changes, Props change, or Parent renders.' },
        { label: 'Plain Variables', detail: 'Changing a normal let variable does NOT trigger a re-render.' },
      ]}
      explanation={
        <>
          <p>
            The single most important idea in React is: <strong>UI is a function of state</strong>{' '}
            (<code>UI = f(state)</code>). That means your component is just a function that takes
            your current data and returns what the screen should look like.
          </p>
          <p>
            When you call a state setter (like <code>setStudentName</code>), React{' '}
            <span className="term-pill">re-renders</span>—it runs your component function again,
            compares the new output with the old one in memory (the{' '}
            <span className="term-pill">Virtual DOM</span>), and updates only the exact text or
            element that changed on the real page.
          </p>
          <p>
            If you change a normal JavaScript variable instead of state, React has no idea anything
            happened, so it does <strong>not</strong> re-render.
          </p>
        </>
      }
      demo={
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div className="glass-sm" style={{ padding: '18px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
            <div>
              <span className="card-label">Live Render Tracker</span>
              <div style={{ fontSize: '1.15rem', marginTop: '4px' }}>
                Hello, <strong>{studentName}</strong>!
              </div>
              <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                Plain variable on screen: <code>{plainVariable}</code>
              </div>
            </div>

            <div
              style={{
                padding: '10px 16px',
                borderRadius: '14px',
                background: 'var(--gold-soft)',
                border: '1px solid rgba(184, 134, 29, 0.3)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.88rem',
              }}
            >
              Renders: <strong>{renderCount.current}</strong>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <button
              className="btn-funky"
              onClick={() => setStudentName((n) => (n === 'Riya' ? 'Arjun' : 'Riya'))}
            >
              Change State (Triggers Re-render)
            </button>
            <button className="btn-ghost" onClick={changePlainVariable}>
              Change Normal Variable (No Re-render)
            </button>
          </div>
        </div>
      }
      codeTitle="State change vs Normal variable"
      code={`function Profile() {
  const [name, setName] = useState('Riya'); // React tracks this
  let plainVar = 'Untracked';               // React ignores this

  // 1. Triggers a re-render -> screen updates!
  <button onClick={() => setName('Arjun')}>Change State</button>

  // 2. Does NOT trigger a re-render -> screen stays the same!
  <button onClick={() => { plainVar = 'Changed'; }}>Change Normal Var</button>
}`}
      tryIt="Watch the 'Renders' badge. Click 'Change State' and see the number go up. Now click 'Change Normal Variable'—the number stays frozen because React only re-renders when State or Props change."
    />
  );
}
