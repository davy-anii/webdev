// Lesson2Components.jsx
// Explains React Components, component types, and Props with a polished Props Inspector & BookCard grid.

import { useState } from 'react';
import LessonLayout from '../components/LessonLayout';

// Reusable Child Component: receives { title, author, available } as props
function BookCard({ title, author, available, isHighlighted }) {
  return (
    <div
      className="glass-sm"
      style={{
        padding: '18px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        gap: '14px',
        borderColor: available ? 'var(--gold-deep)' : 'rgba(22, 22, 20, 0.14)',
        background: available ? 'rgba(234, 185, 73, 0.14)' : 'rgba(255, 255, 255, 0.78)',
        boxShadow: isHighlighted
          ? '0 10px 28px rgba(234, 185, 73, 0.22), inset 0 1px 0 rgba(255,255,255,0.95)'
          : undefined,
        transition: 'all 0.2s ease',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
        <span className="card-label" style={{ fontSize: '0.68rem' }}>
          &lt;BookCard /&gt;
        </span>
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.72rem',
            fontWeight: 600,
            padding: '3px 10px',
            borderRadius: '999px',
            background: available ? 'var(--gold)' : 'var(--charcoal)',
            color: available ? 'var(--charcoal)' : '#f7f6f2',
          }}
        >
          {available ? '● Available' : '○ Checked Out'}
        </span>
      </div>

      <div>
        <h3 style={{ fontSize: '1.08rem', fontWeight: 700, lineHeight: 1.3, color: 'var(--charcoal)' }}>
          {title || 'Untitled Book'}
        </h3>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '4px' }}>
          by {author || 'Unknown Author'}
        </p>
      </div>

      <div
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '0.72rem',
          color: 'var(--text-muted)',
          paddingTop: '10px',
          borderTop: '1px dashed rgba(22, 22, 20, 0.12)',
        }}
      >
        available: <strong>{String(available)}</strong>
      </div>
    </div>
  );
}

export default function Lesson2Components(navProps) {
  const [title, setTitle] = useState('Eloquent JavaScript');
  const [author, setAuthor] = useState('Marijn Haverbeke');
  const [available, setAvailable] = useState(true);

  return (
    <LessonLayout
      {...navProps}
      number={2}
      title="Reusable"
      italicWord="Components & Props"
      explanation={
        <>
          <p>
            Think of a <span className="term-pill">Component</span> like a cookie cutter or a LEGO
            brick. You design the shape once and reuse it everywhere. In React, a component is a
            JavaScript function whose name starts with a <strong>Capital Letter</strong> and returns{' '}
            <span className="term-pill">JSX</span>.
          </p>
          <p>
            <span className="term-pill">Props</span> (short for <em>properties</em>) are the inputs
            you pass into a component—just like attributes in HTML. Props flow one way (Parent →
            Child) and are <strong>read-only</strong>.
          </p>
        </>
      }
      cheatSheet={[
        { label: '1. Presentational Component', detail: 'Receives props and displays UI (e.g. BookCard, Button). No complex logic.' },
        { label: '2. Container / Parent Component', detail: 'Owns state and passes data + callbacks down to children (e.g. App).' },
        { label: '3. Controlled Component', detail: 'A form input whose value is driven by React state (value + onChange).' },
        { label: '4. Component Rules', detail: 'Must start with a Capital letter, return 1 parent element (or <>...</>), use className.' },
      ]}
      demo={
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* Polished Props Inspector */}
          <div className="glass-sm" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
              <div>
                <span className="card-label">Props Inspector · Card #1</span>
                <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                  Change any input below and watch Card #1 + its live props object update instantly.
                </p>
              </div>

              {/* Clean Segmented Toggle for Boolean Prop */}
              <div
                style={{
                  display: 'inline-flex',
                  background: 'rgba(22, 22, 20, 0.06)',
                  padding: '4px',
                  borderRadius: '999px',
                  border: '1px solid rgba(22, 22, 20, 0.08)',
                }}
              >
                <button
                  onClick={() => setAvailable(true)}
                  className={`nav-pill ${available ? 'active' : ''}`}
                  style={{ padding: '6px 14px', fontSize: '0.78rem' }}
                >
                  available: true
                </button>
                <button
                  onClick={() => setAvailable(false)}
                  className="nav-pill"
                  style={{
                    padding: '6px 14px',
                    fontSize: '0.78rem',
                    background: !available ? 'var(--charcoal)' : 'transparent',
                    color: !available ? '#f7f6f2' : 'var(--text-muted)',
                  }}
                >
                  available: false
                </button>
              </div>
            </div>

            <div className="grid-2" style={{ gap: '14px', alignItems: 'stretch' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <label style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '0.8rem', fontWeight: 600 }}>
                  title (string)
                  <input
                    className="input-glass"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Enter book title..."
                  />
                </label>
                <label style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '0.8rem', fontWeight: 600 }}>
                  author (string)
                  <input
                    className="input-glass"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    placeholder="Enter author name..."
                  />
                </label>
              </div>

              {/* Live Props Object Preview */}
              <pre className="code-chip" style={{ margin: 0, display: 'flex', alignItems: 'center' }}>
{`// Live props received by Card #1:
props = {
  title: "${title}",
  author: "${author}",
  available: ${available}
}`}
              </pre>
            </div>
          </div>

          {/* 3 Reused BookCard Components */}
          <div className="grid-3">
            <BookCard title={title} author={author} available={available} isHighlighted />
            <BookCard title="Don't Make Me Think" author="Steve Krug" available={false} />
            <BookCard title="Clean Code" author="Robert C. Martin" available={true} />
          </div>
        </div>
      }
      codeTitle="src/lessons/Lesson2Components.jsx (BookCard)"
      code={`// 1. Define the Component once
function BookCard({ title, author, available }) {
  return (
    <div className="card">
      <span>{available ? '● Available' : '○ Checked Out'}</span>
      <h3>{title}</h3>
      <p>by {author}</p>
    </div>
  );
}

// 2. Reuse it 3 times with different Props
<BookCard title="${title}" author="${author}" available={${available}} />
<BookCard title="Don't Make Me Think" author="Steve Krug" available={false} />
<BookCard title="Clean Code" author="Robert C. Martin" available={true} />`}
      tryIt="Switch the toggle between 'available: true' and 'available: false' above. Watch how Card #1 changes its badge, background, and props preview without touching Cards #2 or #3!"
    />
  );
}
