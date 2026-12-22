const FILTER_STATUSES = ['All', 'Applied', 'Interview', 'Selected', 'Rejected'];

const formatDate = (dateValue) => {
  if (!dateValue) return '-';
  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) return '-';
  return date.toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });
};

// Displays search bar, status filter, and the table of internship applications
function ApplicationList({
  applications,
  totalCount,
  searchTerm,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  onEdit,
  onDelete,
  isLoading,
}) {
  return (
    <section className="card list-card">
      <div className="list-toolbar">
        <h2>Applications ({applications.length})</h2>

        <div className="filters">
          <input
            type="search"
            className="search-input"
            placeholder="Search by company name..."
            value={searchTerm}
            onChange={(event) => onSearchChange(event.target.value)}
            aria-label="Search applications by company name"
          />

          <select
            className="filter-select"
            value={statusFilter}
            onChange={(event) => onStatusFilterChange(event.target.value)}
            aria-label="Filter applications by status"
          >
            {FILTER_STATUSES.map((status) => (
              <option key={status} value={status}>
                {status === 'All' ? 'All Statuses' : status}
              </option>
            ))}
          </select>
        </div>
      </div>

      {isLoading ? (
        <p className="empty-state">Loading internship applications...</p>
      ) : applications.length === 0 ? (
        <p className="empty-state">
          {totalCount === 0
            ? 'No internship applications yet. Add your first one above!'
            : 'No applications match your search or status filter.'}
        </p>
      ) : (
        <div className="table-wrapper">
          <table className="apps-table">
            <thead>
              <tr>
                <th>Company</th>
                <th>Role</th>
                <th>Location</th>
                <th>Applied Date</th>
                <th>Status</th>
                <th>Notes</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {applications.map((app) => (
                <tr key={app._id}>
                  <td className="company-cell">{app.companyName}</td>
                  <td>{app.role}</td>
                  <td>{app.location || '-'}</td>
                  <td>{formatDate(app.appliedDate)}</td>
                  <td>
                    <span className={`badge badge-${(app.status || 'Applied').toLowerCase()}`}>
                      {app.status || 'Applied'}
                    </span>
                  </td>
                  <td className="notes-cell">{app.notes || '-'}</td>
                  <td className="actions-cell">
                    <button
                      type="button"
                      className="btn btn-small btn-edit"
                      onClick={() => onEdit(app)}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className="btn btn-small btn-delete"
                      onClick={() => onDelete(app._id, app.companyName)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default ApplicationList;
