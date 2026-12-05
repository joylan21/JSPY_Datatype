import { useEffect, useState } from 'react';

function CodeBlock({ code, output, lang }) {
  const comment = lang === 'js' ? '//' : '#';
  return (
    <div className="code">
      <pre>{code}</pre>
      {output !== undefined && (
        <pre className="output">
          <span className="arrow">{comment} →</span> {output}
        </pre>
      )}
    </div>
  );
}

export default function MethodModal({ method, lang, langInfo, onClose, onJump }) {
  const [openArg, setOpenArg] = useState(0);

  useEffect(() => setOpenArg(0), [method.id, lang]);
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div className="overlay" onClick={onClose}>
      <div className={`modal ${langInfo.className}`} onClick={(e) => e.stopPropagation()} role="dialog">
        <header className="modal-head">
          <div>
            <span className={`badge ${langInfo.className}`}>{langInfo.label}</span>
            <h2><code>{method.name}</code></h2>
          </div>
          <button className="close" onClick={onClose} aria-label="Close">✕</button>
        </header>

        <div className="modal-body">
          <p className="summary">{method.summary}</p>

          <h3>Syntax</h3>
          <CodeBlock code={method.syntax} lang={lang} />

          <div className="meta">
            <div><strong>Returns:</strong> {method.returns}</div>
            {method.tip && <div className="tip">💡 <strong>Remember:</strong> {method.tip}</div>}
          </div>

          {method.args?.length > 0 && (
            <>
              <h3>Arguments <small>(click to expand examples)</small></h3>
              <div className="args">
                {method.args.map((a, i) => (
                  <div key={a.name} className={`arg ${openArg === i ? 'open' : ''}`}>
                    <button className="arg-head" onClick={() => setOpenArg(openArg === i ? -1 : i)}>
                      <code className="arg-name">{a.name}</code>
                      <span className="arg-type">{a.type}</span>
                      <span className={`pill ${a.optional ? 'opt' : 'req'}`}>{a.optional ? 'optional' : 'required'}</span>
                      {a.default && <span className="pill def">default: {a.default}</span>}
                      <span className="chev">{openArg === i ? '▾' : '▸'}</span>
                    </button>
                    {openArg === i && (
                      <div className="arg-body">
                        <p>{a.desc}</p>
                        {a.examples?.map((ex, j) => (
                          <div key={j} className="example">
                            {ex.note && <div className="note">{ex.note}</div>}
                            <CodeBlock code={ex.code} output={ex.output} lang={lang} />
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </>
          )}

          {method.examples?.length > 0 && (
            <>
              <h3>More examples</h3>
              {method.examples.map((ex, i) => (
                <div key={i} className="example">
                  <div className="note">{ex.title}</div>
                  <CodeBlock code={ex.code} output={ex.output} lang={lang} />
                </div>
              ))}
            </>
          )}

          {method.gotchas?.length > 0 && (
            <>
              <h3>⚠ Watch out</h3>
              <ul className="gotchas">
                {method.gotchas.map((g, i) => <li key={i}>{g}</li>)}
              </ul>
            </>
          )}

          {method.equivalent && (
            <button className="jump" onClick={() => onJump(method.equivalent.lang, method.equivalent.id)}>
              See the {method.equivalent.lang === 'js' ? 'JavaScript' : 'Python'} equivalent:{' '}
              <code>{method.equivalent.label}</code> →
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

