// Cliente API especial para la parte pública de la app.
// El endpoint /modulos requiere autenticación en el backend, así que hacemos
// un login automático con una cuenta de solo lectura (demo) y cacheamos el token
// en memoria. El usuario nunca lo ve ni lo necesita.

// URL base de la API
const BASE_URL = 'https://apitareasjs-production.up.railway.app/api';

// Credenciales de la cuenta demo de solo lectura
const DEMO_EMAIL    = 'admin@admin.com';
const DEMO_PASSWORD = 'admin123';

// Token cacheado en memoria (se pierde al recargar, se obtiene de nuevo automáticamente)
let cachedToken: string | null = null;

// Obtiene el token: si ya lo tenemos lo reutiliza, si no hace login automático
async function getPublicToken(): Promise<string> {
  // Si ya tenemos token en memoria, lo reutilizamos sin hacer login de nuevo
  if (cachedToken) return cachedToken;

  // Hace login con la cuenta demo para obtener un JWT
  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: DEMO_EMAIL, password: DEMO_PASSWORD }),
  });

  // Parsea la respuesta del servidor
  const json = await res.json();

  // Si el login falla lanza un error para que la página lo muestre al usuario
  if (!res.ok || !json.ok) {
    throw new Error('No se pudo inicializar la vista pública');
  }

  // Guarda el token en memoria para reutilizarlo en las siguientes peticiones
  cachedToken = json.data.token as string;
  return cachedToken;
}

// Función GET pública: obtiene token automáticamente y hace la petición
export async function publicGet(endpoint: string) {
  // Obtiene el token (desde caché o haciendo login automático)
  const token = await getPublicToken();

  // Hace la petición GET al endpoint con el token en la cabecera
  const res = await fetch(`${BASE_URL}${endpoint}`, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
  });

  // Parsea la respuesta
  const json = await res.json();

  if (!res.ok || !json.ok) {
    // Si el token expiró, lo limpiamos para que se renueve en el próximo intento
    if (res.status === 401) {
      cachedToken = null;
    }
    throw new Error(json.error ?? 'Error desconocido');
  }

  // Devuelve solo el campo data con los módulos
  return json.data;
}
