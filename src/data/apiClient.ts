// @ts-nocheck
// Cliente central para todas las llamadas a la API.
// Guarda el token en localStorage y lo añade automáticamente a cada petición.

// URL base de la API desplegada en Railway
const BASE_URL = 'https://apitareasjs-production.up.railway.app/api';

// Lee el token JWT guardado en localStorage tras el login
function getToken() {
  return localStorage.getItem('token');
}

// Función genérica que ejecuta cualquier petición HTTP a la API.
// Añade automáticamente el token y el Content-Type a las cabeceras.
async function request(endpoint, options = {}) {
  const token = getToken();

  const res = await fetch(`${BASE_URL}${endpoint}`, {
    // Combina las opciones pasadas (method, body...) con las cabeceras generadas
    ...options,
    headers: {
      'Content-Type': 'application/json',
      // Solo añade Authorization si hay token — si no, el objeto queda vacío
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      // Permite sobreescribir cabeceras desde fuera si hace falta
      ...(options.headers ?? {}),
    },
  });

  // Parsea la respuesta JSON del servidor
  const json = await res.json();

  // Lanza error si el status HTTP no es 2xx o si la API indica fallo con ok: false
  if (!res.ok || !json.ok) {
    throw new Error(json.error ?? 'Error desconocido de la API');
  }

  // Devuelve solo el campo data, que es el payload útil de la respuesta
  return json.data;
}

// Objeto público con los cuatro métodos HTTP que usa la app
export const api = {
  get:    (endpoint)       => request(endpoint),
  post:   (endpoint, body) => request(endpoint, { method: 'POST',   body: JSON.stringify(body) }),
  put:    (endpoint, body) => request(endpoint, { method: 'PUT',    body: JSON.stringify(body) }),
  delete: (endpoint)       => request(endpoint, { method: 'DELETE' }),
};
