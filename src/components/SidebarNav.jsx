// SidebarNav.jsx
// Renders the clickable list of all 10 lessons plus the Glossary page.

export default function SidebarNav({ items, activeId, onSelect }) {
  return (
    <aside className="glass sidebar-card" aria-label="Lesson List">
      <span className="sidebar-label">Session Roadmap</span>
      {items.map((item) => (
        <button
          key={item.id}
          onClick={() => onSelect(item.id)}
          className={`sidebar-item ${activeId === item.id ? 'active' : ''}`}
        >
          <span className="sidebar-num">
            {item.num ? String(item.num).padStart(2, '0') : 'AZ'}
          </span>
          <span>{item.shortTitle}</span>
        </button>
      ))}
    </aside>
  );
}
