// LessonLayout.jsx
// Shared wrapper for every lesson:
// 1. Explanation  2. Topic Cheat Sheet (optional)  3. Live Interactive Demo  4. Real Code  5. Try It Yourself  6. Prev/Next

import CodeBlock from './CodeBlock';

export default function LessonLayout({
  number,
  title,
  italicWord,
  explanation,
  cheatSheet,
  demo,
  code,
  codeTitle,
  tryIt,
  onPrev,
  onNext,
  hasPrev,
  hasNext,
}) {
  return (
    <div className="lesson-stack">
      {/* Header & Explanation Card */}
      <section className="glass panel">
        <div className="section-header" style={{ marginBottom: '14px' }}>
          <span className="section-tag">Lesson {String(number).padStart(2, '0')}</span>
          <h2 className="section-title">
            {title} {italicWord && <em>{italicWord}</em>}
          </h2>
        </div>

        <div className="explain-text">{explanation}</div>

        {/* Per-Topic Cheat Sheet */}
        {cheatSheet && cheatSheet.length > 0 && (
          <div style={{ marginTop: '18px', paddingTop: '16px', borderTop: '1px solid rgba(22, 22, 20, 0.08)' }}>
            <span className="card-label" style={{ display: 'block', marginBottom: '10px' }}>
              Topic Cheat Sheet
            </span>
            <div className="grid-2" style={{ gap: '10px' }}>
              {cheatSheet.map((item, idx) => (
                <div
                  key={idx}
                  className="glass-sm"
                  style={{ padding: '10px 14px', display: 'flex', flexDirection: 'column', gap: '3px' }}
                >
                  <strong style={{ fontSize: '0.86rem', color: 'var(--charcoal)' }}>
                    {item.label}
                  </strong>
                  <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', lineHeight: 1.45 }}>
                    {item.detail}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Live Interactive Demo */}
      <section className="glass panel" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <span className="card-label">Live Interactive Demo</span>
        {demo}
      </section>

      {/* Real Code */}
      {code && <CodeBlock title={codeTitle || 'Real Code Behind This Demo'} code={code} />}

      {/* Try It Yourself */}
      {tryIt && (
        <div className="try-box">
          <span className="card-label">Try It Yourself</span>
          <p style={{ fontSize: '0.92rem', lineHeight: 1.55 }}>{tryIt}</p>
        </div>
      )}

      {/* Previous / Next Navigation */}
      <div className="lesson-footer">
        <button
          className="btn-ghost"
          onClick={onPrev}
          disabled={!hasPrev}
          style={{ opacity: hasPrev ? 1 : 0.4, cursor: hasPrev ? 'pointer' : 'not-allowed' }}
        >
          ← Previous Lesson
        </button>
        <button
          className="btn-funky"
          onClick={onNext}
          disabled={!hasNext}
          style={{ opacity: hasNext ? 1 : 0.4, cursor: hasNext ? 'pointer' : 'not-allowed' }}
        >
          Next Lesson →
        </button>
      </div>
    </div>
  );
}
