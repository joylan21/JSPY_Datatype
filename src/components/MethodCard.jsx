export default function MethodCard({ method, lang, onClick }) {
  return (
    <button className={`card ${lang === 'js' ? 'js' : 'py'}`} onClick={onClick}>
      <code className="card-name">{method.name}</code>
      <p className="card-summary">{method.summary}</p>
      {method.equivalent && (
        <span className="card-eq">
          ≈ {lang === 'js' ? 'PY' : 'JS'}: <code>{method.equivalent.label}</code>
        </span>
      )}
    </button>
  );
}

