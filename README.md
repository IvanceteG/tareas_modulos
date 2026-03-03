# Gestió de Mòduls i Tasques — Cicles Formatius

Aplicació web desenvolupada amb **React 19 + TypeScript** per a que els estudiants de cicles formatius de Catalunya puguin visualitzar els seus mòduls, gestionar tasques i fer seguiment de notes i estats. Els administradors poden gestionar el catàleg de mòduls de cada cicle.

---

## 📋 Taula de continguts

1. [Descripció del projecte](#-descripció-del-projecte)
2. [Stack tecnològic](#-stack-tecnològic)
3. [Requisits previs](#-requisits-previs)
4. [Instal·lació i posada en marxa](#-installació-i-posada-en-marxa)
5. [Credencials de prova](#-credencials-de-prova)
6. [Estructura del projecte](#-estructura-del-projecte)
7. [Arquitectura de dades](#-arquitectura-de-dades)
8. [Històries d'usuari implementades](#-històries-dusuari-implementades)
9. [Flux de dades i LocalStorage](#-flux-de-dades-i-localstorage)
10. [Errors corregits](#-errors-corregits)
11. [Fase 2 — Backend](#-fase-2--backend)

---

## 📖 Descripció del projecte

L'aplicació cobreix dos rols diferenciats:

**Estudiant**
- Registre seleccionant el cicle formatiu (DAW, DAM, ASIX, SMR)
- Visualització pública dels mòduls de cada cicle sense necessitat de registre
- Visualització dels mòduls propis amb filtres i ordenació
- Accés al detall de cada mòdul: tasques, notes i estat
- Creació, edició i eliminació de tasques pròpies
- Canvi d'estat de cada tasca (pendent → en progrés → completada)
- Gestió de notes per avaluació (T1, T2, T3, ordinària, extraordinària)
- Gestió de nota de cada tasca individual
- Filtrat i ordenació de mòduls i tasques per múltiples criteris

**Administrador**
- Panell d'administració amb sidebar de navegació
- Gestió completa de mòduls (crear, editar, eliminar) per cicle formatiu
- Sincronització automàtica: en crear un mòdul s'assigna a tots els estudiants del cicle; en eliminar-lo s'esborra de tots
- Protecció de rutes per rol

---

## 🎯 Stack tecnològic

| Capa | Tecnologia |
|---|---|
| Framework | React 19 |
| Llenguatge | TypeScript 5.9 |
| Build tool | Vite 7 |
| Enrutament | React Router DOM v7 |
| Estils | Tailwind CSS v4 |
| Components UI | Radix UI / shadcn/ui |
| Icones | lucide-react |
| Persistència | LocalStorage (Fase 1) |
| Backend (Fase 2) | Express + MongoDB *(pendent)* |

---

## 🚀 Requisits previs

- **Node.js** v18 o superior
- **npm** v9 o superior
- **Git**

---

## 📦 Instal·lació i posada en marxa

```bash
# 1. Clona el repositori
git clone <url-del-repositori>
cd tareas_modulos

# 2. Instal·la les dependències
npm install

# 3. Inicia el servidor de desenvolupament
npm run dev

# 4. Obre el navegador a
# http://localhost:5173
```

### Comandos disponibles

```bash
npm run dev       # Servidor de desenvolupament amb HMR
npm run build     # Build de producció (TypeScript + Vite)
npm run preview   # Previsualitzar el build de producció
npm run lint      # Linter ESLint
```

### Reset de dades de prova

Si necessites esborrar totes les dades del LocalStorage i tornar a l'estat inicial, obre la consola del navegador i executa:

```javascript
localStorage.clear(); location.reload();
```

---

## 🔑 Credencials de prova

| Rol | Email | Contrasenya |
|---|---|---|
| Administrador | `admin@admin.com` | `admin123` |
| Estudiant | Registra't a `/register` | La que triïs |

> L'administrador es crea automàticament en el primer arrencada. Els estudiants es registren ells mateixos seleccionant el cicle formatiu (DAW, DAM, ASIX o SMR).

---

## 📁 Estructura del projecte

```
src/
├── App.tsx                          # Configuració de rutes principals
├── main.tsx                         # Punt d'entrada de l'aplicació
│
├── types/
│   ├── index.ts                     # Interfícies principals (Usuario, Modulo, Tarea…)
│   ├── repositories.ts              # Interfícies dels repositoris (patró ORM)
│   └── orm.ts                       # Classe ModulsORM amb dades del currículum oficial
│
├── contexts/
│   ├── AuthContext.tsx              # Definició del context + hook useAuth
│   └── AuthProvider.tsx            # Proveïdor d'autenticació + inicialització de dades
│
├── data/
│   ├── mockData.ts                  # ~130 tasques d'exemple + funcions d'inicialització
│   ├── utils.ts                     # Utilitats generals
│   └── repositories/
│       ├── DataRepository.ts        # Interfície base del patró repositori
│       ├── LocalStorageHelper.ts    # Helpers: get/set/generateId
│       ├── LocalStorageUsuarioRepository.ts
│       ├── LocalStorageModuloRepository.ts
│       ├── LocalStorageModuloEstudianteRepository.ts
│       └── LocalStorageTareaRepository.ts
│
├── components/
│   ├── layout/
│   │   └── Header.tsx               # Capçalera amb navegació i logout
│   ├── auth/
│   │   ├── ProtectedRoute.tsx       # Guard de rutes per rol
│   │   └── LogoutButton.tsx
│   ├── admin/                       # Components exclusius d'administrador
│   │   ├── GestioModuls.tsx         # Component principal CRUD de mòduls
│   │   ├── ModulForm.tsx            # Formulari crear/editar mòdul
│   │   ├── ModulAdminCard.tsx       # Targeta de mòdul amb botons d'acció
│   │   └── ConfirmDeleteDialog.tsx  # Diàleg de confirmació d'eliminació
│   ├── common/
│   │   ├── modulos/
│   │   │   ├── ModulsEstudiant.tsx   # Vista de mòduls de l'estudiant (filtres + llista)
│   │   │   ├── ModulEstudiantCard.tsx# Targeta clicable de mòdul
│   │   │   ├── FiltreModuls.tsx      # Filtres i ordenació de mòduls
│   │   │   ├── GestioNotesModul.tsx  # Gestió de notes per avaluació
│   │   │   ├── EstatModulSelector.tsx# Selector d'estat del mòdul
│   │   │   ├── NotaAvaluacio.tsx     # Input de nota per avaluació
│   │   │   └── ModulList.tsx         # Llista pública de mòduls (usuari no registrat)
│   │   └── tasca/
│   │       ├── TascaList.tsx         # Llista de tasques amb filtres integrats
│   │       ├── TascaCard.tsx         # Targeta individual de tasca
│   │       ├── TascaForm.tsx         # Modal crear/editar tasca
│   │       ├── EstatSelector.tsx     # Selector d'estat amb optimistic update
│   │       ├── FiltreTasques.tsx     # Filtres i ordenació de tasques
│   │       └── NotaTasca.tsx         # Input de nota inline a la targeta
│   ├── CicleSelector.tsx            # Selector de cicle per a usuaris no registrats
│   └── RegisterForm.tsx             # Formulari de registre complet
│
└── pages/
    ├── HomePage.tsx                 # Pàgina principal pública amb selector de cicles
    ├── LoginPage.tsx                # Login
    ├── RegisterPage.tsx             # Registre
    ├── EstudianteDashboard.tsx      # Dashboard de l'estudiant
    ├── ModulDetallPage.tsx          # Detall de mòdul: notes + tasques
    └── AdminDashboard.tsx           # Panell d'administrador amb sidebar
```

---

## 🗄️ Arquitectura de dades

### Interfícies TypeScript (`src/types/index.ts`)

```typescript
// Usuari del sistema (estudiant o administrador)
interface Usuario {
  id: string;
  nombre: string;
  email: string;
  password: string;           // Fase 1: text pla. Fase 2: hash bcrypt
  cicloFormativo: string;     // 'DAW' | 'DAM' | 'ASIX' | 'SMR'
  rol: 'estudiante' | 'administrador';
}

// Definició general d'un mòdul (catàleg global, gestionat per l'admin)
interface Modulo {
  id: string;
  nombre: string;
  curso: 1 | 2;
  cicloFormativo: CicloFormativo;
}

// Mòdul assignat a un estudiant concret, amb les seves notes i estat
interface ModuloEstudiante {
  id: string;
  moduloId: string;           // FK → Modulo.id
  estudianteId: string;       // FK → Usuario.id
  estado: 'aprobado' | 'cursando' | 'no-cursa' | 'pendiente';
  notas: {
    trimestre1?: number;      // Tots opcionals (0–10)
    trimestre2?: number;
    trimestre3?: number;
    ordinaria?: number;
    extraordinaria?: number;
  };
}

// Tasca d'un mòdul per a un estudiant concret
interface Tarea {
  id: string;
  moduloId: string;           // FK → Modulo.id
  estudianteId: string;       // FK → Usuario.id
  titulo: string;
  descripcion: string;
  fechaCreacion: string;      // ISO 8601
  fechaVencimiento?: string;  // ISO 8601, opcional
  estado: 'pendiente' | 'en-progreso' | 'completada';
  nota?: number;              // 0–10, opcional
}

type CicloFormativo = 'DAW' | 'DAM' | 'ASIX' | 'SMR';
```

### Patró Repositori (`src/data/repositories/`)

Tots els repositoris implementen la interfície base `DataRepository<T>`:

```typescript
interface DataRepository<T> {
  getAll(): Promise<T[]>
  getById(id: string): Promise<T | undefined>
  create(item: Omit<T, 'id'>): Promise<T>
  update(id: string, item: Partial<T>): Promise<T | undefined>
  delete(id: string): Promise<boolean>
}
```

Repositoris amb mètodes addicionals:

| Repositori | Mètodes extra |
|---|---|
| `LocalStorageUsuarioRepository` | `getByEmail(email)` |
| `LocalStorageModuloEstudianteRepository` | `getByEstudianteId(id)`, `getByModuloId(id)` |
| `LocalStorageTareaRepository` | `getByModuloId(id)`, `getByEstudianteId(id)` |

Gràcies a aquest patró, la **migració a una API REST** (Fase 2) requerirà únicament crear noves classes `ApiUsuarioRepository`, etc., sense tocar cap component de la UI.

### Claus de LocalStorage

| Clau | Contingut |
|---|---|
| `usuarios` | `Usuario[]` — tots els usuaris registrats |
| `modulos` | `Modulo[]` — catàleg global de mòduls (gestionat per admin) |
| `modulosEstudiantes` | `ModuloEstudiante[]` — relació estudiant ↔ mòdul amb notes i estat |
| `tareas` | `Tarea[]` — totes les tasques de tots els estudiants |
| `sessionUser` | `User` — objecte de la sessió activa (s'esborra en logout) |

### Mòduls inicials per cicle

En el primer arrencada, `AuthProvider` inicialitza els 18 mòduls predefinits del catàleg:

| Cicle | IDs | Mòduls |
|---|---|---|
| DAW | mod-1 → mod-7 | Entorn Client, Entorn Servidor, Desplegament, Disseny Interfícies, Programació, BBDD, Llenguatges Marques |
| DAM | mod-8 → mod-12 | Multimèdia/Mòbils, Serveis i Processos, SGE, Programació, BBDD |
| ASIX | mod-13 → mod-15 | Adm. Sistemes Operatius, Seguretat/Alta Disponibilitat, Implantació SO |
| SMR | mod-16 → mod-18 | Xarxes Locals, SO en Xarxa, Seguretat Informàtica |

---

## 📚 Històries d'usuari implementades

### Història 1 — Planificació d'Estructures de Dades ✅
**Prioritat:** CRÍTICA · **Estimació:** 4-5 h

**Objectiu:** Definir totes les interfícies TypeScript i l'arquitectura de dades abans de programar cap funcionalitat.

**Criteris d'acceptació coberts:**
- ✅ Totes les interfícies TypeScript necessàries definides
- ✅ Estructura de dades a LocalStorage documentada
- ✅ Estructura de l'ORM definida
- ✅ Dades d'exemple/mock per a desenvolupament

**Què s'ha implementat:**

`src/types/index.ts` — Totes les interfícies del domini: `Usuario`, `Modulo`, `ModuloEstudiante`, `Tarea`, `CicloFormativo`, `Cicle`, `ModulPublic`. Cada interfície està tipada estrictament amb TypeScript (sense `any`).

`src/types/repositories.ts` — Interfícies del patró repositori: `DataRepository<T>` (base), `UsuarioRepository` (afegeix `getByEmail`), `ModuloRepository`, `ModuloEstudianteRepository` (afegeix `getByEstudianteId` i `getByModuloId`), `TareaRepository` (afegeix `getByModuloId` i `getByEstudianteId`).

`src/data/repositories/LocalStorageHelper.ts` — Tres funcions helpers:
```typescript
getFromLocalStorage<T>(key: string): T[]       // Llegeix i parseja JSON
setToLocalStorage<T>(key: string, data: T[]): void  // Serialitza i guarda
generateId(): string                            // ID aleatori base-36
```

`src/data/mockData.ts` — Aproximadament 130 tasques de mostra distribuïdes entre els 18 mòduls dels 4 cicles. Les tasques inclouen títols, descripcions, dates, estats i notes realistes per facilitar el desenvolupament i les proves.

`src/types/orm.ts` — Classe estàtica `ModulsORM` amb el currículum oficial complet: noms en català, grau (Superior/Mitjà), família professional, hores. Usada per a la vista pública de mòduls.

`src/data/repositories/` — Quatre repositoris implementats:
- `LocalStorageUsuarioRepository`
- `LocalStorageModuloRepository`
- `LocalStorageModuloEstudianteRepository`
- `LocalStorageTareaRepository`

**Funcions d'inicialització exportades des de `mockData.ts`:**
```typescript
inicializarModulosEstudiante(estudianteId, cicloFormativo)
// Crea els ModuloEstudiante que falten per al cicle de l'estudiant (idempotent)

inicializarTareasMock(estudianteId)
// Injecta les ~130 tasques de mostra per a l'estudiant (evita duplicats per id)

resetLocalStorage()
// Esborra tot el LocalStorage i recarrega la pàgina (només per a desenvolupament)
```

---

### Història 2 — Configuració de l'Entorn Bàsic ✅
**Prioritat:** CRÍTICA · **Estimació:** 5-6 h · **Dependència:** Història 1

**Objectiu:** Configurar el router, el layout, el context d'autenticació i els components base.

**Criteris d'acceptació coberts:**
- ✅ Router (React Router DOM v7) configurat
- ✅ Layout bàsic amb header i navegació
- ✅ Components base reutilitzables
- ✅ Context d'autenticació configurat

**Què s'ha implementat:**

`src/App.tsx` — Router principal amb totes les rutes de l'aplicació:

```
/                           → HomePage (pública)
/login                      → LoginPage (pública)
/register                   → RegisterPage (pública)
/estudiante                 → EstudianteDashboard (protegida, rol: estudiant)
/estudiante/modulos         → ModulsEstudiant (protegida, rol: estudiant)
/estudiante/modulos/:id     → ModulDetallPage (protegida, rol: estudiant)
/admin                      → AdminDashboard (protegida, rol: admin)
/admin/modulos              → AdminDashboard (protegida, rol: admin)
*                           → Redirecció a /
```

`src/contexts/AuthContext.tsx` — Defineix la interfície `AuthContextType`:
```typescript
interface AuthContextType {
  user: User | null
  login(email, password): Promise<void>
  logout(): void
  isAuthenticated: boolean
  isLoading: boolean
  error: string | null
}
```
Exporta el hook `useAuth()` que llença un error descriptiu si s'usa fora de `<AuthProvider>`.

`src/contexts/AuthProvider.tsx` — Proveïdor d'autenticació. En muntar-se (`useEffect`) executa:
1. Recupera la sessió de `sessionUser` del LocalStorage.
2. Si hi ha sessió d'estudiant, crida `inicializarModulosEstudiante` i `inicializarTareasMock`.
3. Crea l'administrador per defecte (`admin@admin.com` / `admin123`) si no existeix.
4. Inicialitza els 18 mòduls del catàleg si `modulos` és buit.

`src/components/auth/ProtectedRoute.tsx` — Guard de rutes per rol:
```typescript
// Redirigeix a /login si no hi ha sessió activa
// Redirigeix a / si el rol de l'usuari no coincideix amb el requerit
<ProtectedRoute role="estudiante">
  <PaginaProtegida />
</ProtectedRoute>
```

`src/components/layout/Header.tsx` — Capçalera persistent a totes les pàgines. Mostra:
- Logo amb `<Link to="/">` per navegar sense recàrrega.
- Accés a "Mi Dashboard" si l'usuari és estudiant.
- Accés a "Panel Admin" si l'usuari és administrador.
- Nom de l'usuari autenticat.
- Botó "Salir" que crida `logout()`.

**Pàgines base creades:** `HomePage`, `LoginPage`, `RegisterPage`, `EstudianteDashboard`, `AdminDashboard`.

---

### Història 3 — Visualització de Mòduls (Usuari No Registrat) ✅
**Prioritat:** Alta · **Estimació:** 3-4 h

**Objectiu:** Permetre que qualsevol visitant seleccioni un cicle formatiu i vegi els seus mòduls sense necessitat de registre.

**Criteris d'acceptació coberts:**
- ✅ Selector de cicles formatius
- ✅ En seleccionar un cicle, es mostren els seus mòduls en targetes
- ✅ Les targetes mostren informació rellevant

**Què s'ha implementat:**

`src/components/CicleSelector.tsx` — Selector dels 4 cicles formatius (DAW, DAM, ASIX, SMR) amb nom complet i grau (Superior/Mitjà). Controla quin cicle està seleccionat amb `useState`.

`src/components/common/modulos/ModulList.tsx` — Llista de mòduls del cicle seleccionat llegits des de `ModulsORM`. Cada targeta mostra nom del mòdul, curs (1r o 2n) i cicle.

`src/pages/HomePage.tsx` — Pàgina principal pública. Conté el `CicleSelector` i el `ModulList`, i els botons d'accés a login i registre. Usa `<Link to>` de React Router per evitar recàrregues completes de pàgina.

---

### Història 4 — Registre d'Estudiant ✅
**Prioritat:** Alta · **Estimació:** 5-6 h

**Objectiu:** Formulari de registre que crea l'usuari i li assigna automàticament els mòduls del seu cicle.

**Criteris d'acceptació coberts:**
- ✅ Formulari de registre existent
- ✅ Inclou selecció de cicle formatiu
- ✅ Les dades es guarden correctament
- ✅ En registrar-se s'afegeixen automàticament els mòduls del cicle

**Què s'ha implementat:**

`src/components/RegisterForm.tsx` — Camps: nom, email, contrasenya, confirmar contrasenya, selector de cicle formatiu.

Validacions implementades:
- Tots els camps obligatoris.
- Format d'email vàlid (`/\S+@\S+\.\S+/`).
- Contrasenya mínima de 6 caràcters.
- Les dues contrasenyes han de coincidir.
- L'email no pot estar ja registrat.

Flux de registre (en ordre):
```
1. usuarioRepo.create()                    → crea l'usuari a localStorage['usuarios']
2. moduloRepo.getAll()                     → llegeix el catàleg de mòduls
3. filtrar per cicleFormatiu seleccionat
4. per cada mòdul:
     moduloEstudianteRepo.create()         → crea la relació a localStorage['modulosEstudiantes']
     (estado: 'cursando', notas: {})
5. inicializarTareasMock(nuevoUsuario.id)  → injecta tasques de mostra
6. navigate('/login')
```

---

### Història 5 — Autenticació ✅
**Prioritat:** Alta · **Estimació:** 4-5 h

**Objectiu:** Login amb validació de credencials, gestió de sessió persistent i logout.

**Criteris d'acceptació coberts:**
- ✅ Formulari de login
- ✅ Valida les credencials
- ✅ Redirigeix a l'àrea d'estudiant/admin després de login
- ✅ Permet tancar sessió

**Què s'ha implementat:**

`src/pages/LoginPage.tsx` — Formulari d'email i contrasenya amb `useEffect` que redirigeix automàticament si ja hi ha sessió activa:
- Estudiant → `/estudiante/modulos`
- Admin → `/admin`

**Flux de login (`AuthProvider.login`):**
```
1. usuarioRepo.getByEmail(email)
2. Comparació de contrasenya
3. Mapeig del rol ('administrador' → 'admin')
4. Guardat a localStorage['sessionUser']
5. Si és estudiant:
     inicializarModulosEstudiante(id, cicleFormatiu)  → mòduls si no existeixen
     inicializarTareasMock(id)                         → tasques si no existeixen
```

**Logout:** Esborra `sessionUser` del LocalStorage i posa `user` a `null`. La UI es reactualitza automàticament gràcies al context.

---

### Història 6 — Visualització de Mòduls Propis ✅
**Prioritat:** Alta · **Estimació:** 4-5 h

**Objectiu:** L'estudiant autenticat veu els mòduls del seu cicle amb filtres i ordenació.

**Criteris d'acceptació coberts:**
- ✅ Mostra només els mòduls del cicle de l'estudiant
- ✅ Permet filtrar per curs (1r o 2n)
- ✅ Permet ordenar els mòduls

**Què s'ha implementat:**

`src/components/common/modulos/ModulsEstudiant.tsx` — Carrega els `ModuloEstudiante` de l'estudiant autenticat, els creua amb el catàleg de `Modulo` i renderitza les targetes. Gestiona l'estat de càrrega amb `useEffect`.

`src/components/common/modulos/FiltreModuls.tsx` — Tres controls:
- **Filtre per curs:** botons Tots / 1r / 2n.
- **Filtre per estat:** selector (tots, cursando, aprobado, pendiente, no-cursa).
- **Ordenació:** per nom, curs, estat o nota mitjana.

`src/components/common/modulos/ModulEstudiantCard.tsx` — Targeta clicable amb:
- Curs + cicle formatiu a la capçalera.
- Nom del mòdul (canvia de color en hover).
- Badge d'estat amb color diferenciat.
- Nota mitjana calculada en temps real des de les notes existents.
- Navegació a `/estudiante/modulos/:moduloEstudianteId` en clicar.

---

### Història 7 — Gestió de Tasques ✅
**Prioritat:** Alta · **Estimació:** 7-9 h

**Objectiu:** CRUD complet de tasques dins d'un mòdul.

**Criteris d'acceptació coberts:**
- ✅ Permet crear noves tasques
- ✅ Permet editar tasques existents
- ✅ Permet eliminar tasques
- ✅ Mostra totes les tasques d'un mòdul

**Què s'ha implementat:**

`src/components/common/tasca/TascaList.tsx` — Component principal que gestiona tot el cicle de vida: càrrega, filtrat, ordenació, creació, edició i eliminació. Usa `useCallback` per a la funció de càrrega (evita re-subscripcions) i `useMemo` per al filtrat/ordenació (evita recàlculs). Mostra comptadors d'estat (pendent/en-progrés/completada) a la capçalera.

`src/components/common/tasca/TascaCard.tsx` — Targeta que mostra:
- Badge d'estat canviable.
- Títol (amb línia ratllada si completada).
- Descripció (màx. 2 línies).
- Data de creació i data de venciment.
- Indicador vermell si la tasca ha vençut i no està completada.
- Nota inline editable.
- Botons editar/eliminar (visibles en hover per no saturar la UI).
- Confirmació inline d'eliminació (sense modal extern).

`src/components/common/tasca/TascaForm.tsx` — Modal reutilitzable per crear i editar. Detecta el mode per la presència de `tareaInicial`. Camps: títol (obligatori), descripció, data de venciment, estat, nota (0–10). Validació del rang de notes.

---

### Història 8 — Estats de Tasques ✅
**Prioritat:** Mitjana-Alta · **Estimació:** 3-4 h

**Objectiu:** Canviar l'estat d'una tasca de forma visual i immediata.

**Criteris d'acceptació coberts:**
- ✅ Permet canviar l'estat d'una tasca
- ✅ Estats: pendent, en progrés, completada
- ✅ L'estat es guarda correctament

**Què s'ha implementat:**

`src/components/common/tasca/EstatSelector.tsx` — Selector desplegable amb els tres estats. Implementa **optimistic update**: actualitza l'estat visual immediatament sense esperar la resposta del repositori, i reverteix si falla. Configuració per estat exportada com `ESTATS_TASCA`:

```typescript
const ESTATS_TASCA = {
  pendiente:   { label, Icon, badgeClass, cardBorderClass, iconClass },
  'en-progreso': { ... },
  completada:  { ... }
}
```

Colors per estat: `pendiente` (groc), `en-progreso` (blau), `completada` (verd). La targeta de la tasca canvia la vora del color corresponent a l'estat actual.

---

### Història 9 — Gestió de Notes de Mòduls ✅
**Prioritat:** Alta · **Estimació:** 5-6 h

**Objectiu:** Editar notes per avaluació i l'estat de cada mòdul de l'estudiant.

**Criteris d'acceptació coberts:**
- ✅ Permet afegir/modificar nota per a cada avaluació
- ✅ Permet canviar l'estat del mòdul
- ✅ Notes i estats es guarden correctament
- ✅ Mostra totes les notes del mòdul

**Què s'ha implementat:**

`src/components/common/modulos/GestioNotesModul.tsx` — Secció a la pàgina de detall. Gestiona l'estat local de les notes i l'estat del mòdul, i guarda amb un sol botó "Guardar cambios". Mostra confirmació visual durant 3 s després de guardar. Propaga el `ModuloEstudiante` actualitzat al pare via `onGuardat`.

`src/components/common/modulos/NotaAvaluacio.tsx` — Input numèric reutilitzable (0–10) per a cada avaluació: T1, T2, T3, Ordinària, Extraordinària. Accepta valors buits (nota opcional).

`src/components/common/modulos/EstatModulSelector.tsx` — Selector dels quatre estats del mòdul amb colors: `aprobado` (verd), `cursando` (blau), `pendiente` (groc), `no-cursa` (gris).

`src/pages/ModulDetallPage.tsx` — Pàgina completa del detall. Mostra:
- Breadcrumb "Tornar a mòduls".
- Capçalera: nom, cicle, curs, badge d'estat, nota mitjana.
- Resum de notes existents amb badges individuals.
- `GestioNotesModul` per editar.
- `TascaList` amb totes les tasques del mòdul.

---

### Història 10 — Gestió de Notes de Tasques ✅
**Prioritat:** Mitjana · **Estimació:** 3-4 h

**Objectiu:** Afegir i modificar la nota de cada tasca individual.

**Criteris d'acceptació coberts:**
- ✅ Permet afegir una nota a cada tasca
- ✅ Permet modificar la nota existent
- ✅ Les notes es guarden correctament
- ✅ Mostra la nota de cada tasca

**Què s'ha implementat:**

`src/components/common/tasca/NotaTasca.tsx` — Component inline a la part inferior de cada `TascaCard`. Mostra la nota actual (si existeix) o "—". En clicar, apareix un input numèric per editar. Valida el rang 0–10 i guarda via `onGuardar`. No requereix modal extern.

La nota també és un camp opcional al formulari `TascaForm`, de manera que es pot establir tant en crear com en editar.

---

### Història 11 — Filtrat i Ordenació ✅
**Prioritat:** Mitjana · **Estimació:** 5-6 h

**Objectiu:** Filtres i ordenació combinats per a tasques i mòduls.

**Criteris d'acceptació coberts:**
- ✅ Filtra tasques per data i estat
- ✅ Ordena tasques per diferents criteris
- ✅ Filtra i ordena mòduls

**Què s'ha implementat:**

`src/components/common/tasca/FiltreTasques.tsx` — Controls de filtrat i ordenació de tasques:
- Filtre per estat (tots / pendent / en-progrés / completada).
- Filtre per rang de dates (data d'inici i data de fi sobre `fechaCreacion`).
- Ordenació per: data creació, data venciment, estat, títol, nota.
- Direcció: ascendent / descendent.

La lògica s'aplica a `TascaList` amb `useMemo`, combinant tots els filtres actius simultàniament (AND lògic):
```typescript
let result = [...tareas];
if (filtreEstat !== 'tots')  result = result.filter(t => t.estado === filtreEstat);
if (dataInici)               result = result.filter(t => new Date(t.fechaCreacion) >= new Date(dataInici));
if (dataFi)                  result = result.filter(t => new Date(t.fechaCreacion) <= new Date(dataFi + 'T23:59:59'));
result.sort((a, b) => { /* ordenació per criteri i direcció */ });
return result;
```

`src/components/common/modulos/FiltreModuls.tsx` — Filtres per curs, estat i ordenació per nom/curs/estat/nota (detallat a Història 6).

---

### Història 12 — Gestió de Mòduls per Administrador ✅
**Prioritat:** Mitjana · **Estimació:** 6-8 h

**Objectiu:** CRUD complet de mòduls des del panell d'administrador, amb sincronització automàtica als estudiants.

**Criteris d'acceptació coberts:**
- ✅ Permet crear nous mòduls per a un cicle formatiu
- ✅ Permet editar mòduls existents
- ✅ Permet eliminar mòduls
- ✅ Permet assignar mòduls a cicles formatius específics
- ✅ Els canvis es reflecteixen als estudiants del cicle corresponent

**Què s'ha implementat:**

`src/pages/AdminDashboard.tsx` — Panell complet amb sidebar de navegació (desktop) i tabs (mòbil). Pàgina d'inici amb targetes d'accés ràpid. Seccions: "Inici" i "Gestió de Mòduls".

`src/components/admin/GestioModuls.tsx` — Component principal del CRUD. Tabs de cicle (DAW/DAM/ASIX/SMR). Mòduls agrupats per curs. Missatges d'èxit amb auto-desaparició (3 s).

Lògica de negoci per operació:

| Operació | Lògica |
|---|---|
| **Crear** | Comprova duplicats (nom + cicle + curs). Crea el `Modulo`. Crea un `ModuloEstudiante` per a cada estudiant del cicle. |
| **Editar** | Comprova duplicats excloent el propi. Actualitza el `Modulo`. Si canvia el cicle: esborra els `ModuloEstudiante` antics i en crea de nous al cicle nou. |
| **Eliminar** | Esborra tots els `ModuloEstudiante` del mòdul (via `getByModuloId`). Esborra el `Modulo`. |

`src/components/admin/ModulForm.tsx` — Formulari reutilitzable (crear i editar). Camps: nom (obligatori), curs (botons 1r/2n), cicle (selector). S'auto-omple amb les dades del mòdul en mode edició.

`src/components/admin/ModulAdminCard.tsx` — Targeta amb color per cicle (indigo DAW, emerald DAM, taronja ASIX, morat SMR) i botons d'editar/eliminar.

`src/components/admin/ConfirmDeleteDialog.tsx` — Modal de confirmació amb advertència sobre l'impacte als estudiants del cicle.

---

## 🔄 Flux de dades i LocalStorage

### Registre d'un nou estudiant
```
RegisterForm.handleSubmit()
  → usuarioRepo.create()                     → localStorage['usuarios']
  → moduloRepo.getAll()                      ← localStorage['modulos']
  → filtra per cicloFormativo
  → per cada mòdul:
      moduloEstudianteRepo.create()          → localStorage['modulosEstudiantes']
  → inicializarTareasMock(nuevoUsuario.id)   → localStorage['tareas']
  → navigate('/login')
```

### Login
```
AuthProvider.login()
  → usuarioRepo.getByEmail()                 ← localStorage['usuarios']
  → compara password
  → localStorage['sessionUser'] = userMapeado
  → inicializarModulosEstudiante(id, cicle)  → localStorage['modulosEstudiantes'] (si falten)
  → inicializarTareasMock(id)                → localStorage['tareas'] (si falten)
```

### Crear un mòdul (admin)
```
GestioModuls.handleCrear()
  → comprova duplicats (moduloRepo.getAll)
  → moduloRepo.create()                      → localStorage['modulos']
  → usuarioRepo.getAll()                     ← localStorage['usuarios']
  → filtra per cicloFormativo i rol='estudiante'
  → per cada estudiant:
      moduloEstudianteRepo.create()          → localStorage['modulosEstudiantes']
  → carregarModuls() → actualitza UI
```

### Eliminar un mòdul (admin)
```
GestioModuls.handleEliminar()
  → moduloEstudianteRepo.getByModuloId(id)   ← localStorage['modulosEstudiantes']
  → per cada ModuloEstudiante:
      moduloEstudianteRepo.delete(me.id)     → localStorage['modulosEstudiantes']
  → moduloRepo.delete(id)                    → localStorage['modulos']
  → carregarModuls() → actualitza UI
```

---

## 🐛 Errors corregits

Durant el desenvolupament es van detectar i corregir els errors següents:

| Fitxer | Error | Impacte | Solució |
|---|---|---|---|
| `App.tsx` | Comentari JSX mal tancat: `{/* ... *}` | Error de compilació, app trencada | Afegida la `/` de tancament |
| `Header.tsx` | Imports `Button` i `LogoutButton` no usats | Warning de linter | Eliminats |
| `HomePage.tsx` | `<a href="/login">` en lloc de `<Link to>` | Recàrrega completa de la SPA, perd l'estat | Substituït per `<Link to>` de React Router |
| `mockData.ts` | `curso: '1'` (string) en lloc de `curso: 1` (number) | Error de tipus TypeScript, comparacions incorrectes | Corregit amb `as const` |
| DAM/ASIX/SMR | `inicializarModulosEstudiante` no existia | Estudiants d'aquests cicles no veien cap mòdul | Creada la funció i integrada al login i recuperació de sessió |
| `AuthProvider.tsx` | `usuarioRepo` instanciat dins del component | Re-creat en cada render, inestabilitat amb hooks | Mogut fora com a singleton |
| `ModulsEstudiant.tsx` | Tres repositoris instanciats dins del component | Idem | Moguts fora com a singletons |
| `ModulDetallPage.tsx` | Dos repositoris instanciats dins del component | Idem | Moguts fora com a singletons |
| `GestioNotesModul.tsx` | Repositori instanciat dins del component | Idem | Mogut fora com a singleton |
| `TascaList.tsx` | Repositori instanciat dins del component | Idem | Mogut fora com a singleton |
| `RegisterForm.tsx` | Tres repositoris instanciats dins del component | Idem | Moguts fora com a singletons |

---

## 🔮 Fase 2 — Backend

La Fase 2 preveu migrar la persistència de LocalStorage a una API REST amb Express + MongoDB. Gràcies al patró repositori, la migració es limitarà a:

1. Crear noves classes `ApiUsuarioRepository`, `ApiModuloRepository`, etc.
2. Substituir les instàncies als fitxers que les usen (una línia per fitxer).
3. Cap component de la UI haurà de canviar.
