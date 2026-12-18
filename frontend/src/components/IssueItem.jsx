import { useState } from 'react';

function IssueItem({ issue, onStatusChange, onDelete }) {
  const [busy, setBusy] = useState(false);

  const handleStatusSelect = async (e) => {
    const newStatus = e.target.value;
    try {
      setBusy(true);
      await onStatusChange(issue._id, newStatus);
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteClick = async () => {
    try {
      setBusy(true);
      await onDelete(issue._id);
    } finally {
      setBusy(false);
    }
  };

  const formattedDate = issue.createdAt
    ? new Date(issue.createdAt).toLocaleDateString()
    : '';

  return (
    <article className="card issue-card">
      <div className="issue-header">
        <h3>{issue.title}</h3>
        <span className={`badge priority-${issue.priority.toLowerCase()}`}>
          {issue.priority}
        </span>
      </div>

      {issue.description && <p className="issue-desc">{issue.description}</p>}

      <div className="issue-footer">
        <span className="issue-meta">Created: {formattedDate}</span>

        <div className="issue-actions">
          <label className="sr-only" htmlFor={`status-${issue._id}`}>
            Status
          </label>
          <select
            id={`status-${issue._id}`}
            value={issue.status}
            onChange={handleStatusSelect}
            disabled={busy}
          >
            <option value="Open">Open</option>
            <option value="In Progress">In Progress</option>
            <option value="Resolved">Resolved</option>
          </select>

          <button
            type="button"
            className="btn-danger"
            onClick={handleDeleteClick}
            disabled={busy}
          >
            Delete
          </button>
        </div>
      </div>
    </article>
  );
}

export default IssueItem;