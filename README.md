# Tareas Módulos

Una aplicación web para que los estudiantes de ciclos formativos puedan organizar sus módulos, tareas y notas desde un solo sitio. Los administradores pueden gestionar el catálogo de módulos de cada ciclo.

---

## Tabla de contenidos

- [¿Qué hace esta app?](#qué-hace-esta-app)
- [Tecnologías usadas](#tecnologías-usadas)
- [Instalación rápida](#instalación-rápida)
- [Cómo funciona por dentro](#cómo-funciona-por-dentro)
- [Partes difíciles explicadas](#partes-difíciles-explicadas)
- [Estructura de archivos](#estructura-de-archivos)
- [Las 12 historias de usuario](#las-12-historias-de-usuario)
- [Flujos principales de datos](#flujos-principales-de-datos)
- [Bugs corregidos](#bugs-corregidos)

---

## ¿Qué hace esta app?

La app tiene dos roles con experiencias completamente distintas.

**Estudiante:** Al registrarse elige su ciclo (DAW, DAM, ASIR o SMR) y automáticamente se le asignan todos los módulos de ese ciclo, cada uno con sus propias tareas de ejemplo ya cargadas. Desde su dashboard puede ver todos sus módulos, filtrarlos por curso o estado, entrar al detalle de cada módulo para ver las tareas, crear tareas nuevas, cambiar su estado (pendiente, en progreso, completada) y gestionar las notas de cada evaluación (T1, T2, T3, ordinaria, extraordinaria).

**Administrador:** Accede a un panel con sidebar de navegación donde puede crear, editar y eliminar módulos por ciclo. Cualquier cambio se propaga automáticamente: si crea un módulo nuevo para DAW, ese módulo aparece en el perfil de todos los estudiantes de DAW. Si lo borra, desaparece de todos.

---

## Tecnologías usadas

### Frontend
- **React 19 + JavaScript** — componentes funcionales con hooks, `// @ts-nocheck` para desactivar TypeScript
- **Vite 7** — bundler ultrarrápido, HMR instantáneo
- **React Router DOM v7** — enrutamiento del lado del cliente
- **Tailwind CSS v4** — utilidades CSS, diseño responsive
- **shadcn/ui + Radix UI** — componentes accesibles
- **lucide-react** — iconos SVG en React

### Backend
- **Node.js + Express** — API REST con autenticación JWT
- **Supabase (PostgreSQL)** — base de datos relacional en la nube
- **bcryptjs** — hash de contraseñas
- **jsonwebtoken** — tokens JWT

---

## Instalación rápida

### 1. Configurar la API

```bash
cd api_tareas
npm install
cp .env.example .env
# Rellenar SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY y JWT_SECRET en .env
```

Ejecutar `schema.sql` en **Supabase → SQL Editor**, luego:

```bash
npm run seed        # Inserta módulos, usuarios demo y tareas
npm run seed:reset  # Borra todo y vuelve a insertar
npm run dev         # API en http://localhost:3000
```

### 2. Arrancar el frontend

```bash
cd tareas_modulos
npm install
npm run dev         # Frontend en http://localhost:5173
```

### Credenciales de demo

| Rol           | Email           | Contraseña | Ciclo |
|---------------|-----------------|------------|-------|
| Administrador | admin@admin.com | admin123   | DAW   |
| Estudiante    | maria@demo.com  | 123456     | DAW   |
| Estudiante    | carlos@demo.com | 123456     | DAM   |
| Estudiante    | ana@demo.com    | 123456     | ASIR  |
| Estudiante    | pedro@demo.com  | 123456     | SMR   |

---

## Cómo funciona por dentro

### El cliente API central (`src/data/apiClient.ts`)

Todas las peticiones HTTP pasan por aquí. Lee el JWT del localStorage y lo añade automáticamente al header `Authorization` de cada petición. Los componentes nunca hacen `fetch` directamente — siempre usan `api.get()`, `api.post()`, etc.

### El patrón repositorio

Los componentes no hablan con la API directamente. Lo hacen a través de repositorios que encapsulan las llamadas y traducen el formato `snake_case` de Supabase al `camelCase` del frontend:

```
Componente React
      ↓ llama a
ApiTareaRepository.getByModuloId()
      ↓ hace fetch a
GET /api/tareas/modulo/:id
      ↓ consulta
Supabase (PostgreSQL)
```

### La autenticación JWT

Al hacer login, la API devuelve un token JWT. El frontend lo guarda en `localStorage('token')` y el `apiClient` lo incluye en todas las peticiones siguientes. Si el token falta o es inválido, la API responde con 401 y el usuario tiene que volver a hacer login.

---

## Partes difíciles explicadas

### 1. Autenticación con JWT (`src/contexts/AuthProvider.tsx`)

El `AuthProvider` envuelve toda la app y gestiona quién está logueado. La parte más importante es el `useEffect` que recupera la sesión al arrancar la app sin necesitar hacer login de nuevo:

```javascript
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  // Se ejecuta UNA SOLA VEZ al montar el componente (array [] vacío)
  // Recupera la sesión guardada para que al recargar no pierdas el login
  useEffect(() => {
    const stored = localStorage.getItem("sessionUser");
    if (stored) {
      setUser(JSON.parse(stored)); // Restaura el usuario sin hacer login de nuevo
    }
  }, []); // [] = solo al montar, nunca más

  const login = async (email, password) => {
    setError(null);
    setIsLoading(true);
    try {
      const data = await api.post('/auth/login', { email, password });

      // Guarda el JWT para que apiClient lo use en todas las peticiones siguientes
      localStorage.setItem('token', data.token);

      // Adapta el formato de la API al formato del contexto
      const userMapeado = {
        id:    data.usuario.id,
        name:  data.usuario.nombre,
        email: data.usuario.email,
        // La API dice "administrador", el contexto dice "admin"
        role:  data.usuario.rol === 'administrador' ? 'admin' : 'estudiante',
      };

      localStorage.setItem('sessionUser', JSON.stringify(userMapeado));
      setUser(userMapeado);
    } catch (err) {
      setError(err.message ?? 'Error al iniciar sesión');
    } finally {
      setIsLoading(false); // Siempre se ejecuta, haya error o no
    }
  };

  const logout = () => {
    localStorage.removeItem('token');       // Sin esto, las peticiones seguirían con el token viejo
    localStorage.removeItem('sessionUser');
    setUser(null); // React detecta el cambio y actualiza toda la UI
  };

  // !!user convierte el objeto (o null) a booleano: !!{id:"123"} → true, !!null → false
  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user, isLoading, error }}>
      {children}
    </AuthContext.Provider>
  );
}
```

### 2. Rutas protegidas (`src/components/auth/ProtectedRoute.tsx`)

Evita que un estudiante entre al panel de admin (y viceversa) redirigiendo según el rol:

```javascript
export default function ProtectedRoute({ children, role }) {
  const { isAuthenticated, user, isLoading } = useAuth();

  if (isLoading) return null; // Mientras carga, no redirigir todavía

  // Si no hay sesión activa, mandar al login
  if (!isAuthenticated) return <Navigate to="/login" replace />;

  // Si el rol no coincide, mandar a su propio dashboard
  if (role && user?.role !== role) {
    return <Navigate to={user?.role === 'admin' ? '/admin' : '/estudiante'} replace />;
  }

  return children; // Todo correcto: renderizar la página protegida
}
```

En `App.tsx` se usa así — el componente solo se renderiza si el rol es correcto:

```jsx
<Route
  path="/admin"
  element={
    <ProtectedRoute role="admin">
      <AdminDashboard />
    </ProtectedRoute>
  }
/>
```

### 3. Optimistic update en el estado de la tarea (`src/components/common/tasca/TascaCard.tsx`)

Cuando el usuario cambia el estado de una tarea, la UI se actualiza **de inmediato** sin esperar a que la API confirme. Si la API falla, se revierte. Esto hace la experiencia instantánea:

```javascript
const handleCanviEstat = async (nouEstat) => {
  const estatAnterior = estatLocal; // Guardar el estado actual por si hay que revertir

  setEstatLocal(nouEstat); // 1. Actualiza la UI inmediatamente (optimistic update)
  setIsGuardant(true);

  try {
    await onCanviEstat(tarea.id, nouEstat); // 2. Llama a la API en segundo plano
    // Si llega aquí, todo fue bien — la UI ya estaba actualizada
  } catch {
    setEstatLocal(estatAnterior); // 3. Si falla, revertir al estado anterior
    setErrorEstat("No se pudo guardar el cambio");
  } finally {
    setIsGuardant(false);
  }
};
```

Sin optimistic update, el usuario vería la UI sin cambiar durante 200-500ms mientras espera la API. Con este patrón el cambio es visual e instantáneo.

### 4. Filtrado y ordenación con `useMemo` (`src/components/common/tasca/TascaList.tsx`)

`useMemo` guarda el resultado de una operación y solo lo recalcula cuando cambian sus dependencias. Sin él, el filtrado se ejecutaría en cada render aunque no hayan cambiado ni las tareas ni los filtros:

```javascript
const tareasFiltrades = useMemo(() => {
  let result = [...tareas]; // Copia para no mutar el array original

  // Filtros combinados (AND lógico): se aplican todos a la vez
  if (filtreEstat !== "tots")
    result = result.filter((t) => t.estado === filtreEstat);

  if (dataInici)
    result = result.filter((t) => new Date(t.fechaCreacion) >= new Date(dataInici));

  if (dataFi)
    result = result.filter((t) => new Date(t.fechaCreacion) <= new Date(dataFi + "T23:59:59"));

  // Ordenación según el criterio seleccionado
  const estatOrdre = { pendiente: 0, "en-progreso": 1, completada: 2 };

  result.sort((a, b) => {
    let comp = 0;
    switch (ordenacio) {
      case "fechaCreacion":
        comp = new Date(a.fechaCreacion).getTime() - new Date(b.fechaCreacion).getTime();
        break;
      case "fechaVencimiento":
        // Tareas sin fecha van al final (año 9999)
        comp = new Date(a.fechaVencimiento || "9999").getTime()
             - new Date(b.fechaVencimiento || "9999").getTime();
        break;
      case "estado":
        comp = estatOrdre[a.estado] - estatOrdre[b.estado];
        break;
      case "titulo":
        comp = a.titulo.localeCompare(b.titulo); // localeCompare respeta tildes y ñ
        break;
      case "nota":
        comp = (a.nota ?? -1) - (b.nota ?? -1); // Sin nota va al principio
        break;
    }
    // direccio "asc" o "desc" — multiplicar por -1 invierte el orden
    return direccio === "asc" ? comp : -comp;
  });

  return result;

// Solo recalcula si cambia alguna de estas variables
}, [tareas, filtreEstat, dataInici, dataFi, ordenacio, direccio]);
```

### 5. `useCallback` para evitar bucles infinitos (`src/components/common/tasca/TascaList.tsx`)

`useCallback` memoriza una función para que su referencia no cambie entre renders. Sin él, `carregarTareas` sería una función nueva en cada render, lo que haría que el `useEffect` se ejecutara infinitamente:

```javascript
// Sin useCallback: carregarTareas es nueva en cada render → useEffect se dispara infinitamente
// Con useCallback: carregarTareas solo cambia si cambian moduloId o estudianteId
const carregarTareas = useCallback(async () => {
  setIsLoading(true);
  setError(null);
  try {
    const data         = await tareaRepo.getByModuloId(moduloId);
    const delEstudiant = data.filter((t) => t.estudianteId === estudianteId);
    setTareas(delEstudiant);
  } catch (err) {
    setError("No s'han pogut carregar les tasques.");
  } finally {
    setIsLoading(false);
  }
}, [moduloId, estudianteId]); // Solo cambia si cambia el módulo o el estudiante

useEffect(() => {
  carregarTareas();
}, [carregarTareas]); // Estable: solo se re-ejecuta cuando carregarTareas cambia
```

### 6. Verificación de acceso al detalle de módulo (`src/pages/ModulDetallPage.tsx`)

Al entrar al detalle de un módulo, hay que verificar que pertenece al estudiante logueado. Sin esto, cualquier estudiante podría ver los módulos de otro cambiando la URL manualmente:

```javascript
const carregarModul = async () => {
  setIsLoading(true);
  try {
    const me = await moduloEstudianteRepo.getById(moduloEstudianteId);

    if (!me) { setError("No se encontró el módulo."); return; }

    // Verificación de seguridad: el módulo debe pertenecer al usuario logueado
    if (me.estudianteId !== user.id) {
      setError("No tienes acceso a este módulo.");
      return; // Para aquí, no carga los datos
    }

    const m = await moduloRepo.getById(me.moduloId);
    if (!m) { setError("No se encontró la información del módulo."); return; }

    setModuloEstudiante(me);
    setModulo(m);
  } catch (err) {
    setError("Error al cargar el módulo. Inténtalo de nuevo.");
  } finally {
    setIsLoading(false); // Siempre desactiva el loading, haya error o no
  }
};
```

### 7. Sincronización admin → estudiantes (`src/components/admin/GestioModuls.tsx`)

Cuando el admin crea un módulo, hay que asignárselo a todos los estudiantes del ciclo. Requiere varias llamadas a la API en secuencia:

```javascript
const handleCrear = async (dades) => {
  try {
    // 1. Comprobar duplicados (mismo nombre + ciclo + curso)
    const tots = await modulRepo.getAll();
    const duplicat = tots.find(
      (m) =>
        m.nombre.toLowerCase() === dades.nombre.toLowerCase() &&
        m.cicloFormativo === dades.cicloFormativo &&
        m.curso === dades.curso
    );
    if (duplicat) {
      setErrorModal("Ya existe un módulo con ese nombre en el mismo ciclo y curso.");
      return;
    }

    // 2. Crear el módulo en Supabase
    const nouModul = await modulRepo.create(dades);

    // 3. Obtener todos los usuarios y filtrar estudiantes del ciclo afectado
    const estudiants = await api.get('/usuarios');
    const estudiantsCicle = estudiants.filter(
      (u) => u.ciclo_formativo === dades.cicloFormativo && u.rol === 'estudiante'
    );

    // 4. Asignar el módulo a cada estudiante del ciclo
    for (const estudiant of estudiantsCicle) {
      await modulEstudiantRepo.create({
        moduloId:     nouModul.id,
        estudianteId: estudiant.id,
        estado:       'cursando',
        notas:        {},
      });
    }

    await carregarModuls();
    mostrarExit(`Módulo "${nouModul.nombre}" creado correctamente.`);
  } catch (err) {
    setErrorModal(err.message ?? "Error inesperado al crear el módulo.");
  }
};
```

### 8. Middleware JWT en la API (`api_tareas/src/middleware/auth.js`)

Cada petición protegida pasa por este middleware antes de llegar al controlador. Verifica el token y guarda los datos del usuario en `req.usuario`:

```javascript
function authMiddleware(req, res, next) {
  const header = req.headers.authorization;

  // El header debe tener el formato: "Bearer eyJhbGci..."
  if (!header || !header.startsWith('Bearer ')) {
    return res.status(401).json({ ok: false, error: 'Token no proporcionado' });
  }

  const token = header.split(' ')[1]; // Extraer solo el token sin "Bearer "

  try {
    // Verifica la firma del token con la clave secreta del .env
    // Si fue manipulado o expiró, lanza un error automáticamente
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.usuario = payload; // Guarda los datos para usarlos en el controlador
    next(); // Continuar al controlador
  } catch {
    res.status(401).json({ ok: false, error: 'Token inválido o expirado' });
  }
}

// Se encadena después de authMiddleware para rutas solo de administrador
function adminOnly(req, res, next) {
  if (req.usuario?.rol !== 'administrador') {
    return res.status(403).json({ ok: false, error: 'Acceso restringido a administradores' });
  }
  next();
}
```

### 9. Inicialización de tareas al registrarse (`api_tareas/src/services/auth.service.js`)

Al registrarse un estudiante, la API cruza los módulos reales de Supabase con el array de tareas de ejemplo usando el nombre del módulo como clave:

```javascript
async function inicializarTareasMock(estudianteId, cicloFormativo) {
  // Obtener los módulos del ciclo con su ID real de Supabase
  const { data: modulos } = await supabase
    .from('modulos')
    .select('id, nombre')
    .eq('ciclo_formativo', cicloFormativo);

  if (!modulos || modulos.length === 0) return;

  // Crear un Map para buscar el ID por nombre en O(1) en vez de O(n)
  // { "Programación" → "uuid-123", "Bases de Datos" → "uuid-456" }
  const modulosPorNombre = new Map(modulos.map((m) => [m.nombre, m.id]));

  // Filtrar del array TAREAS_MOCK solo las del ciclo del estudiante
  const tareasDeCiclo = TAREAS_MOCK.filter((t) => t.ciclo === cicloFormativo);

  const registros = [];
  for (const tarea of tareasDeCiclo) {
    const moduloId = modulosPorNombre.get(tarea.modulo); // Buscar el ID por nombre
    if (!moduloId) continue; // Si no encuentra el módulo, saltar esta tarea

    registros.push({
      modulo_id:         moduloId,
      estudiante_id:     estudianteId,
      titulo:            tarea.titulo,
      descripcion:       tarea.descripcion,
      fecha_vencimiento: tarea.fecha_vencimiento,
      estado:            tarea.estado,
      nota:              tarea.nota ?? null,
    });
  }

  if (registros.length === 0) return;

  // Insertar todas las tareas de golpe (una sola petición a Supabase)
  await supabase.from('tareas').insert(registros);
}
```

### 10. Cálculo de nota media (`src/pages/ModulDetallPage.tsx`)

La nota media se calcula filtrando solo los campos que tienen valor, ignorando los que están vacíos:

```javascript
const calcularNotaMedia = (notas) => {
  // Array con todas las notas posibles, filtrando las que son undefined
  const valors = [
    notas.trimestre1,
    notas.trimestre2,
    notas.trimestre3,
    notas.ordinaria,
    notas.extraordinaria,
  ].filter((n) => n !== undefined);

  if (valors.length === 0) return null; // Sin ninguna nota, no mostrar nada

  // reduce suma todos los valores: (0 + 7.5 + 8 + 9) / 3 = 8.16...
  // toFixed(1) redondea a 1 decimal: "8.2"
  return (valors.reduce((a, b) => a + b, 0) / valors.length).toFixed(1);
};
```

---

## Estructura de archivos

```
tareas_modulos/          ← Frontend React
└── src/
    ├── App.tsx                    → Configuración de rutas con React Router
    ├── main.tsx                   → Punto de entrada
    ├── types/
    │   └── index.ts               → Interfaces: Usuario, Modulo, ModuloEstudiante, Tarea
    ├── contexts/
    │   ├── AuthContext.tsx        → Definición del contexto y hook useAuth()
    │   └── AuthProvider.tsx       → Login, logout y restauración de sesión via API
    ├── data/
    │   ├── apiClient.ts           → Cliente HTTP central con JWT automático
    │   └── repositories/
    │       ├── ApiModuloRepository.ts
    │       ├── ApiModuloEstudianteRepository.ts
    │       └── ApiTareaRepository.ts
    ├── components/
    │   ├── layout/Header.tsx
    │   ├── auth/ProtectedRoute.tsx
    │   ├── admin/
    │   │   ├── GestioModuls.tsx          → CRUD de módulos con sincronización
    │   │   ├── ModulForm.tsx             → Formulario crear/editar módulo
    │   │   ├── ModulAdminCard.tsx        → Tarjeta con botones de acción
    │   │   └── ConfirmDeleteDialog.tsx   → Diálogo de confirmación
    │   └── common/
    │       ├── modulos/
    │       │   ├── ModulsEstudiant.tsx    → Lista de módulos con filtros
    │       │   ├── ModulEstudiantCard.tsx → Tarjeta con nota media y estado
    │       │   ├── FiltreModuls.tsx       → Controles de filtro y ordenación
    │       │   ├── GestioNotesModul.tsx   → Inputs de nota + selector de estado
    │       │   └── NotaAvaluacio.tsx      → Input de nota individual
    │       └── tasca/
    │           ├── TascaList.tsx          → Lista con filtros y CRUD completo
    │           ├── TascaCard.tsx          → Tarjeta con optimistic update
    │           ├── TascaForm.tsx          → Modal de creación/edición
    │           ├── EstatSelector.tsx      → Selector de estado
    │           ├── FiltreTasques.tsx      → Filtros de estado, fechas y ordenación
    │           └── NotaTasca.tsx          → Input de nota inline
    └── pages/
        ├── HomePage.tsx
        ├── LoginPage.tsx
        ├── RegisterPage.tsx
        ├── EstudianteDashboard.tsx
        ├── ModulDetallPage.tsx
        └── AdminDashboard.tsx

api_tareas/              ← Backend Express
└── src/
    ├── index.js                   → Entrada, configuración de Express
    ├── db/supabase.js             → Cliente Supabase
    ├── middleware/
    │   ├── auth.js                → Verificación JWT + guard adminOnly
    │   └── errorHandler.js        → Manejador global de errores
    ├── services/
    │   ├── auth.service.js        → Register, login, inicialización de módulos y tareas
    │   ├── modulos.service.js
    │   ├── modulosEstudiantes.service.js
    │   └── tareas.service.js
    ├── controllers/
    ├── routes/
    └── seed/seed.js               → Poblar la BD con datos de demo
```

---

## Las 12 historias de usuario

### Historia 1 — Planificación de estructuras de datos ✅
**Prioridad:** Crítica · **Estimación:** 4-5 h

Se definieron las interfaces en `src/types/index.ts` y el schema SQL de Supabase con tipos ENUM para campos con valores fijos y `ON DELETE CASCADE` en las foreign keys para integridad referencial automática.

---

### Historia 2 — Configuración del entorno base ✅
**Prioridad:** Crítica · **Estimación:** 5-6 h

Se configuró React Router con rutas públicas y privadas usando `<ProtectedRoute role="...">`. La API Express se configuró con CORS, morgan y el middleware JWT.

---

### Historia 3 — Visualización de módulos sin cuenta ✅
**Prioridad:** Alta · **Estimación:** 3-4 h

La página de inicio muestra información de la app. La navegación usa `<Link to>` de React Router para evitar recargas completas de la SPA.

---

### Historia 4 — Registro de estudiante ✅
**Prioridad:** Alta · **Estimación:** 5-6 h

El formulario valida todos los campos y llama a `POST /api/auth/register`. La API crea el usuario con contraseña hasheada, asigna los módulos del ciclo y carga las tareas de ejemplo. El frontend recibe el token y redirige al login.

---

### Historia 5 — Autenticación ✅
**Prioridad:** Alta · **Estimación:** 4-5 h

El login llama a `POST /api/auth/login`. La API verifica la contraseña con bcrypt y devuelve un JWT. El frontend guarda el token y lo incluye en todas las peticiones siguientes. Al recargar, `AuthProvider` restaura la sesión sin necesitar login de nuevo.

---

### Historia 6 — Mis módulos ✅
**Prioridad:** Alta · **Estimación:** 4-5 h

`ModulsEstudiant` carga los módulos con `GET /api/modulos-estudiantes/estudiante/:id` y los cruza con el catálogo. Cada tarjeta muestra nombre, ciclo, estado y nota media. Los filtros usan `useMemo`.

---

### Historia 7 — Gestión de tareas ✅
**Prioridad:** Alta · **Estimación:** 7-9 h

`TascaList` carga tareas con `useCallback`, filtra con `useMemo` y gestiona el modal de crear/editar. Las tareas con fecha vencida y no completadas se marcan en rojo. Todas las operaciones CRUD llaman a la API.

---

### Historia 8 — Estados de tareas ✅
**Prioridad:** Medio-Alta · **Estimación:** 3-4 h

`EstatSelector` implementa optimistic update: actualiza la UI de inmediato y revierte si la API falla. `ESTATS_TASCA` centraliza etiquetas, iconos y colores de cada estado.

---

### Historia 9 — Notas de módulos ✅
**Prioridad:** Alta · **Estimación:** 5-6 h

`GestioNotesModul` tiene cinco inputs de nota y un selector de estado. Al guardar llama a `PUT /api/modulos-estudiantes/:id` y propaga el resultado al padre via callback `onGuardat`.

---

### Historia 10 — Notas de tareas ✅
**Prioridad:** Media · **Estimación:** 3-4 h

`NotaTasca` es un input inline en cada tarjeta. Al confirmar llama a `PUT /api/tareas/:id` y actualiza el estado local.

---

### Historia 11 — Filtrado y ordenación ✅
**Prioridad:** Media · **Estimación:** 5-6 h

`FiltreTasques` ofrece filtro por estado, rango de fechas y ordenación por cinco criterios con dirección ascendente/descendente. Todos los filtros se aplican combinados con `useMemo`.

---

### Historia 12 — Gestión de módulos (admin) ✅
**Prioridad:** Media · **Estimación:** 6-8 h

`GestioModuls` muestra módulos por ciclo y curso. Comprueba duplicados antes de crear. Al crear asigna el módulo a todos los estudiantes del ciclo. Al eliminar, Supabase borra en cascada todas las asignaciones y tareas.

---

## Flujos principales de datos

**Registro:**
`RegisterPage` → `POST /api/auth/register` → API: crea usuario + módulos + tareas → devuelve token → redirige al login

**Login:**
`AuthProvider.login()` → `POST /api/auth/login` → API verifica contraseña → devuelve JWT → frontend guarda token y sesión

**Ver módulos:**
`ModulsEstudiant` → `GET /api/modulos-estudiantes/estudiante/:id` + `GET /api/modulos` → combina y muestra tarjetas

**Detalle de módulo:**
`ModulDetallPage` → `GET /api/modulos-estudiantes/:id` + `GET /api/modulos/:id` + `GET /api/tareas/modulo/:id` → muestra notas y tareas

**Crear módulo (admin):**
`GestioModuls` → comprueba duplicados → `POST /api/modulos` → `GET /api/usuarios` → `POST /api/modulos-estudiantes` por cada estudiante del ciclo

---

## Bugs corregidos

- **Registro sin tareas**: el estudiante tenía módulos pero no tareas. Se añadió `inicializarTareasMock` en `auth.service.js`.
- **Filtro de módulos en admin mostraba todos los ciclos**: `ApiModuloRepository.getAll()` no pasaba el parámetro `ciclo` a la URL. Se corrigió para usar `/modulos?ciclo=DAW`.
- **Eliminar tarea como estudiante daba 403**: `DELETE /api/tareas/:id` tenía `adminOnly`. Se eliminó esa restricción.
- **Notas de módulos no se guardaban**: `GestioNotesModul` usaba `LocalStorageModuloEstudianteRepository`. Se cambió a `ApiModuloEstudianteRepository`.
- **Registro no creaba usuario en Supabase**: `RegisterPage` usaba `LocalStorageUsuarioRepository`. Se cambió a `POST /api/auth/register`.
- **Admin no creaba módulos en Supabase**: `GestioModuls` usaba repositorios de localStorage. Se cambió a los repositorios API.

---

## Licencia

Proyecto académico de Desarrollo de Aplicaciones Web (DAW).