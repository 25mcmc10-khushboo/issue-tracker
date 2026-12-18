const API_BASE_URL = 'http://localhost:5000/api/issues';

async function parseResponse(response) {
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || `Request failed with status ${response.status}`);
  }
  return data;
}

export async function fetchIssues({ status = 'All', priority = 'All', search = '' } = {}) {
  const params = new URLSearchParams();
  if (status && status !== 'All') params.set('status', status);
  if (priority && priority !== 'All') params.set('priority', priority);
  if (search && search.trim() !== '') params.set('search', search.trim());

  const queryString = params.toString();
  const url = queryString ? `${API_BASE_URL}?${queryString}` : API_BASE_URL;
  const response = await fetch(url);
  return parseResponse(response);
}

export async function createIssue(issuePayload) {
  const response = await fetch(API_BASE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(issuePayload),
  });
  return parseResponse(response);
}

export async function updateIssue(id, updatePayload) {
  const response = await fetch(`${API_BASE_URL}/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updatePayload),
  });
  return parseResponse(response);
}

export async function deleteIssue(id) {
  const response = await fetch(`${API_BASE_URL}/${id}`, {
    method: 'DELETE',
  });
  return parseResponse(response);
}