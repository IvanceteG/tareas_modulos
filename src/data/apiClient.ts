// @ts-nocheck
// Cliente central para todas las llamadas a la API.
// En dev usa /api con proxy; en producción puede usar la URL real de la API.

const BASE_URL = import.meta.env.VITE_API_BASE_URL ?? '/api';

// Lee el token JWT guardado en localStorage tras el login
function getToken() {
  return localStorage.getItem('token');
}

async function request(endpoint, options = {}) {
  const token = getToken();

  const res = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers ?? {}),
    },
  });

  const json = await res.json();

  if (!res.ok || !json.ok) {
    throw new Error(json.error ?? 'Error desconocido de la API');
  }

  return json.data;
}

export const api = {
  get:    (endpoint)       => request(endpoint),
  post:   (endpoint, body) => request(endpoint, { method: 'POST',   body: JSON.stringify(body) }),
  put:    (endpoint, body) => request(endpoint, { method: 'PUT',    body: JSON.stringify(body) }),
  delete: (endpoint)       => request(endpoint, { method: 'DELETE' }),
};
