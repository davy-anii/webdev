// Lesson6Events.jsx
// Compares Plain JS (getElementById + addEventListener) vs React (onClick + state),
// and shows how a Parent component passes a function to a Child as a prop.

import { useState, useEffect, useRef } from 'react';
import LessonLayout from '../components/LessonLayout';

// Child component that receives a function ("onCheckIn") from its Parent as a prop
function CheckInButton({ studentName, onCheckIn }) {
  return (
    <button className="btn-ghost" onClick={() => onCheckIn(studentName)}>
      Mark {studentName} Present
    </button>
  );
}

export default function Lesson6Events(navProps) {
  // React way state
  const [reactCount, setReactCount] = useState(0);

  // Parent-to-child function prop demo state
  const [presentList, setPresentList] = useState([]);

  // Plain JS way: directly touching the DOM with getElementById & addEventListener
  const plainCountRef = useRef(0);
  useEffect(() => {
    const btn = document.getElementById('plain-js-btn');
    const display = document.getElementById('plain-js-count');
    if (!btn || !display) return;

    function handlePlainClick() {
      plainCountRef.current += 1;
      display.textContent = String(plainCountRef.current);
    }

    btn.addEventListener('click', handlePlainClick);
    return () => btn.removeEventListener('click', handlePlainClick);
  }, []);

  function handleStudentCheckIn(name) {
    if (!presentList.includes(name)) {
      setPresentList((prev) => [...prev, name]);
    }
  }

  return (
    <LessonLayout
      {...navProps}
      number={6}
      title="Events: Plain JS"
      italicWord="vs React"
      cheatSheet={[
        { label: 'Plain JS Events', detail: 'document.getElementById() + addEventListener() + manual textContent.' },
        { label: 'React Events', detail: 'camelCase props like onClick={fn} and onChange={fn} directly in JSX.' },
        { label: 'Data Down, Events Up', detail: 'Parent passes data down via props; child calls parent function prop.' },
        { label: 'Forms Tip', detail: 'Call e.preventDefault() inside onSubmit to stop page reload.' },
      ]}
      explanation={
        <>
          <p>
            An <span className="term-pill">Event</span> is something the user does—like clicking a
            button or typing in a box. In <strong>plain JavaScript</strong>, you must find the HTML
            element by its ID (<code>getElementById</code>), attach a listener (
            <code>addEventListener</code>), and manually rewrite the text on screen.
          </p>
          <p>
            In <strong>React</strong>, you pass a function directly to <code>onClick</code> and
            update state. React handles updating the screen for you.
          </p>
          <p>
            Also, a parent component can pass a function down to a child component as a{' '}
            <strong>prop</strong>. That is how a child tells its parent: &ldquo;Hey, the user
            clicked me!&rdquo;
          </p>
        </>
      }
      demo={
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div className="grid-2">
            {/* Plain JS Panel */}
            <div className="glass-sm card-inner">
              <span className="card-label">1. Plain JavaScript (Manual DOM)</span>
              <p style={{ fontSize: '0.88rem' }}>
                Likes: <strong id="plain-js-count">0</strong>
              </p>
              <button id="plain-js-btn" className="btn-ghost">
                Like (getElementById)
              </button>
            </div>

            {/* React Panel */}
            <div className="glass-sm card-inner">
              <span className="card-label">2. React (onClick + State)</span>
              <p style={{ fontSize: '0.88rem' }}>
                Likes: <strong>{reactCount}</strong>
              </p>
              <button className="btn-funky" onClick={() => setReactCount((c) => c + 1)}>
                Like (onClick)
              </button>
            </div>
          </div>

          {/* Parent passing a function prop to Child */}
          <div className="glass-sm card-inner">
            <span className="card-label">3. Parent Passing Function Prop to Child</span>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <CheckInButton studentName="Asha" onCheckIn={handleStudentCheckIn} />
              <CheckInButton studentName="Kabir" onCheckIn={handleStudentCheckIn} />
              <CheckInButton studentName="Meera" onCheckIn={handleStudentCheckIn} />
            </div>
            <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>
              Present in Parent state:{' '}
              <strong style={{ color: 'var(--text-primary)' }}>
                {presentList.length > 0 ? presentList.join(', ') : 'Nobody yet'}
              </strong>
            </p>
          </div>
        </div>
      }
      codeTitle="Plain JS vs React + Function Props"
      code={`// PLAIN JAVASCRIPT: find element -> listen -> update text by hand
const btn = document.getElementById('plain-js-btn');
const display = document.getElementById('plain-js-count');
btn.addEventListener('click', () => {
  count++;
  display.textContent = count;
});

// REACT: pass onClick function -> update state -> UI follows
<button onClick={() => setCount(c => c + 1)}>Like</button>

// PASSING FUNCTION AS PROP: Child calls parent's function
function CheckInButton({ studentName, onCheckIn }) {
  return <button onClick={() => onCheckIn(studentName)}>Mark Present</button>;
}`}
      tryIt="Click both Like buttons, then click 'Mark Asha Present'. Notice how the child CheckInButton updates the list stored inside the Parent component!"
    />
  );
}
