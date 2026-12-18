import { useCallback, useEffect, useState } from 'react';
import {
  createIssue,
  deleteIssue,
  fetchIssues,
  updateIssue,
} from './services/issueApi';
import IssueForm from './components/IssueForm';
import FilterBar from './components/FilterBar';
import IssueList from './components/IssueList';
import './App.css';

function App() {
  const [issues, setIssues] = useState([]);
  const [statusFilter, setStatusFilter] = useState('All');
  const [priorityFilter, setPriorityFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [actionError, setActionError] = useState('');

  const loadIssues = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const data = await fetchIssues({
        status: statusFilter,
        priority: priorityFilter,
        search: searchQuery,
      });
      setIssues(data);
    } catch (err) {
      setError(err.message || 'Could not load issues.');
    } finally {
      setLoading(false);
    }
  }, [statusFilter, priorityFilter, searchQuery]);

  useEffect(() => {
    loadIssues();
  }, [loadIssues]);

  const handleCreateIssue = async (payload) => {
    setActionError('');
    await createIssue(payload);
    await loadIssues();
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      setActionError('');
      const updated = await updateIssue(id, { status: newStatus });
      setIssues((prev) =>
        prev.map((item) => (item._id === id ? updated : item))
      );
    } catch (err) {
      setActionError(err.message || 'Failed to update status.');
    }
  };

  const handleDeleteIssue = async (id) => {
    try {
      setActionError('');
      await deleteIssue(id);
      setIssues((prev) => prev.filter((item) => item._id !== id));
    } catch (err) {
      setActionError(err.message || 'Failed to delete issue.');
    }
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Issue Tracker</h1>
        <p>Track, filter, and resolve project issues</p>
      </header>

      <main className="main-content">
        <IssueForm onCreateIssue={handleCreateIssue} />

        <section className="issues-section">
          <div className="section-heading">
            <h2>Issues ({issues.length})</h2>
          </div>

          <FilterBar
            search={searchQuery}
            status={statusFilter}
            priority={priorityFilter}
            onSearchChange={setSearchQuery}
            onStatusChange={setStatusFilter}
            onPriorityChange={setPriorityFilter}
          />

          {actionError && <p className="error-banner">{actionError}</p>}

          <IssueList
            issues={issues}
            loading={loading}
            error={error}
            onRetry={loadIssues}
            onStatusChange={handleStatusChange}
            onDelete={handleDeleteIssue}
          />
        </section>
      </main>
    </div>
  );
}

export default App;