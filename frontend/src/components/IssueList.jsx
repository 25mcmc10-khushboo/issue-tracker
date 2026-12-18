import IssueItem from './IssueItem';

function IssueList({ issues, loading, error, onRetry, onStatusChange, onDelete }) {
  if (loading) {
    return <div className="state-box">Loading issues...</div>;
  }

  if (error) {
    return (
      <div className="state-box error-box">
        <p>{error}</p>
        <button type="button" className="btn-primary" onClick={onRetry}>
          Retry
        </button>
      </div>
    );
  }

  if (issues.length === 0) {
    return (
      <div className="state-box">
        No issues found. Create one above or adjust your filters.
      </div>
    );
  }

  return (
    <div className="issue-list">
      {issues.map((issue) => (
        <IssueItem
          key={issue._id}
          issue={issue}
          onStatusChange={onStatusChange}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

export default IssueList;