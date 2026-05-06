

export default function Header({ taskCount, completedCount }) {
  const progress = taskCount > 0 ? Math.round((completedCount / taskCount) * 100) : 0;

  return (
    <header className="app-header">
      <div className="header-content">
        <div className="header-left">
          <div className="logo">
            <span className="logo-icon">✦</span>
            <h1>Taskflow</h1>
          </div>
          <p className="tagline">Organize. Prioritize. Accomplish.</p>
        </div>
        <div className="header-stats">
          <div className="stat-card">
            <span className="stat-number">{taskCount}</span>
            <span className="stat-label">Total</span>
          </div>
          <div className="stat-card stat-completed">
            <span className="stat-number">{completedCount}</span>
            <span className="stat-label">Done</span>
          </div>
          <div className="stat-card stat-progress">
            <div className="progress-ring">
              <svg viewBox="0 0 36 36">
                <path
                  className="progress-bg"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path
                  className="progress-fill"
                  strokeDasharray={`${progress}, 100`}
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              </svg>
              <span className="progress-text">{progress}%</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
