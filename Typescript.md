# 📚 Documentación Técnica: Arquitectura del Proyecto

Este documento detalla la arquitectura y decisiones de diseño implementadas en este proyecto, con especial énfasis en el uso de JavaScript con React, el patrón de repositorio y la integración con una API REST respaldada por Supabase.

---

## 1. Arquitectura General

### 1.1 Stack Tecnológico

El proyecto usa **React + JavaScript** en el frontend y una **API REST con Express + Supabase** en el backend.

```
Frontend (React + JS)
       ↕ fetch / JWT
API REST (Express + Node.js)
       ↕ @supabase/supabase-js
Supabase (PostgreSQL en la nube)
```

### 1.2 Por qué JavaScript en vez de TypeScript

Los archivos del proyecto usan la extensión `.tsx` pero el código interno está escrito en **JavaScript puro**, con `// @ts-nocheck` al inicio de cada archivo para desactivar las comprobaciones de TypeScript. Esto permite usar la infraestructura de Vite/React sin las restricciones de tipado estricto.

---

## 2. Arquitectura de Datos

### 2.1 Entidades principales

Las interfaces están definidas en `src/types/index.ts` y describen la estructura de los datos que maneja la aplicación:

| Entidad | Descripción |
|---------|-------------|
| `Usuario` | Usuario del sistema (estudiante o administrador) |
| `Modulo` | Asignatura de un ciclo formativo |
| `ModuloEstudiante` | Relación entre un módulo y un estudiante, con notas y estado |
| `Tarea` | Tarea asignada a un estudiante dentro de un módulo |

### 2.2 Equivalencia Frontend ↔ API

Los datos vienen de Supabase en formato `snake_case`. Los repositorios los convierten al formato `camelCase` que usa el frontend:

```javascript
// Lo que devuelve la API (snake_case)
{
  modulo_id: "uuid",
  estudiante_id: "uuid",
  nota_trimestre1: 7.5,
  ciclo_formativo: "DAW"
}

// Lo que usa el frontend (camelCase)
{
  moduloId: "uuid",
  estudianteId: "uuid",
  notas: { trimestre1: 7.5 },
  cicloFormativo: "DAW"
}
```

---

## 3. Cliente API Central

### 3.1 apiClient.ts

Todas las peticiones HTTP pasan por `src/data/apiClient.ts`. Este archivo:
- Lee el JWT del `localStorage` y lo añade automáticamente al header `Authorization`
- Lanza un error si la respuesta no es `ok`
- Centraliza la URL base de la API

```javascript
const BASE_URL = 'http://localhost:3000/api';

async function request(endpoint, options = {}) {
  const token = localStorage.getItem('token');

  const res = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });

  const json = await res.json();
  if (!res.ok || !json.ok) throw new Error(json.error ?? 'Error de la API');
  return json.data;
}

export const api = {
  get:    (endpoint)       => request(endpoint),
  post:   (endpoint, body) => request(endpoint, { method: 'POST',   body: JSON.stringify(body) }),
  put:    (endpoint, body) => request(endpoint, { method: 'PUT',    body: JSON.stringify(body) }),
  delete: (endpoint)       => request(endpoint, { method: 'DELETE' }),
};
```

---

## 4. Patrón Repositorio

### 4.1 Qué es y para qué sirve

El patrón repositorio actúa como abstracción de la capa de acceso a datos. Los componentes React no saben de dónde vienen los datos — solo llaman a métodos del repositorio.

```
Componente React
      ↓ llama a
Repositorio (ApiModuloRepository)
      ↓ hace fetch a
API REST (Express)
      ↓ consulta
Supabase (PostgreSQL)
```

### 4.2 Repositorios disponibles

Los repositorios están en `src/data/repositories/`:

| Archivo | Qué gestiona |
|---------|-------------|
| `ApiModuloRepository.ts` | CRUD de módulos |
| `ApiModuloEstudianteRepository.ts` | Notas, estado y asignaciones módulo-estudiante |
| `ApiTareaRepository.ts` | CRUD de tareas |

### 4.3 Ejemplo: ApiTareaRepository

```javascript
// Convierte snake_case (API) a camelCase (frontend)
function mapearDesdeAPI(t) {
  return {
    id:               t.id,
    moduloId:         t.modulo_id,
    estudianteId:     t.estudiante_id,
    titulo:           t.titulo,
    descripcion:      t.descripcion,
    fechaCreacion:    t.fecha_creacion,
    fechaVencimiento: t.fecha_vencimiento ?? undefined,
    estado:           t.estado,
    nota:             t.nota ?? undefined,
  };
}

export class ApiTareaRepository {

  async getByModuloId(moduloId) {
    const data = await api.get(`/tareas/modulo/${moduloId}`);
    return data.map(mapearDesdeAPI);
  }

  async create(item) {
    const data = await api.post('/tareas', {
      modulo_id:         item.moduloId,
      estudiante_id:     item.estudianteId,
      titulo:            item.titulo,
      descripcion:       item.descripcion,
      fecha_vencimiento: item.fechaVencimiento ?? null,
      estado:            item.estado,
      nota:              item.nota ?? null,
    });
    return mapearDesdeAPI(data);
  }

  async update(id, item) {
    const body = {};
    if (item.estado !== undefined) body.estado = item.estado;
    if (item.nota   !== undefined) body.nota   = item.nota ?? null;
    const data = await api.put(`/tareas/${id}`, body);
    return mapearDesdeAPI(data);
  }

  async delete(id) {
    await api.delete(`/tareas/${id}`);
    return true;
  }
}
```

---

## 5. Autenticación con JWT

### 5.1 Flujo de login

```
Usuario introduce email + password
            ↓
AuthProvider.login() → POST /api/auth/login
            ↓
API valida credenciales con bcrypt
            ↓
API devuelve { token, usuario }
            ↓
Frontend guarda token en localStorage('token')
Frontend guarda usuario en localStorage('sessionUser')
            ↓
Todos los fetch siguientes incluyen:
Authorization: Bearer <token>
```

### 5.2 AuthProvider

`src/contexts/AuthProvider.tsx` gestiona el estado de autenticación global:

```javascript
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  // Al cargar la app, recuperar sesión guardada
  useEffect(() => {
    const stored = localStorage.getItem('sessionUser');
    if (stored) setUser(JSON.parse(stored));
  }, []);

  const login = async (email, password) => {
    const data = await api.post('/auth/login', { email, password });
    localStorage.setItem('token', data.token);
    localStorage.setItem('sessionUser', JSON.stringify({
      id:    data.usuario.id,
      name:  data.usuario.nombre,
      email: data.usuario.email,
      role:  data.usuario.rol === 'administrador' ? 'admin' : 'estudiante',
    }));
    setUser(userMapeado);
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('sessionUser');
    setUser(null);
  };
}
```

**Nota:** El único uso de `localStorage` que queda es para guardar el token JWT y los datos básicos de sesión. Los datos de la aplicación (módulos, tareas, notas) están en Supabase.

---

## 6. Registro de nuevos estudiantes

Al registrarse, la API hace automáticamente tres cosas:

1. Crea el usuario en Supabase con la contraseña hasheada con `bcrypt`
2. Asigna todos los módulos del ciclo del estudiante en `modulos_estudiantes` con estado `cursando`
3. Inserta las tareas mock del ciclo en la tabla `tareas`

```javascript
// En auth.service.js (API)
async function register(dto) {
  const password_hash = await bcrypt.hash(dto.password, 10);
  const { data } = await supabase.from('usuarios').insert({ ...dto, password_hash });

  if (data.rol === 'estudiante') {
    await inicializarModulosEstudiante(data.id, data.ciclo_formativo);
    await inicializarTareasMock(data.id, data.ciclo_formativo);
  }
}
```

---

## 7. Componentes React

### 7.1 Patrón general de un componente con datos

```javascript
// 1. Instancia del repositorio fuera del componente (singleton)
const tareaRepo = new ApiTareaRepository();

export default function TascaList({ moduloId, estudianteId }) {
  const [tareas, setTareas] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // 2. Carga de datos al montar
  useEffect(() => {
    carregarTareas();
  }, [moduloId, estudianteId]);

  const carregarTareas = async () => {
    setIsLoading(true);
    const data = await tareaRepo.getByModuloId(moduloId);
    setTareas(data.filter(t => t.estudianteId === estudianteId));
    setIsLoading(false);
  };

  // 3. Operaciones CRUD
  const handleEliminar = async (id) => {
    await tareaRepo.delete(id);
    await carregarTareas(); // Recargar lista
  };
}
```

### 7.2 Hooks utilizados

| Hook | Para qué se usa |
|------|----------------|
| `useState` | Estado local del componente (datos, loading, errores) |
| `useEffect` | Cargar datos al montar o cuando cambian las dependencias |
| `useMemo` | Filtrar/ordenar listas sin recalcular en cada render |
| `useCallback` | Estabilizar funciones que se pasan como props |
| `useParams` | Leer parámetros de la URL (ej: id del módulo) |
| `useNavigate` | Navegar entre páginas programáticamente |
| `useAuth` | Hook personalizado para acceder al usuario autenticado |

---

## 8. Estructura de rutas (App.tsx)

| Ruta | Componente | Acceso |
|------|-----------|--------|
| `/` | `HomePage` | Público |
| `/login` | `LoginPage` | Público |
| `/register` | `RegisterPage` | Público |
| `/estudiante` | `EstudianteDashboard` | Estudiante |
| `/estudiante/modulos` | `ModulsEstudiant` | Estudiante |
| `/estudiante/modulos/:id` | `ModulDetallPage` | Estudiante |
| `/admin` | `AdminDashboard` | Admin |
| `/admin/modulos` | `AdminDashboard` | Admin |

---

## 9. Base de datos: Tablas en Supabase

| Tabla | Descripción |
|-------|-------------|
| `usuarios` | Usuarios del sistema con password hasheado |
| `modulos` | Módulos por ciclo formativo y curso |
| `modulos_estudiantes` | Relación módulo-estudiante con notas y estado |
| `tareas` | Tareas asignadas a estudiantes por módulo |

Las foreign keys tienen `ON DELETE CASCADE`, por lo que al borrar un módulo se borran automáticamente sus `modulos_estudiantes` y `tareas` asociadas.

---

## 10. Flujo completo de datos

```
┌─ App arranca ──────────────────────────┐
│  AuthProvider lee localStorage         │
│  Si hay token → restaura sesión        │
└───────────────┬────────────────────────┘
                ↓
┌─ Estudiante hace login ────────────────┐
│  POST /api/auth/login                  │
│  Guarda token + sessionUser            │
└───────────────┬────────────────────────┘
                ↓
┌─ Navega a /estudiante/modulos ─────────┐
│  ModulsEstudiant monta                 │
│  → GET /api/modulos-estudiantes/:id    │
│  → GET /api/modulos                    │
│  Combina y muestra tarjetas            │
└───────────────┬────────────────────────┘
                ↓
┌─ Entra a un módulo ────────────────────┐
│  ModulDetallPage monta                 │
│  → GET /api/modulos-estudiantes/:id    │
│  → GET /api/modulos/:id                │
│  → GET /api/tareas/modulo/:id          │
│  Muestra notas + lista de tareas       │
└────────────────────────────────────────┘
```