/* ==========================================================================
   AI Travel Plan — Centralized Fetch API Client
   ========================================================================== */

(function () {
  const API_BASE_URL = 'http://localhost:8080/api';
  const TOKEN_KEY = 'ai_travel_plan_jwt';

  function getToken() {
    try {
      return sessionStorage.getItem(TOKEN_KEY);
    } catch (_) {
      return null;
    }
  }

  function setToken(token) {
    try {
      if (token) {
        sessionStorage.setItem(TOKEN_KEY, token);
      } else {
        sessionStorage.removeItem(TOKEN_KEY);
      }
    } catch (_) {
      // Ignore storage errors
    }
  }

  async function apiRequest(endpoint, options = {}) {
    const {
      method = 'GET',
      body = null,
      headers = {},
      timeoutMs = 25000,
      skipAuth = false
    } = options;

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);

    const requestHeaders = {
      'Content-Type': 'application/json',
      ...headers
    };

    const token = getToken();
    if (!skipAuth && token) {
      requestHeaders['Authorization'] = `Bearer ${token}`;
    }

    let response;
    try {
      response = await fetch(`${API_BASE_URL}${endpoint}`, {
        method,
        headers: requestHeaders,
        body: body !== null ? JSON.stringify(body) : undefined,
        signal: controller.signal
      });
    } catch (err) {
      clearTimeout(timer);
      if (err.name === 'AbortError') {
        throw new Error('Request timed out. Please check your connection and try again.');
      }
      throw new Error('Unable to reach the backend server at http://localhost:8080.');
    } finally {
      clearTimeout(timer);
    }

    const payload = await response.json().catch(() => null);

    if (!response.ok) {
      if (response.status === 401 && !skipAuth) {
        setToken(null);
        window.dispatchEvent(new CustomEvent('auth:unauthorized'));
      }
      const message = payload?.message || `Request failed (${response.status})`;
      const error = new Error(message);
      error.status = response.status;
      error.errorCode = payload?.errorCode;
      throw error;
    }

    if (payload && typeof payload === 'object' && 'data' in payload && 'success' in payload) {
      return payload.data;
    }
    return payload;
  }

  window.ApiService = {
    API_BASE_URL,
    getToken,
    setToken,
    request: apiRequest,

    health: () => apiRequest('/health', { skipAuth: true, timeoutMs: 5000 }),

    auth: {
      register: (payload) => apiRequest('/auth/register', { method: 'POST', body: payload, skipAuth: true }),
      login: (payload) => apiRequest('/auth/login', { method: 'POST', body: payload, skipAuth: true }),
      logout: () => apiRequest('/auth/logout', { method: 'POST' }),
      me: () => apiRequest('/auth/me')
    },

    destinations: {
      list: () => apiRequest('/destinations'),
      getById: (id) => apiRequest(`/destinations/${id}`),
      search: (params = {}) => {
        const query = new URLSearchParams();
        if (params.keyword) query.set('keyword', params.keyword);
        if (params.category && params.category !== 'ALL') query.set('category', params.category);
        if (params.country && params.country !== 'ALL') query.set('country', params.country);
        if (params.maxBudget) query.set('maxBudget', String(params.maxBudget));
        const qs = query.toString();
        return apiRequest(`/destinations/search${qs ? `?${qs}` : ''}`);
      }
    },

    trips: {
      list: () => apiRequest('/trips'),
      getById: (id) => apiRequest(`/trips/${id}`),
      create: (payload) => apiRequest('/trips', { method: 'POST', body: payload }),
      update: (id, payload) => apiRequest(`/trips/${id}`, { method: 'PUT', body: payload }),
      remove: (id) => apiRequest(`/trips/${id}`, { method: 'DELETE' })
    },

    itinerary: {
      getByTrip: (tripId) => apiRequest(`/trips/${tripId}/itinerary`),
      updateItem: (itemId, payload) => apiRequest(`/itinerary-items/${itemId}`, { method: 'PUT', body: payload }),
      deleteItem: (itemId) => apiRequest(`/itinerary-items/${itemId}`, { method: 'DELETE' })
    },

    budget: {
      getByTrip: (tripId) => apiRequest(`/trips/${tripId}/budget`),
      updateByTrip: (tripId, payload) => apiRequest(`/trips/${tripId}/budget`, { method: 'PUT', body: payload })
    },

    saved: {
      list: () => apiRequest('/saved-destinations'),
      save: (destinationId) => apiRequest(`/saved-destinations/${destinationId}`, { method: 'POST' }),
      remove: (destinationId) => apiRequest(`/saved-destinations/${destinationId}`, { method: 'DELETE' })
    },

    ai: {
      generateItinerary: (payload) =>
        apiRequest('/ai/itineraries/generate', { method: 'POST', body: payload, timeoutMs: 60000 })
    }
  };
})();
