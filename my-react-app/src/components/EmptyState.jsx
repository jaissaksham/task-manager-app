export default function EmptyState({ hasFilters }) {
  return (
    <div className="empty-state">
      <div className="empty-icon">{hasFilters ? '🔍' : '📋'}</div>
      <h3>{hasFilters ? 'No matching tasks' : 'No tasks yet'}</h3>
      <p>
        {hasFilters
          ? 'Try adjusting your filters to find what you\'re looking for.'
          : 'Create your first task to get started on your productive journey!'}
      </p>
    </div>
  );
}
