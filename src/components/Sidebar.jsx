export default function Sidebar({ topics, active, onSelect }) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <span className="brand-js">JS</span>
        <span className="brand-amp">⇄</span>
        <span className="brand-py">PY</span>
        <div className="brand-title">Data Types</div>
      </div>
      <nav>
        {topics.map((t) => (
          <button
            key={t.id}
            className={`side-item ${active === t.id ? 'active' : ''}`}
            disabled={t.comingSoon}
            onClick={() => onSelect(t.id)}
          >
            <span className="side-icon">{t.icon}</span>
            <span>{t.label}</span>
            {t.comingSoon && <span className="soon">soon</span>}
          </button>
        ))}
      </nav>
    </aside>
  );
}

