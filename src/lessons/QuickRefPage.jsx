// QuickRefPage.jsx
// Dedicated React Cheat Sheet + JavaScript Cheat Sheet + Differences Worth Knowing.

const REACT_CHEAT_SHEET = [
  { title: 'Component Types', code: 'Functional · Parent/Child · Controlled', desc: 'Functions starting with a Capital letter that return JSX. Keep each component small and focused on one job.' },
  { title: 'JSX Rules', code: 'className · <>...</> · {js}', desc: 'Return 1 parent element, close every tag (<img />), use className instead of class, and { } to run JavaScript.' },
  { title: 'Props (Inputs)', code: '<Card title="Book" />', desc: 'Read-only data passed from Parent down to Child. Never modify props inside the child.' },
  { title: 'State (Memory)', code: 'const [x, setX] = useState(0)', desc: 'Component’s own changeable data. Never mutate directly; use setX(prev => prev + 1).' },
  { title: 'Immutable Arrays', code: '[...arr, item] · filter · map', desc: 'Add with [...arr, x], remove with arr.filter(), update one item with arr.map().' },
  { title: 'useEffect Hook', code: 'useEffect(fn, [deps])', desc: 'No array = every render · [] = once on mount · [id] = when id changes. Return cleanup fn for timers.' },
  { title: 'Lists & Keys', code: 'items.map(i => <li key={i.id}>)', desc: 'Use .map() to turn data into JSX. Give every item a unique, stable key (not array index).' },
  { title: 'Conditional UI', code: 'cond ? <A /> : <B /> · cond && <A />', desc: 'Use ternary (? :) for if/else branches and && for simple show/hide.' },
];

const JS_CHEAT_SHEET = [
  { code: 'const / let', desc: 'Fixed variable / changeable variable (avoid var)' },
  { code: '() => {}', desc: 'Arrow function (shorter way to write functions)' },
  { code: '.map()', desc: 'Transform every item into a new array' },
  { code: '.filter()', desc: 'Keep only the items that pass a test' },
  { code: '{ ...obj }', desc: 'Spread: make a copy of an object or array' },
  { code: '`${x}`', desc: 'Template literal: put a variable inside a string' },
  { code: '===', desc: 'Strict equality check (checks value AND type)' },
  { code: 'async / await', desc: 'Wait for a slow task without freezing the page' },
  { code: 'fetch(url)', desc: 'Call a server API (check response.ok for 404/500)' },
  { code: 'e.preventDefault()', desc: 'Stop a form from reloading the browser page' },
];

const DIFFERENCES = [
  { pair: 'let vs const', diff: 'let can be reassigned, const cannot. Default to const.' },
  { pair: '== vs ===', diff: '== converts types first, === is strict. Always use ===.' },
  { pair: 'null vs undefined', diff: 'null is empty on purpose; undefined means nothing was ever set.' },
  { pair: 'map vs forEach', diff: 'map returns a new array; forEach just loops and returns nothing.' },
  { pair: 'Plain JS vs React', diff: 'Plain JS updates the screen by hand. React updates data and UI follows.' },
  { pair: 'Props vs State', diff: 'Props come from parent (read-only). State is owned by the component.' },
  { pair: 'Library vs Framework', diff: 'A library does one job (React = UI). A framework decides the full structure.' },
  { pair: 'Real DOM vs Virtual DOM', diff: 'Real DOM is the browser page. Virtual DOM is React’s fast in-memory copy.' },
  { pair: 'class vs className', diff: 'Same CSS meaning. JSX uses className because class is reserved in JS.' },
];

export default function QuickRefPage({ onBack }) {
  return (
    <div className="lesson-stack">
      {/* Dedicated React Cheat Sheet */}
      <section className="glass panel">
        <div className="section-header" style={{ marginBottom: '16px' }}>
          <span className="section-tag">React Cheat Sheet</span>
          <h2 className="section-title">
            Everything <em>React</em> in One View
          </h2>
          <p className="section-sub">
            Components, Props, State, Hooks, Lists, and Conditional Rendering at a glance.
          </p>
        </div>

        <div className="grid-2">
          {REACT_CHEAT_SHEET.map((item) => (
            <div key={item.title} className="glass-sm card-inner" style={{ gap: '6px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                <strong style={{ fontSize: '0.96rem', color: 'var(--charcoal)' }}>
                  {item.title}
                </strong>
                <code style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem', color: 'var(--gold-deep)', fontWeight: 600 }}>
                  {item.code}
                </code>
              </div>
              <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* JavaScript Cheat Sheet */}
      <section className="glass panel">
        <div className="section-header" style={{ marginBottom: '16px' }}>
          <span className="section-tag">JavaScript Cheat Sheet</span>
          <h2 className="section-title">
            Core <em>JS</em> Syntax
          </h2>
        </div>

        <div className="grid-2">
          {JS_CHEAT_SHEET.map((item) => (
            <div
              key={item.code}
              className="glass-sm"
              style={{ padding: '12px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}
            >
              <code style={{ fontFamily: 'var(--font-mono)', fontSize: '0.82rem', fontWeight: 600, color: 'var(--gold-deep)' }}>
                {item.code}
              </code>
              <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)', textAlign: 'right' }}>
                {item.desc}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Differences Worth Knowing */}
      <section className="glass panel">
        <div className="section-header" style={{ marginBottom: '16px' }}>
          <span className="section-tag">Comparisons</span>
          <h2 className="section-title">
            Differences <em>Worth Knowing</em>
          </h2>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {DIFFERENCES.map((item) => (
            <div
              key={item.pair}
              className="glass-sm"
              style={{ padding: '12px 16px', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '10px' }}
            >
              <strong style={{ fontSize: '0.92rem', minWidth: '180px' }}>{item.pair}</strong>
              <span style={{ fontSize: '0.88rem', color: 'var(--text-muted)', flex: 1 }}>
                {item.diff}
              </span>
            </div>
          ))}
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
