export default function FilterBar({ filter, onChange, counts }) {
  const options = [
    { value: 'todas',      label: 'Todas',      count: counts.todas },
    { value: 'pendentes',  label: 'Pendentes',  count: counts.pendentes },
    { value: 'concluidas', label: 'Concluídas', count: counts.concluidas },
  ];

  return (
    <div className="filter-bar">
      {options.map(opt => (
        <button
          key={opt.value}
          className={`filter-btn ${filter === opt.value ? 'active' : ''}`}
          onClick={() => onChange(opt.value)}
        >
          {opt.label}
          <span className="filter-count">{opt.count}</span>
        </button>
      ))}
    </div>
  );
}
