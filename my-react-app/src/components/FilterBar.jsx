export default function FilterBar({ filters, onFilterChange }) {
  const statuses = [
    { value: '', label: 'All Status' },
    { value: 'pending', label: '⏳ Pending' },
    { value: 'in-progress', label: '🔄 In Progress' },
    { value: 'completed', label: '✅ Completed' },
  ];

  const priorities = [
    { value: '', label: 'All Priority' },
    { value: 'low', label: '🟢 Low' },
    { value: 'medium', label: '🟡 Medium' },
    { value: 'high', label: '🔴 High' },
  ];

  return (
    <div className="filter-bar">
      <div className="filter-group">
        {statuses.map((s) => (
          <button
            key={s.value}
            className={`filter-chip ${filters.status === s.value ? 'active' : ''}`}
            onClick={() => onFilterChange({ ...filters, status: s.value })}
          >
            {s.label}
          </button>
        ))}
      </div>
      <div className="filter-group">
        {priorities.map((p) => (
          <button
            key={p.value}
            className={`filter-chip ${filters.priority === p.value ? 'active' : ''}`}
            onClick={() => onFilterChange({ ...filters, priority: p.value })}
          >
            {p.label}
          </button>
        ))}
      </div>
    </div>
  );
}
