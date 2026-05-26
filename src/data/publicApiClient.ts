// Cliente API para la parte pública de la app.
// Hace login automático con cuenta demo y cachea el token en memoria.

const BASE_URL = import.meta.env.VITE_API_BASE_URL ?? '/api';

const DEMO_EMAIL    = 'admin@admin.com';
const DEMO_PASSWORD = 'admin123';

let cachedToken: string | null = null;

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
    if (res.status === 401) cachedToken = null;
    throw new Error(json.error ?? 'Error desconocido');
  }

  return json.data;
}
