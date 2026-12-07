import API_URL from './config.js';

async function sendRequest(path, token, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    method: options.method || 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': token
    },
    body: options.body ? JSON.stringify(options.body) : undefined
  });

  const result = await response.json().catch(() => ({}));

  if (!response.ok) {
    const message = result.message || result.code || 'Não foi possível comunicar com o servidor.';
    throw new Error(message);
  }

  return result;
}

export const expertService = {
  getExperts(token) {
    return sendRequest('/experts', token);
  },

  getExpert(token, id) {
    return sendRequest(`/experts/${id}`, token);
  },

  addExpert(token, payload) {
    return sendRequest('/experts', token, {
      method: 'POST',
      body: payload
    });
  },

  editExpert(token, payload) {
    return sendRequest(`/experts/${payload._id}`, token, {
      method: 'PUT',
      body: payload
    });
  },

  removeExpert(token, id) {
    return sendRequest(`/experts/${id}`, token, {
      method: 'DELETE'
    });
  }
};

export default expertService;