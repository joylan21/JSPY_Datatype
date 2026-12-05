import { useState } from 'react';
import { topics } from './data/topics.js';
import Sidebar from './components/Sidebar.jsx';
import MethodCard from './components/MethodCard.jsx';
import MethodModal from './components/MethodModal.jsx';

const LANGS = {
  js: { label: 'JavaScript', short: 'JS', className: 'js' },
  python: { label: 'Python', short: 'PY', className: 'py' },
};

export default function App() {
  const [topicId, setTopicId] = useState('array');
  const [catId, setCatId] = useState('create');
  const [open, setOpen] = useState(null); // { lang, id }
  const [query, setQuery] = useState('');

  const topic = topics.find((t) => t.id === topicId);
  const category = topic.categories?.find((c) => c.id === catId) ?? topic.categories?.[0];

  const filter = (list) =>
    list.filter((m) => (m.name + ' ' + m.summary).toLowerCase().includes(query.toLowerCase()));

  const openMethod = open && category?.[open.lang]?.find((m) => m.id === open.id);

  return (
    <div className="layout">
      <Sidebar topics={topics} active={topicId} onSelect={(id) => { setTopicId(id); setCatId('create'); }} />

      <main className="main">
        <header className="topic-header">
          <h1>
            <span className="badge js">JS {topic.jsName}</span>
            <span className="vs">vs</span>
            <span className="badge py">Python {topic.pyName}</span>
          </h1>
          <p className="intro">{topic.intro}</p>
        </header>

        <div className="toolbar">
          <nav className="cat-tabs">
            {topic.categories.map((c) => {
              const jsCount = query ? filter(c.js).length : c.js.length;
              const pyCount = query ? filter(c.python).length : c.python.length;
              return (
                <button
                  key={c.id}
                  className={`${c.id === category.id ? 'active' : ''} ${query && jsCount + pyCount === 0 ? 'dim' : ''}`}
                  onClick={() => setCatId(c.id)}
                >
                  {c.title}
                  <span className="tab-count">{jsCount}·{pyCount}</span>
                </button>
              );
            })}
          </nav>
          <input className="search" placeholder="Search methods…" value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>

        <p className="cat-desc">{category.desc} <em>Click any method to see details.</em></p>

        <section className="columns">
          {['js', 'python'].map((lang) => (
            <div key={lang} className={`column ${LANGS[lang].className}`}>
              <h2>
                <span className="lang-dot" /> {LANGS[lang].label}
                <small>{category[lang].length} {category[lang].length === 1 ? 'way' : 'ways'}</small>
              </h2>
              <div className="cards">
                {category[lang].length === 0 && (
                  <div className="empty">
                    <strong>0 built-in methods</strong>
                    <p>{category[lang === 'js' ? 'jsEmptyNote' : 'pyEmptyNote'] || 'This language has nothing built in for this category.'}</p>
                  </div>
                )}
                {category[lang].length > 0 && filter(category[lang]).length === 0 && (
                  <div className="empty">
                    <strong>No matches in {category.title}</strong>
                    <p>No {LANGS[lang].label} methods match “{query}” in this category. Check highlighted category tabs above.</p>
                  </div>
                )}
                {filter(category[lang]).map((m) => (
                  <MethodCard key={m.id} method={m} lang={lang} onClick={() => setOpen({ lang, id: m.id })} />
                ))}
              </div>
            </div>
          ))}
        </section>
      </main>

      {openMethod && (
        <MethodModal
          method={openMethod}
          lang={open.lang}
          langInfo={LANGS[open.lang]}
          onClose={() => setOpen(null)}
          onJump={(lang, id) => setOpen({ lang, id })}
        />
      )}
    </div>
  );
}

