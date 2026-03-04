# Tareas Módulos

Una aplicación web para que los estudiantes de ciclos formativos puedan organizar sus módulos, tareas y notas desde un solo sitio. Los administradores pueden gestionar el catálogo de módulos de cada ciclo.

---

## Tabla de contenidos

- [¿Qué hace esta app?](#qué-hace-esta-app)
- [Tecnologías usadas](#tecnologías-usadas)
- [Instalación rápida](#instalación-rápida)
- [Cómo funciona por dentro](#cómo-funciona-por-dentro)
- [Estructura de archivos](#estructura-de-archivos)
- [Las 12 historias de usuario](#las-12-historias-de-usuario)
- [Flujos principales de datos](#flujos-principales-de-datos)
- [Bugs corregidos](#bugs-corregidos)
- [Fase 2: el backend que viene](#fase-2-el-backend-que-viene)

---

## ¿Qué hace esta app?

La app tiene dos roles con experiencias completamente distintas.

**Estudiante:** Al registrarse elige su ciclo (DAW, DAM, ASIX o SMR) y automáticamente se le asignan todos los módulos de ese ciclo, cada uno con sus propias tareas de ejemplo ya cargadas. Desde su dashboard puede ver todos sus módulos, filtrarlos por curso o estado, entrar al detalle de cada módulo para ver las tareas, crear tareas nuevas, cambiar su estado (pendiente, en progreso, completada) y gestionar las notas de cada evaluación (T1, T2, T3, ordinaria, extraordinaria).

**Administrador:** Accede a un panel con sidebar de navegación donde puede crear, editar y eliminar módulos por ciclo. Lo interesante es que cualquier cambio se propaga automáticamente: si crea un módulo nuevo para DAW, ese módulo aparece en el perfil de todos los estudiantes de DAW. Si lo borra, desaparece de todos.

---

## Tecnologías usadas

- **React 19 + TypeScript** — componentes funcionales con hooks, tipado estricto sin `any`
- **Vite 7** — bundler ultrarrápido, HMR instantáneo
- **React Router DOM v7** — enrutamiento del lado del cliente
- **Tailwind CSS v4** — utilidades CSS, diseño responsive
- **shadcn/ui + Radix UI** — componentes accesibles como diálogos, selects y tooltips
- **lucide-react** — iconos SVG en React
- **LocalStorage** — persistencia en el navegador (Fase 1, sin servidor)

---

## Instalación rápida

```bash
git clone <url-del-repositorio>
cd tareas_modulos
npm install
npm run dev
# Abrir http://localhost:5173
```

Comandos disponibles:

```bash
npm run dev      # Servidor de desarrollo con HMR
npm run build    # Build de producción
npm run preview  # Previsualizar el build
npm run lint     # Linter ESLint
```

Credenciales de demo:

| Rol            | Email              | Contraseña |
|----------------|--------------------|------------|
| Administrador  | admin@admin.com    | admin123   |
| Estudiante     | Regístrate en /register | La que quieras |

Para borrar todos los datos y empezar desde cero, abre la consola del navegador y escribe:

```javascript
localStorage.clear(); location.reload();
```

---

## Cómo funciona por dentro

### El patrón repositorio

Toda la lógica de acceso a datos pasa por repositorios. En lugar de que los componentes lean y escriban en localStorage directamente, lo hacen a través de clases que implementan una interfaz común:

```typescript
interface DataRepository<T> {
  getAll(): Promise<T[]>
  getById(id: string): Promise<T | undefined>
  create(item: Omit<T, 'id'>): Promise<T>
  update(id: string, item: Partial<T>): Promise<T | undefined>
  delete(id: string): Promise<boolean>
}
```

Actualmente existen cuatro implementaciones: `LocalStorageUsuarioRepository`, `LocalStorageModuloRepository`, `LocalStorageModuloEstudianteRepository` y `LocalStorageTareaRepository`. Todas ellas están instanciadas **fuera del cuerpo del componente**, como singletons a nivel de módulo. Esto evita que React las recree en cada render, lo que podría causar bugs sutiles con `useCallback` y `useMemo`.

```typescript
// ✅ Correcto: singleton a nivel de módulo
const tareaRepo = new LocalStorageTareaRepository();

export default function TascaList() {
  // tareaRepo siempre es el mismo objeto
}
```

La ventaja de este patrón es la **migración a backend**. En la Fase 2, bastará con crear `ApiUsuarioRepository`, `ApiModuloRepository`, etc., y sustituir las instancias. Ningún componente tendrá que cambiar.

### El contexto de autenticación

`AuthProvider` envuelve toda la app y hace cuatro cosas al arrancar (`useEffect` en el mount):

1. Recupera la sesión guardada en `sessionUser` del localStorage.
2. Si hay sesión de estudiante, llama a `inicializarModulosEstudiante` para asegurarse de que tiene todos los módulos de su ciclo (por si se añadieron módulos nuevos mientras no estaba conectado).
3. Llama a `inicializarTareasMock` para inyectar las tareas de ejemplo que falten.
4. Crea el admin por defecto (`admin@admin.com`) si no existe todavía.
5. Inicializa los 18 módulos del catálogo si localStorage está vacío.

El hook `useAuth()` expone `user`, `login`, `logout`, `isAuthenticated`, `isLoading` y `error`. Cualquier componente que lo use fuera de `<AuthProvider>` recibe un error claro en lugar de un fallo silencioso.

### Cómo se inyectan las tareas de ejemplo

`inicializarTareasMock` en `mockData.ts` contiene ~126 tareas predefinidas para los 18 módulos (7 por módulo de DAW, 5 por módulo de DAM, 5 de ASIX, 6 de SMR). Cada tarea tiene `moduloId: 'mod-1'`, `'mod-2'`, etc., que coinciden exactamente con los IDs de los módulos creados en `AuthProvider`.

Al inyectar, la función reemplaza el `estudianteId` y genera un ID único por tarea combinando el ID de la tarea con el ID del estudiante:

```typescript
const nuevasTareas = mockTareas
  .map(t => ({ ...t, id: `${t.id}-${estudianteId}`, estudianteId }))
  .filter(t => !idsExistentes.has(t.id)); // evita duplicados tarea a tarea
```

Antes la función usaba una comprobación global ("si ya tiene alguna tarea, no añadas más"), lo que impedía que usuarios antiguos recibieran nuevas tareas de ejemplo. El fix actual comprueba tarea a tarea por ID único, así que si en el futuro se añaden más tareas al mock, los usuarios existentes las recibirán automáticamente al siguiente login.

### Filtrado y ordenación con useMemo

`TascaList` y `ModulsEstudiant` usan `useMemo` para recalcular la lista filtrada y ordenada solo cuando cambian los datos o los filtros, evitando trabajo innecesario en cada render:

```typescript
const tareasFiltradas = useMemo(() => {
  let result = [...tareas];
  if (filtroEstado !== 'todos') result = result.filter(t => t.estado === filtroEstado);
  if (fechaInicio) result = result.filter(t => new Date(t.fechaCreacion) >= new Date(fechaInicio));
  result.sort((a, b) => { /* ... */ });
  return result;
}, [tareas, filtroEstado, fechaInicio, ordenacion, direccion]);
```

### Sincronización admin → estudiantes

Cuando el admin crea un módulo nuevo, `GestioModuls` ejecuta este flujo:

1. Comprueba que no existe un módulo con el mismo nombre + ciclo + curso (previene duplicados).
2. Crea el `Modulo` en el repositorio.
3. Obtiene todos los usuarios, filtra los que son estudiantes del ciclo afectado.
4. Para cada uno crea un `ModuloEstudiante` con estado `cursando` y notas vacías.

Al eliminar, el flujo es el inverso: primero borra todos los `ModuloEstudiante` asociados al módulo (usando `getByModuloId`), luego borra el `Modulo` del catálogo.

### Estructura del localStorage

Los datos se guardan en cuatro claves:

- `usuarios` — array de todos los usuarios (estudiantes y admin)
- `modulos` — catálogo global de módulos, gestionado por el admin
- `modulosEstudiantes` — la relación entre un estudiante y un módulo concreto, con sus notas y estado
- `tareas` — todas las tareas de todos los estudiantes, filtradas por `moduloId` y `estudianteId`
- `sessionUser` — el usuario con sesión activa, se borra al hacer logout

---

## Estructura de archivos

```
src/
├── App.tsx                    → Configuración de rutas con React Router
├── main.tsx                   → Punto de entrada
│
├── types/
│   ├── index.ts               → Interfaces: Usuario, Modulo, ModuloEstudiante, Tarea, CicloFormativo
│   ├── repositories.ts        → Interfaces del patrón repositorio
│   └── orm.ts                 → Clase ModulsORM con el currículo oficial de cada ciclo
│
├── contexts/
│   ├── AuthContext.tsx        → Definición del contexto y hook useAuth()
│   └── AuthProvider.tsx       → Lógica de login, logout, sesión e inicialización de datos
│
├── data/
│   ├── mockData.ts            → ~126 tareas de ejemplo + funciones inicializarModulosEstudiante e inicializarTareasMock
│   └── repositories/
│       ├── LocalStorageHelper.ts              → getFromLocalStorage, setToLocalStorage, generateId
│       ├── LocalStorageUsuarioRepository.ts   → CRUD de usuarios + getByEmail
│       ├── LocalStorageModuloRepository.ts    → CRUD del catálogo de módulos
│       ├── LocalStorageModuloEstudianteRepository.ts → CRUD + getByEstudianteId + getByModuloId
│       └── LocalStorageTareaRepository.ts     → CRUD + getByModuloId + getByEstudianteId
│
├── components/
│   ├── layout/
│   │   └── Header.tsx         → Cabecera sticky con menú desplegable de usuario
│   ├── auth/
│   │   └── ProtectedRoute.tsx → Guard de rutas por rol (redirige si no autenticado o rol incorrecto)
│   ├── admin/
│   │   ├── GestioModuls.tsx   → CRUD de módulos con sincronización a estudiantes
│   │   ├── ModulForm.tsx      → Formulario crear/editar módulo (reutilizable)
│   │   ├── ModulAdminCard.tsx → Tarjeta de módulo con botones de acción
│   │   └── ConfirmDeleteDialog.tsx → Diálogo de confirmación de borrado
│   └── common/
│       ├── modulos/
│       │   ├── ModulsEstudiant.tsx    → Lista de módulos del estudiante con filtros
│       │   ├── ModulEstudiantCard.tsx → Tarjeta clicable con nota media y estado
│       │   ├── FiltreModuls.tsx       → Controles de filtro y ordenación de módulos
│       │   ├── GestioNotesModul.tsx   → Inputs de nota por evaluación + estado
│       │   └── ModulList.tsx          → Lista pública de módulos (sin login)
│       └── tasca/
│           ├── TascaList.tsx          → Lista de tareas con filtros, CRUD completo
│           ├── TascaCard.tsx          → Tarjeta de tarea con estado, nota y acciones
│           ├── TascaForm.tsx          → Modal de creación/edición de tarea
│           ├── EstatSelector.tsx      → Selector de estado con optimistic update
│           ├── FiltreTasques.tsx      → Filtros de estado, fechas y ordenación
│           └── NotaTasca.tsx          → Input de nota inline en la tarjeta
│
└── pages/
    ├── HomePage.tsx           → Página pública con selector de ciclos
    ├── LoginPage.tsx          → Login con diseño split-screen
    ├── RegisterPage.tsx       → Registro con selector visual de ciclo
    ├── EstudianteDashboard.tsx → Dashboard del estudiante
    ├── ModulDetallPage.tsx    → Detalle de un módulo: notas + lista de tareas
    └── AdminDashboard.tsx     → Panel de admin con sidebar
```

---

## Las 12 historias de usuario

### Historia 1 — Planificación de estructuras de datos ✅
**Prioridad:** Crítica · **Estimación:** 4-5 h

Antes de escribir ninguna funcionalidad, se definieron todas las interfaces TypeScript en `src/types/index.ts`. Nada usa `any`; cada campo tiene su tipo exacto. Las interfaces principales son:

- `Usuario` con campos `id`, `nombre`, `email`, `password`, `cicloFormativo` y `rol` (`'estudiante' | 'administrador'`)
- `Modulo` con `id`, `nombre`, `curso` (literal `1 | 2`) y `cicloFormativo`
- `ModuloEstudiante` que une al estudiante con un módulo y lleva sus notas y estado
- `Tarea` con título, descripción, fechas, estado (`'pendiente' | 'en-progreso' | 'completada'`) y nota opcional

Las interfaces de repositorios en `repositories.ts` definen el contrato que deben cumplir todas las implementaciones. `LocalStorageHelper.ts` centraliza las tres operaciones básicas sobre localStorage: leer, escribir y generar IDs.

Las ~126 tareas de ejemplo en `mockData.ts` cubren los 18 módulos con títulos y descripciones realistas de cada ciclo (ejercicios de Java para DAW/DAM, configuración de servidores para ASIX/SMR...).

---

### Historia 2 — Configuración del entorno base ✅
**Prioridad:** Crítica · **Estimación:** 5-6 h

Se configuró React Router con todas las rutas de la aplicación. Las rutas públicas (`/`, `/login`, `/register`) están abiertas a cualquiera. Las rutas privadas están envueltas en `<ProtectedRoute role="...">`, que redirige a `/login` si no hay sesión o al inicio si el rol no coincide.

El contexto de autenticación usa React Context + hooks. `useAuth()` lanza un error descriptivo si se usa fuera del provider, lo que facilita detectar errores durante el desarrollo. La sesión se persiste en `sessionUser` del localStorage para que sobreviva a los recargas de página.

Las rutas configuradas son:
- `/` → página pública con selector de ciclos
- `/login` y `/register` → páginas de autenticación
- `/estudiante/modulos` → lista de módulos del estudiante
- `/estudiante/modulos/:id` → detalle de un módulo con tareas
- `/admin` y `/admin/modulos` → panel de administrador

---

### Historia 3 — Visualización de módulos sin cuenta ✅
**Prioridad:** Alta · **Estimación:** 3-4 h

Cualquier visitante puede entrar a la página principal, seleccionar un ciclo formativo de los cuatro disponibles y ver los módulos que incluye. Esto usa la clase `ModulsORM` de `src/types/orm.ts`, que contiene el currículo oficial con los nombres completos en español, el grado (Superior/Medio) y otros metadatos, sin necesidad de tocar localStorage.

La navegación usa `<Link to>` de React Router en lugar de `<a href>`, evitando así recargas completas de la página SPA.

---

### Historia 4 — Registro de estudiante ✅
**Prioridad:** Alta · **Estimación:** 5-6 h

El formulario de registro tiene cinco campos: nombre, email, contraseña, confirmar contraseña y ciclo formativo (selección visual con botones). Las validaciones comprueban que todos los campos estén rellenos, que el email tenga formato válido, que la contraseña tenga al menos 6 caracteres, que las dos contraseñas coincidan y que el email no esté ya registrado.

Al registrarse con éxito ocurren tres cosas en orden:
1. Se crea el usuario en `localStorage['usuarios']`
2. Se obtienen los módulos del ciclo elegido y se crea un `ModuloEstudiante` para cada uno (estado: `cursando`, notas vacías)
3. Se llama a `inicializarTareasMock(nuevoUsuario.id)` que inyecta las tareas de ejemplo del ciclo

---

### Historia 5 — Autenticación ✅
**Prioridad:** Alta · **Estimación:** 4-5 h

El login busca al usuario por email, compara la contraseña y crea la sesión. Al hacer login como estudiante también se ejecutan `inicializarModulosEstudiante` e `inicializarTareasMock` por si el usuario existía antes de que se añadieran los módulos mock o tiene módulos del ciclo que le faltan. El logout simplemente borra `sessionUser` y pone `user` a `null`, lo que React detecta y actualiza la UI automáticamente.

Si el usuario ya tiene sesión activa al entrar a `/login`, un `useEffect` lo redirige directamente a su dashboard sin que vea el formulario.

---

### Historia 6 — Mis módulos ✅
**Prioridad:** Alta · **Estimación:** 4-5 h

`ModulsEstudiant` carga los `ModuloEstudiante` del estudiante, los cruza con el catálogo de `Modulo` y renderiza una grid de tarjetas. Cada tarjeta muestra el curso, el nombre, el ciclo, el estado en un badge con color y la nota media calculada en tiempo real.

Los filtros disponibles son: curso (todos/1º/2º), estado (todos/cursando/aprobado/pendiente/no cursa) y ordenación por nombre, curso, estado o nota media. Los filtros se combinan en tiempo real sin afectar los datos originales.

---

### Historia 7 — Gestión de tareas ✅
**Prioridad:** Alta · **Estimación:** 7-9 h

`TascaList` es el componente más complejo. Gestiona la carga de tareas con `useCallback` para evitar re-suscripciones al efecto, el filtrado con `useMemo` para no recalcular en cada render, y el modal de crear/editar tarea. Cada tarjeta muestra un borde de color según el estado, y si la tarea tiene fecha de vencimiento pasada y no está completada, aparece en rojo.

El formulario `TascaForm` detecta si está en modo creación o edición según si recibe `tareaInicial`. Los campos opcionales (descripción, fecha de vencimiento, nota) se pueden dejar vacíos sin problema.

---

### Historia 8 — Estados de tareas ✅
**Prioridad:** Medio-Alta · **Estimación:** 3-4 h

`EstatSelector` implementa optimistic update: actualiza el estado visualmente de inmediato (sin esperar a que el repositorio confirme) y solo revierte si hay un error. Esto hace la interacción instantánea. La configuración de cada estado (`ESTATS_TASCA`) centraliza la etiqueta, el icono, los colores del badge y el color del borde de la tarjeta.

---

### Historia 9 — Notas de módulos ✅
**Prioridad:** Alta · **Estimación:** 5-6 h

`GestioNotesModul` muestra cinco inputs numéricos (T1, T2, T3, Ordinaria, Extraordinaria) y un selector de estado del módulo. Las notas son opcionales (se pueden dejar vacías). Al guardar, actualiza el `ModuloEstudiante` en el repositorio y propaga el objeto actualizado al componente padre mediante el callback `onGuardat`, de forma que la cabecera de la página refleja los cambios sin necesidad de recargar.

---

### Historia 10 — Notas de tareas ✅
**Prioridad:** Media · **Estimación:** 3-4 h

`NotaTasca` es un componente inline en cada tarjeta. Muestra la nota actual o un guión si no hay nota. Al clicar, aparece un input numérico de 0 a 10. Al confirmar, llama al handler del padre que actualiza el estado local (optimistic) y el repositorio. La nota también se puede establecer desde el formulario de creación/edición de la tarea.

---

### Historia 11 — Filtrado y ordenación ✅
**Prioridad:** Media · **Estimación:** 5-6 h

`FiltreTasques` ofrece filtro por estado, filtro por rango de fechas (fecha de creación entre inicio y fin) y ordenación por cinco criterios con dirección ascendente/descendente. Todos los filtros se aplican combinados (AND lógico) mediante `useMemo` en `TascaList`. `FiltreModuls` hace lo mismo para los módulos con filtros de curso, estado y ordenación.

---

### Historia 12 — Gestión de módulos (admin) ✅
**Prioridad:** Media · **Estimación:** 6-8 h

`AdminDashboard` tiene un sidebar fijo en desktop y tabs en móvil. `GestioModuls` muestra los módulos agrupados por ciclo (tabs) y por curso (secciones). Antes de crear o editar un módulo comprueba que no exista ya uno con el mismo nombre, ciclo y curso para evitar duplicados.

La parte más interesante es la sincronización. Al crear un módulo, el código obtiene todos los usuarios del ciclo (`usuarioRepo.getAll()` + filtro por `cicloFormativo` y `rol`), y para cada uno crea un `ModuloEstudiante`. Al eliminar, primero hace `moduloEstudianteRepo.getByModuloId(id)` para obtener todos los registros relacionados, los borra uno a uno, y entonces borra el módulo. Si el admin edita un módulo cambiando su ciclo, el código borra los `ModuloEstudiante` del ciclo antiguo y crea nuevos en el ciclo nuevo.

---

## Flujos principales de datos

**Registro de un estudiante:**
- `RegisterPage` → crea usuario → obtiene módulos del ciclo → crea un `ModuloEstudiante` por módulo → inyecta tareas mock → redirige a login

**Login:**
- `AuthProvider.login()` → busca usuario por email → compara contraseña → guarda sesión → inicializa módulos que falten → inicializa tareas que falten

**Entrar al detalle de un módulo:**
- `ModulEstudiantCard` navega a `/estudiante/modulos/:moduloEstudianteId`
- `ModulDetallPage` carga el `ModuloEstudiante` por ese ID, luego carga el `Modulo` por `moduloEstudiante.moduloId`
- `TascaList` recibe `moduloId` (ej. `'mod-1'`) y `estudianteId`, y filtra las tareas de localStorage por ambos campos

**Crear un módulo (admin):**
- `GestioModuls` → comprueba duplicados → `moduloRepo.create()` → obtiene usuarios del ciclo → crea `ModuloEstudiante` para cada uno

---

## Bugs corregidos

Durante el desarrollo se detectaron y corrigieron estos problemas:

- **Comentario JSX mal cerrado** en `App.tsx` (`{/* ... *}` en lugar de `{/* ... */}`) que hacía que la app no compilara.
- **Imports sin usar** en `Header.tsx` que causaban warnings del linter.
- **`<a href>` en `HomePage.tsx`** en lugar de `<Link to>` de React Router, lo que provocaba recargas completas de la SPA y perdía el estado.
- **Tipo incorrecto en `mockData.ts`**: `curso` estaba definido como string (`'1'`, `'2'`) en lugar de number (`1`, `2`), lo que rompía las comparaciones con la interfaz `Modulo`.
- **Estudiantes de DAM/ASIX/SMR sin módulos**: `inicializarModulosEstudiante` no existía, así que los estudiantes de esos ciclos veían la lista de módulos vacía. Se creó la función y se integró en el login y en la recuperación de sesión.
- **Repositorios instanciados dentro de componentes**: en seis archivos distintos, las instancias de repositorios se creaban dentro del cuerpo del componente, lo que significa que se recreaban en cada render. Se movieron fuera como singletons a nivel de módulo en todos los casos.
- **`inicializarTareasMock` con comprobación global**: la función no añadía tareas si el estudiante ya tenía alguna, lo que impedía que usuarios existentes recibieran nuevas tareas de ejemplo. Se cambió a una comprobación tarea a tarea por ID único.

---

## Fase 2: el backend que viene

En la Fase 2 se prevé migrar la persistencia a una API REST con Express y MongoDB. El patrón repositorio hace que esto sea mecánico: solo hay que crear nuevas clases `ApiUsuarioRepository`, `ApiModuloRepository`, etc., y sustituir las instancias. Ningún componente de la UI tendrá que cambiar.

```typescript
// Fase 1 (ahora)
const usuarioRepo = new LocalStorageUsuarioRepository();

// Fase 2 (futuro) — solo cambia esta línea
const usuarioRepo = new ApiUsuarioRepository('https://api.tareas-modulos.com');
```

---

## Licencia

Proyecto académico de Desarrollo de Aplicaciones Web (DAW).
