// Displays summary counts for all internship application statuses
function StatsCards({ applications }) {
  const total = applications.length;
  const applied = applications.filter((app) => app.status === 'Applied').length;
  const interview = applications.filter((app) => app.status === 'Interview').length;
  const selected = applications.filter((app) => app.status === 'Selected').length;
  const rejected = applications.filter((app) => app.status === 'Rejected').length;

  const cards = [
    { label: 'Total Applications', count: total, tone: 'total' },
    { label: 'Applied', count: applied, tone: 'applied' },
    { label: 'Interview', count: interview, tone: 'interview' },
    { label: 'Selected', count: selected, tone: 'selected' },
    { label: 'Rejected', count: rejected, tone: 'rejected' },
  ];

  return (
    <section className="stats-grid" aria-label="Application Summary">
      {cards.map((card) => (
        <div key={card.label} className={`stat-card stat-${card.tone}`}>
          <span className="stat-label">{card.label}</span>
          <strong className="stat-value">{card.count}</strong>
        </div>
      ))}
    </section>
  );
}

export default StatsCards;
