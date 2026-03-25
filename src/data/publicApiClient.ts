// Cliente API especial para la parte pública de la app.
// El endpoint /modulos requiere autenticación en el backend, así que hacemos
// un login automático con una cuenta de solo lectura (demo) y cacheamos el token
// en memoria. El usuario nunca lo ve ni lo necesita.

const BASE_URL = 'https://apitareasjs-production.up.railway.app/api';

// Credenciales de la cuenta demo de solo lectura
const DEMO_EMAIL    = 'admin@admin.com';
const DEMO_PASSWORD = 'admin123';

// Token cacheado en memoria (se pierde al recargar, se obtiene de nuevo automáticamente)
let cachedToken: string | null = null;

// Obtiene el token: si ya lo tenemos lo reutiliza, si no hace login automático
async function getPublicToken(): Promise<string> {
  if (cachedToken) return cachedToken;

  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: DEMO_EMAIL, password: DEMO_PASSWORD }),
  });

  const json = await res.json();

  if (!res.ok || !json.ok) {
    throw new Error('No se pudo inicializar la vista pública');
  }

  cachedToken = json.data.token as string;
  return cachedToken;
}

// Función GET pública: obtiene token automáticamente y hace la petición
export async function publicGet(endpoint: string) {
  const token = await getPublicToken();

  const res = await fetch(`${BASE_URL}${endpoint}`, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
  });

  const json = await res.json();

  if (!res.ok || !json.ok) {
    // Si el token expiró, lo limpiamos para que se renueve en el próximo intento
    if (res.status === 401) {
      cachedToken = null;
    }
    throw new Error(json.error ?? 'Error desconocido');
  }

  return json.data;
}
