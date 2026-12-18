import { useState } from 'react';

function IssueForm({ onCreateIssue }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');

    if (!title.trim()) {
      setFormError('Title is required.');
      return;
    }

    try {
      setSubmitting(true);
      await onCreateIssue({
        title: title.trim(),
        description: description.trim(),
        priority,
      });
      setTitle('');
      setDescription('');
      setPriority('Medium');
    } catch (err) {
      setFormError(err.message || 'Failed to create issue.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="card form-card" onSubmit={handleSubmit}>
      <h2>Create New Issue</h2>

      {formError && <p className="error-banner">{formError}</p>}

      <div className="form-group">
        <label htmlFor="issue-title">Title *</label>
        <input
          id="issue-title"
          type="text"
          placeholder="e.g., Login button unresponsive on mobile"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          disabled={submitting}
        />
      </div>

      <div className="form-group">
        <label htmlFor="issue-description">Description</label>
        <textarea
          id="issue-description"
          rows="3"
          placeholder="Describe the steps or details..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          disabled={submitting}
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="issue-priority">Priority</label>
          <select
            id="issue-priority"
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            disabled={submitting}
          >
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
        </div>

        <button type="submit" className="btn-primary" disabled={submitting}>
          {submitting ? 'Creating...' : 'Add Issue'}
        </button>
      </div>
    </form>
  );
}

export default IssueForm;