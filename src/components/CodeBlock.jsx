// CodeBlock.jsx
// Displays real source code in a clean, readable dark-ink block with a Copy button.

import { useState } from 'react';

export default function CodeBlock({ title = 'Real Code', code }) {
  const [copied, setCopied] = useState(false);

  function handleCopy() {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    <div className="glass-sm card-inner">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span className="card-label">{title}</span>
        <button className="btn-ghost" style={{ padding: '4px 10px', fontSize: '0.76rem' }} onClick={handleCopy}>
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>
      <pre className="code-chip" style={{ margin: 0 }}>{code}</pre>
    </div>
  );
}
