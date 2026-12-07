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

export const sponsorService = {
  getSponsors(token) {
    return sendRequest('/sponsors', token);
  },

  getSponsor(token, id) {
    return sendRequest(`/sponsors/${id}`, token);
  },

  addSponsor(token, payload) {
    return sendRequest('/sponsors', token, {
      method: 'POST',
      body: payload
    });
  },

  editSponsor(token, payload) {
    return sendRequest(`/sponsors/${payload._id}`, token, {
      method: 'PUT',
      body: payload
    });
  },

  removeSponsor(token, id) {
    return sendRequest(`/sponsors/${id}`, token, {
      method: 'DELETE'
    });
  }
};

export default sponsorService;
