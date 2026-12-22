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

// Match backend sort order: appliedDate DESC, then createdAt DESC
const sortApplications = (list) =>
  [...list].sort((a, b) => {
    const dateDiff =
      new Date(b.appliedDate || 0).getTime() - new Date(a.appliedDate || 0).getTime();
    if (dateDiff !== 0) return dateDiff;
    return new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime();
  });

const getApiErrorMessage = (error, fallbackMessage) => {
  if (error.response?.data?.message) return error.response.data.message;
  if (!error.response) {
    return 'Could not connect to the backend server. Make sure backend is running on port 5000 and MongoDB is connected.';
  }
  return fallbackMessage;
};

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
        if (!Array.isArray(data)) {
          throw new Error('Unexpected response format from backend server.');
        }
        setApplications(sortApplications(data));
      } catch (error) {
        setErrorMessage(
          getApiErrorMessage(
            error,
            error.message ||
              'Could not load applications. Make sure backend is running on port 5000.'
          )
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
          sortApplications(prev.map((app) => (app._id === updated._id ? updated : app)))
        );
        setEditingApp(null);
        setSuccessMessage(`Updated application for ${updated.companyName}.`);
      } else {
        const created = await createApplication(formData);
        setApplications((prev) => sortApplications([created, ...prev]));
        setSuccessMessage(`Added application for ${created.companyName}.`);
      }
      return true;
    } catch (error) {
      setErrorMessage(
        getApiErrorMessage(error, 'Failed to save application. Please try again.')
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
        getApiErrorMessage(error, 'Failed to delete application.')
      );
    }
  };

  // Filter applications by company name and selected status
  const filteredApplications = applications.filter((app) => {
    const matchesSearch = (app.companyName || '')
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
