import { useEffect, useState } from 'react';
import ApplicationForm from '../components/ApplicationForm';
import ApplicationList from '../components/ApplicationList';
import StatsCards from '../components/StatsCards';
import {
  createApplication,
  deleteApplication,
  getApplications,
  updateApplication,
} from '../services/applicationService';

// Main Dashboard page managing state, API calls, search, and filtering
function Dashboard() {
  const [applications, setApplications] = useState([]);
  const [editingApp, setEditingApp] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  // Fetch all applications once when the Dashboard first loads
  useEffect(() => {
    const fetchApplications = async () => {
      try {
        setIsLoading(true);
        setErrorMessage('');
        const data = await getApplications();
        setApplications(data);
      } catch (error) {
        setErrorMessage(
          error.response?.data?.message ||
            'Could not connect to the backend server. Make sure backend is running on port 5000.'
        );
      } finally {
        setIsLoading(false);
      }
    };

    fetchApplications();
  }, []);

  // Save either a new application (POST) or an edited application (PUT)
  const handleSave = async (formData) => {
    try {
      setIsSubmitting(true);
      setErrorMessage('');
      setSuccessMessage('');

      if (editingApp) {
        const updated = await updateApplication(editingApp._id, formData);
        setApplications((prev) =>
          prev.map((app) => (app._id === updated._id ? updated : app))
        );
        setEditingApp(null);
        setSuccessMessage(`Updated application for ${updated.companyName}.`);
      } else {
        const created = await createApplication(formData);
        setApplications((prev) => [created, ...prev]);
        setSuccessMessage(`Added application for ${created.companyName}.`);
      }
      return true;
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message || 'Failed to save application. Please try again.'
      );
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  // Switch form into Edit mode for the selected row
  const handleEdit = (app) => {
    setEditingApp(app);
    setErrorMessage('');
    setSuccessMessage('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Delete an application after user confirmation
  const handleDelete = async (id, companyName) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete your application for ${companyName}?`
    );
    if (!confirmed) return;

    try {
      setErrorMessage('');
      setSuccessMessage('');
      await deleteApplication(id);
      setApplications((prev) => prev.filter((app) => app._id !== id));
      if (editingApp && editingApp._id === id) {
        setEditingApp(null);
      }
      setSuccessMessage(`Deleted application for ${companyName}.`);
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message || 'Failed to delete application.'
      );
    }
  };

  // Filter applications by company name and selected status
  const filteredApplications = applications.filter((app) => {
    const matchesSearch = app.companyName
      .toLowerCase()
      .includes(searchTerm.trim().toLowerCase());
    const matchesStatus =
      statusFilter === 'All' || app.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="app-container">
      <header className="app-header">
        <div>
          <h1>CareerTrack</h1>
          <p className="subtitle">Internship Application Management System</p>
        </div>
      </header>

      <main className="main-content">
        <StatsCards applications={applications} />

        {errorMessage && (
          <div className="alert alert-error" role="alert">
            {errorMessage}
          </div>
        )}

        {successMessage && (
          <div className="alert alert-success" role="status">
            {successMessage}
          </div>
        )}

        <ApplicationForm
          key={editingApp?._id || 'new'}
          editingApp={editingApp}
          onSave={handleSave}
          onCancelEdit={() => setEditingApp(null)}
          isSubmitting={isSubmitting}
        />

        <ApplicationList
          applications={filteredApplications}
          totalCount={applications.length}
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          statusFilter={statusFilter}
          onStatusFilterChange={setStatusFilter}
          onEdit={handleEdit}
          onDelete={handleDelete}
          isLoading={isLoading}
        />
      </main>
    </div>
  );
}

export default Dashboard;
