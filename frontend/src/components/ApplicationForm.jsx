import { useState } from 'react';

const STATUS_OPTIONS = ['Applied', 'Interview', 'Selected', 'Rejected'];

const getTodayDate = () => {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const buildInitialState = (editingApp) => ({
  companyName: editingApp?.companyName || '',
  role: editingApp?.role || '',
  location: editingApp?.location || '',
  appliedDate: editingApp?.appliedDate
    ? String(editingApp.appliedDate).split('T')[0]
    : getTodayDate(),
  status: editingApp?.status || 'Applied',
  notes: editingApp?.notes || '',
});

// Reusable form for both adding a new application and editing an existing one
function ApplicationForm({ editingApp, onSave, onCancelEdit, isSubmitting }) {
  const [formData, setFormData] = useState(() => buildInitialState(editingApp));
  const [validationError, setValidationError] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (validationError) setValidationError('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    if (!formData.companyName.trim()) {
      setValidationError('Please enter the company name.');
      return;
    }
    if (!formData.role.trim()) {
      setValidationError('Please enter the internship role.');
      return;
    }
    if (!formData.appliedDate) {
      setValidationError('Please select the application date.');
      return;
    }

    setValidationError('');
    const success = await onSave({
      ...formData,
      companyName: formData.companyName.trim(),
      role: formData.role.trim(),
      location: formData.location.trim(),
      notes: formData.notes.trim(),
    });

    if (success && !editingApp) {
      setFormData(buildInitialState(null));
    }
  };

  return (
    <section className="card form-card">
      <div className="card-header">
        <h2>{editingApp ? 'Edit Application' : 'Add Internship Application'}</h2>
        {editingApp && (
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onCancelEdit}
            disabled={isSubmitting}
          >
            Cancel Edit
          </button>
        )}
      </div>

      {validationError && (
        <div className="alert alert-error" role="alert">
          {validationError}
        </div>
      )}

      <form onSubmit={handleSubmit} className="app-form" noValidate>
        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="companyName">Company Name *</label>
            <input
              id="companyName"
              name="companyName"
              type="text"
              placeholder="e.g., Frigga Cloud Labs"
              value={formData.companyName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="role">Role / Position *</label>
            <input
              id="role"
              name="role"
              type="text"
              placeholder="e.g., Software Developer Intern"
              value={formData.role}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="location">Location</label>
            <input
              id="location"
              name="location"
              type="text"
              placeholder="e.g., Remote / Bengaluru"
              value={formData.location}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="appliedDate">Application Date *</label>
            <input
              id="appliedDate"
              name="appliedDate"
              type="date"
              value={formData.appliedDate}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="status">Status</label>
            <select
              id="status"
              name="status"
              value={formData.status}
              onChange={handleChange}
            >
              {STATUS_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group form-group-full">
            <label htmlFor="notes">Notes (optional)</label>
            <input
              id="notes"
              name="notes"
              type="text"
              placeholder="e.g., Applied via referral, technical round on Friday"
              value={formData.notes}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
            {isSubmitting
              ? 'Saving...'
              : editingApp
                ? 'Update Application'
                : 'Add Application'}
          </button>
        </div>
      </form>
    </section>
  );
}

export default ApplicationForm;
