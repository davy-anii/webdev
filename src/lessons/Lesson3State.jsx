// Lesson3State.jsx
// Explains what State is, why components need it, prev => prev + 1,
// updating arrays immutably (...spread, filter, map), lists with key, and conditional rendering.

import { useState } from 'react';
import LessonLayout from '../components/LessonLayout';

export default function Lesson3State(navProps) {
  const [count, setCount] = useState(0);
  const [tasks, setTasks] = useState([
    { id: 1, title: 'Set up Vite', done: true },
    { id: 2, title: 'Create a component', done: false },
  ]);
  const [taskInput, setTaskInput] = useState('');
  const [showCompleted, setShowCompleted] = useState(true);

  function addTask(e) {
    e.preventDefault();
    if (!taskInput.trim()) return;
    // Never use tasks.push()! Always make a new array copy with spread [...tasks, newItem]
    setTasks((prev) => [...prev, { id: Date.now(), title: taskInput.trim(), done: false }]);
    setTaskInput('');
  }

  function toggleTask(id) {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  }

  function deleteTask(id) {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  const visibleTasks = showCompleted ? tasks : tasks.filter((t) => !t.done);

  return (
    <LessonLayout
      {...navProps}
      number={3}
      title="Component"
      italicWord="State & Lists"
      cheatSheet={[
        { label: 'useState(start)', detail: 'Returns [value, setValue]. Calling setValue re-renders the UI.' },
        { label: 'setCount(p => p + 1)', detail: 'Pass a function when the new value depends on the old value.' },
        { label: 'Immutable Arrays', detail: 'Add: [...arr, x] · Remove: arr.filter() · Update: arr.map()' },
        { label: 'Lists & Conditions', detail: 'Always add key={item.id} in .map(). Use ? : or && for conditions.' },
      ]}
      explanation={
        <>
          <p>
            Props come from the outside, like an order slip handed to a chef.{' '}
            <span className="term-pill">State</span> is a component&apos;s own private memory—data
            that changes over time. We create it with <span className="term-pill">useState</span>,
            which returns the <strong>current value</strong> and a <strong>setter function</strong>.
          </p>
          <p>
            <strong>Golden Rule:</strong> Never change state directly (like{' '}
            <code>count = count + 1</code> or <code>tasks.push()</code>). Always call the setter
            with a new value or a new copy (using <code>...spread</code>, <code>.map()</code>, or{' '}
            <code>.filter()</code>). When state depends on the old value, pass a function:{' '}
            <code>setCount(prev =&gt; prev + 1)</code>.
          </p>
          <p>
            To show a list, we use <code>.map()</code> and give each item a unique{' '}
            <span className="term-pill">key</span>. For{' '}
            <span className="term-pill">Conditional Rendering</span>, we use <code>? :</code>{' '}
            (if/else) or <code>&amp;&amp;</code> (only if).
          </p>
        </>
      }
      demo={
        <div className="grid-2">
          {/* 1. Counter Demo */}
          <div className="glass-sm card-inner" style={{ justifyContent: 'space-between' }}>
            <div>
              <span className="card-label">1. Counter (useState)</span>
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: '2.8rem', lineHeight: 1.1, marginTop: '6px' }}>
                {count} <span style={{ fontSize: '1.1rem', color: 'var(--text-muted)' }}>students</span>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <button className="btn-ghost" onClick={() => setCount((prev) => Math.max(0, prev - 1))}>
                -1
              </button>
              <button className="btn-funky" onClick={() => setCount((prev) => prev + 1)}>
                +1 Check In
              </button>
              <button className="btn-ghost" onClick={() => setCount(0)}>
                Reset
              </button>
            </div>
          </div>

          {/* 2. TaskLite Array State + Conditional Rendering Demo */}
          <div className="glass-sm card-inner">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="card-label">2. TaskLite (Arrays + Keys)</span>
              <button
                className="btn-ghost"
                style={{ padding: '4px 10px', fontSize: '0.75rem' }}
                onClick={() => setShowCompleted((s) => !s)}
              >
                {showCompleted ? 'Hide Done' : 'Show All'}
              </button>
            </div>

            <form onSubmit={addTask} style={{ display: 'flex', gap: '8px' }}>
              <input
                className="input-glass"
                style={{ flex: 1, padding: '8px 12px' }}
                value={taskInput}
                onChange={(e) => setTaskInput(e.target.value)}
                placeholder="Add a task..."
              />
              <button type="submit" className="btn-funky" style={{ padding: '8px 14px' }}>
                Add
              </button>
            </form>

            {visibleTasks.length === 0 ? (
              <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>
                No tasks to show. Add one above!
              </p>
            ) : (
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {visibleTasks.map((task) => (
                  <li
                    key={task.id}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: '7px 10px',
                      borderRadius: '10px',
                      background: 'rgba(22, 22, 20, 0.04)',
                      border: '1px solid rgba(22, 22, 20, 0.08)',
                      fontSize: '0.88rem',
                    }}
                  >
                    <span
                      onClick={() => toggleTask(task.id)}
                      style={{
                        cursor: 'pointer',
                        textDecoration: task.done ? 'line-through' : 'none',
                        color: task.done ? 'var(--text-muted)' : 'var(--text-primary)',
                      }}
                    >
                      {task.done ? '✓ ' : '○ '}
                      {task.title}
                    </span>
                    <button
                      onClick={() => deleteTask(task.id)}
                      style={{
                        background: 'transparent',
                        border: 'none',
                        color: 'var(--gold-deep)',
                        cursor: 'pointer',
                        fontFamily: 'var(--font-mono)',
                      }}
                    >
                      ✕
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      }
      codeTitle="Updating State, Arrays, Lists & Conditions"
      code={`const [count, setCount] = useState(0);
setCount(prev => prev + 1); // Always use prev when depending on old value

const [tasks, setTasks] = useState([]);
setTasks([...tasks, newTask]);                                      // ADD
setTasks(tasks.filter(t => t.id !== id));                           // REMOVE
setTasks(tasks.map(t => t.id === id ? { ...t, done: !t.done } : t)); // TOGGLE

// Conditional rendering & Lists with unique key
{tasks.length === 0 ? <p>No tasks yet</p> : (
  <ul>{tasks.map(t => <li key={t.id}>{t.title}</li>)}</ul>
)}`}
      tryIt="Add a task in TaskLite, click it to toggle it done, and click 'Hide Done' to see conditional rendering + array .filter() in action!"
    />
  );
}
