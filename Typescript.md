# 📚 Documentación Técnica: Arquitectura TypeScript del Proyecto

Este documento detalla la arquitectura y decisiones de diseño implementadas en este proyecto, con especial énfasis en el uso de TypeScript, patrones de repositorio y gestión de estado en React.

---

## 1. Introducción a TypeScript en Este Proyecto

### 1.1 Justificación de TypeScript

La adopción de TypeScript en este proyecto obedece a razones de robustez y mantenibilidad. JavaScript tradicional permite operaciones que generan errores en tiempo de ejecución difíciles de rastrear. TypeScript añade un sistema de tipos estático que detecta inconsistencias antes de la compilación.

**Ejemplo comparativo:**

JavaScript permite:
```javascript
function sumar(a, b) {
  return a + b;
}
sumar("hola", "mundo"); // Resultado: "holamundo" (comportamiento inesperado)
sumar(null, undefined);  // Resultado: NaN (error silencioso)
```

TypeScript previene estas situaciones:
```typescript
function sumar(a: number, b: number): number {
  return a + b;
}
sumar("hola", "mundo"); // ❌ ERROR DE COMPILACIÓN: Argument of type 'string' is not assignable to parameter of type 'number'
sumar(null, undefined);  // ❌ ERROR DE COMPILACIÓN: Argument of type 'null' is not assignable to parameter of type 'number'
```

Esta validación en tiempo de compilación es especialmente crítica para una aplicación con múltiples repositorios que será escalada a un backend en Fase 2.

---

## 2. Arquitectura de Tipos e Interfaces

### 2.1 Definición de Interfaces Base

Las interfaces definen el contrato que deben cumplir los objetos de dominio. Se encuentran en `src/types/index.ts` y establecen la estructura garantizada para cada entidad.

**Interfaz Usuario:**

```typescript
export interface Usuario {
  id: string;                          // Identificador único
  nombre: string;                      // Nombre requerido
  apellidos?: string;                  // Campo opcional (?)
  email: string;                       // Email requerido
  password: string;                    // Contraseña almacenada
  cicloFormativo: CicloFormativo;      // Referencia a tipo de ciclo
  rol: RolUsuario;                     // Rol del usuario
  fechaRegistro?: string;              // Timestamp de registro (opcional)
  avatarUrl?: string;                  // URL de perfil (opcional)
  estado?: EstadoUsuario;              // Estado de actividad (opcional)
}
```

### 2.2 Union Types para Validación de Valores

Los union types restringen los valores posibles de un campo a un conjunto predefinido:

```typescript
export type CicloFormativo = 'DAW1' | 'DAW2' | 'DAM1' | 'DAM2';

// Uso válido:
const ciclo: CicloFormativo = 'DAW1'; // ✅ Aceptado

// Uso inválido:
const ciclo: CicloFormativo = 'DAW3'; // ❌ Error de tipo
```

Este patrón previene la introducción de valores inválidos en la base de datos y garantiza consistencia de datos.

---

### 2.3 Patrón Repositorio Genérico

El patrón de repositorio actúa como abstracción de la capa de acceso a datos. Esto permite intercambiar la fuente de datos (localStorage, API REST, etc.) sin modificar la lógica de negocio.

**Interfaz DataRepository (Genérica):**

```typescript
export interface DataRepository<T> {
  // Recupera todas las entidades
  getAll(): Promise<T[]>;
  
  // Recupera una entidad por identificador
  getById(id: string): Promise<T | undefined>;
  
  // Crea una nueva entidad (sin id, generado por repositorio)
  create(item: Omit<T, 'id'>): Promise<T>;
  
  // Actualiza parcialmente una entidad existente
  update(id: string, item: Partial<T>): Promise<T | undefined>;
  
  // Elimina una entidad
  delete(id: string): Promise<boolean>;
}
```

**Extensión para Usuarios:**

```typescript
export interface UsuarioRepository<T> extends DataRepository<T> {
  // Método especializado: búsqueda por email
  getByEmail(email: string): Promise<T | undefined>;
}
```

El uso de genéricos `<T>` permite que la misma interfaz sea válida para Usuario, Tarea, Módulo, etc., proporcionando el mismo contrato de métodos para todas las entidades.

---

### 2.4 Implementación: LocalStorageUsuarioRepository

La clase `LocalStorageUsuarioRepository` implementa la interfaz `UsuarioRepository<Usuario>`:

```typescript
import { Usuario } from '../../types/index';
import { UsuarioRepository } from '../../types/repositories';
import { getFromLocalStorage, setToLocalStorage, generateId } from './LocalStorageHelper';

export class LocalStorageUsuarioRepository implements UsuarioRepository<Usuario> {
  
  private readonly KEY = 'usuarios'; // Clave fija en localStorage
  
  async getAll(): Promise<Usuario[]> {
    return getFromLocalStorage(this.KEY) || [];
  }
  
  async getById(id: string): Promise<Usuario | undefined> {
    const usuarios = await this.getAll();
    return usuarios.find(u => u.id === id);
  }
  
  async create(item: Omit<Usuario, 'id'>): Promise<Usuario> {
    // Omit<Usuario, 'id'> garantiza que 'item' no incluya id
    const usuarios = await this.getAll();
    
    const nuevoUsuario: Usuario = {
      ...item,              // Spread operator: expande todos los campos
      id: generateId(),     // Asignación de identificador único
    };
    
    usuarios.push(nuevoUsuario);
    setToLocalStorage(this.KEY, usuarios);
    
    return nuevoUsuario;
  }
  
  async update(id: string, item: Partial<Usuario>): Promise<Usuario | undefined> {
    // Partial<Usuario> permite actualizar solo ciertos campos
    const usuarios = await this.getAll();
    const indice = usuarios.findIndex(u => u.id === id);
    
    if (indice === -1) return undefined;
    
    // Merge de propiedades existentes con nuevas
    usuarios[indice] = { ...usuarios[indice], ...item };
    setToLocalStorage(this.KEY, usuarios);
    
    return usuarios[indice];
  }
  
  async delete(id: string): Promise<boolean> {
    const usuarios = await this.getAll();
    const indice = usuarios.findIndex(u => u.id === id);
    
    if (indice === -1) return false;
    
    usuarios.splice(indice, 1);
    setToLocalStorage(this.KEY, usuarios);
    
    return true;
  }
  
  async getByEmail(email: string): Promise<Usuario | undefined> {
    const usuarios = await this.getAll();
    return usuarios.find(u => u.email === email);
  }
}
```

**Puntos clave de la implementación:**

- Todos los métodos son `async` para permitir transición futura a API remota
- El contrato de la interfaz es obligatorio: TypeScript genera error si falta algún método
- Uso de utilidades reutilizables para serialización/deserialización

---

## 3. Gestión de Estado de Autenticación

### 3.1 AuthProvider: Contexto Central

El componente `AuthProvider` es responsable de gestionar el estado de autenticación global de la aplicación. Se implementa usando React Context y se envuelve alrededor del componente raíz en `App.tsx`.

**Ubicación:** `src/contexts/AuthProvider.tsx`

```typescript
import React, { createContext, useState, useEffect, ReactNode } from 'react';
import { Usuario } from '../types/index';
import { AuthContextType } from './AuthContext';
import LocalStorageUsuarioRepository from '../data/repositories/LocalStorageUsuarioRepository';

// Patrón Singleton: instancia única durante toda la vida de la aplicación
const usuarioRepo = new LocalStorageUsuarioRepository();

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Estado: usuario autenticado o null
  const [user, setUser] = useState<Usuario | null>(null);
  
  // Control de carga inicial
  const [isLoading, setIsLoading] = useState(true);
  
  // Gestión de errores
  const [error, setError] = useState<string | null>(null);
  
  // Hook: Al montar el componente, recuperar sesión persistida
  useEffect(() => {
    const cargarSesion = async () => {
      try {
        const sessionUser = localStorage.getItem('sessionUser');
        
        if (sessionUser) {
          const usuario = JSON.parse(sessionUser) as Usuario;
          setUser(usuario);
          
          // Resincronizar datos del usuario
          await inicializarModulosEstudiante(usuario.id, usuario.cicloFormativo);
          await inicializarTareasMock(usuario.id);
        }
      } catch (error) {
        console.error('Error cargando sesión:', error);
      } finally {
        setIsLoading(false);
      }
    };
    
    cargarSesion();
  }, []); // Se ejecuta solo una vez al montar
  
  // Método: Autenticación de usuario
  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      setError(null);
      
      const usuario = await usuarioRepo.getByEmail(email);
      
      if (!usuario) {
        setError('Usuario no encontrado');
        return false;
      }
      
      if (usuario.password !== password) {
        setError('Contraseña incorrecta');
        return false;
      }
      
      // Autenticación exitosa
      localStorage.setItem('sessionUser', JSON.stringify(usuario));
      setUser(usuario);
      
      // Inicializar datos del usuario
      await inicializarModulosEstudiante(usuario.id, usuario.cicloFormativo);
      await inicializarTareasMock(usuario.id);
      
      return true;
    } catch (error) {
      setError((error as Error).message);
      return false;
    }
  };
  
  // Método: Cierre de sesión
  const logout = () => {
    localStorage.removeItem('sessionUser');
    setUser(null);
  };
  
  // Proveedor del contexto
  return (
    <AuthContext.Provider value={{ user, login, logout, isLoading, error, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
};
```

### 3.2 Notas sobre la Implementación

- **Singleton Repository:** La instancia única del repositorio garantiza consistencia en toda la aplicación
- **Persistencia:** La sesión se mantiene en `localStorage` bajo la clave `sessionUser`
- **Contextualización:** El provider envuelve la aplicación completa, permitiendo acceso a autenticación desde cualquier componente vía hook `useAuth()`

---

## 4. Componentes React Funcionales

### 4.1 Componente Header (Ejemplo Simple)

**Ubicación:** `src/components/layout/Header.tsx`

Este componente consume el contexto de autenticación y renderiza información del usuario actual.

```typescript
import React from 'react';
import { useAuth } from '../../hooks/UseAuth';

export const Header: React.FC = () => {
  const { user, logout } = useAuth();
  
  if (!user) return null;
  
  return (
    <header className="bg-blue-600 text-white p-4">
      <div className="flex justify-between items-center">
        <h1>Tareas Módulos</h1>
        <div>
          <span>Hola, {user.nombre}</span>
          <button
            onClick={() => logout()}
            className="ml-4 bg-red-500 px-4 py-2 rounded"
          >
            Cerrar Sesión
          </button>
        </div>
      </div>
    </header>
  );
};
```

**Análisis:**

- `React.FC` = Functional Component sin propiedades
- Uso del hook `useAuth()` para acceder al usuario autenticado
- Render condicional: no renderiza nada si no hay usuario

---

### 4.2 Componente TascaList (Ejemplo Avanzado)

**Ubicación:** `src/components/common/tasca/TascaList.tsx`

Este componente demuestra el uso de hooks avanzados (useState, useEffect, useMemo, useCallback) en combinación con TypeScript.

```typescript
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Tarea } from '../../../types/index';
import LocalStorageTareaRepository from '../../../data/repositories/LocalStorageTareaRepository';
import { useAuth } from '../../../hooks/UseAuth';

const tareaRepo = new LocalStorageTareaRepository();

interface TascaListProps {
  moduloId: string;
}

export const TascaList: React.FC<TascaListProps> = ({ moduloId }) => {
  const { user } = useAuth();
  
  // Estado: lista de tareas
  const [tareas, setTareas] = useState<Tarea[]>([]);
  
  // Estado: indicador de carga
  const [isLoading, setIsLoading] = useState(false);
  
  // Estado: filtro actual (restricción de valores a union type)
  const [filtroEstado, setFiltroEstado] = useState<'todos' | 'pendiente' | 'en-progreso' | 'completada'>('todos');
  
  // Efecto: Cargar tareas al montar o cuando cambian dependencias
  useEffect(() => {
    const cargar = async () => {
      if (!user) return;
      
      setIsLoading(true);
      try {
        const datos = await tareaRepo.getByModuloAndStudent(moduloId, user.id);
        setTareas(datos);
      } catch (error) {
        console.error('Error cargando tareas:', error);
      } finally {
        setIsLoading(false);
      }
    };
    
    cargar();
  }, [moduloId, user]); // Dependencias: se re-ejecuta si cambian
  
  // Optimización: Memorizar el array filtrado
  // Solo recalcula si tareas o filtroEstado cambian
  const tareasFiltradas = useMemo(() => {
    let resultado = [...tareas];
    
    if (filtroEstado !== 'todos') {
      resultado = resultado.filter(t => t.estado === filtroEstado);
    }
    
    resultado.sort((a, b) => 
      new Date(b.fechaCreacion).getTime() - new Date(a.fechaCreacion).getTime()
    );
    
    return resultado;
  }, [tareas, filtroEstado]);
  
  // Optimización: Memorizar función para evitar re-renders innecesarios
  const handleCrearTarea = useCallback(async (nuevaTarea: Omit<Tarea, 'id'>) => {
    if (!user) return;
    
    try {
      const tarea = await tareaRepo.create({
        ...nuevaTarea,
        estudianteId: user.id,
        moduloId,
      });
      
      setTareas([...tareas, tarea]);
    } catch (error) {
      console.error('Error creando tarea:', error);
    }
  }, [tareas, user, moduloId]);
  
  const handleEliminarTarea = useCallback(async (tareaId: string) => {
    try {
      await tareaRepo.delete(tareaId);
      setTareas(tareas.filter(t => t.id !== tareaId));
    } catch (error) {
      console.error('Error eliminando tarea:', error);
    }
  }, [tareas]);
  
  if (isLoading) return <p>Cargando...</p>;
  
  return (
    <div className="p-4">
      <h2>Tareas del Módulo</h2>
      
      <select
        value={filtroEstado}
        onChange={(e) => setFiltroEstado(e.target.value as 'todos' | 'pendiente' | 'en-progreso' | 'completada')}
      >
        <option value="todos">Todas</option>
        <option value="pendiente">Pendientes</option>
        <option value="en-progreso">En Progreso</option>
        <option value="completada">Completadas</option>
      </select>
      
      {tareasFiltradas.map((tarea) => (
        <div key={tarea.id} className="border p-2 mb-2">
          <h3>{tarea.titulo}</h3>
          <p>{tarea.descripcion}</p>
          
          <button onClick={() => handleEliminarTarea(tarea.id)}>
            Eliminar
          </button>
        </div>
      ))}
    </div>
  );
};
```

**Conceptos clave:**

- **useState<T[]>():** Tipado explícito del estado
- **useEffect(\[\]):** Se ejecuta solo al montar; con dependencias se re-ejecuta si cambian
- **useMemo:** Optimización que memoriza el resultado; evita recálculos innecesarios
- **useCallback:** Memoriza la función; previene re-renders de componentes hijo
- **Omit<Tarea, 'id'>:** Asegura que id no sea incluido por el cliente

---

## 5. Flujo de Datos de la Aplicación

El flujo de datos sigue un patrón unidireccional React típico:

### 5.1 Ciclo de Autenticación

1. **Página de Login:** El usuario ingresa credenciales
   ```typescript
   const handleSubmit = async (email: string, password: string) => {
     const success = await login(email, password);
   };
   ```

2. **AuthProvider.login():** Valida credenciales mediante repositorio
   ```typescript
   const usuario = await usuarioRepo.getByEmail(email);
   if (usuario.password === password) {
     setUser(usuario);
   }
   ```

3. **Propagación de Estado:** React actualiza componentes automáticamente
   ```typescript
   <AuthContext.Provider value={{ user, login, logout, ... }}>
     {children}
   </AuthContext.Provider>
   ```

### 5.2 Ciclo de Carga de Datos

1. **Componente Monta:** TascaList se inicializa
2. **useEffect Ejecuta:** Solicita datos al repositorio
   ```typescript
   useEffect(() => {
     const datos = await tareaRepo.getByModuloAndStudent(moduloId, user.id);
     setTareas(datos);
   }, [moduloId, user]);
   ```

3. **useMemo Filtra:** Procesa el array según filtro actual
4. **Renderizado:** React actualiza el DOM con datos procesados

---

## 6. Referencia de Tipos TypeScript Utilizados

La siguiente tabla resume los tipos más frecuentes en la aplicación:

| Tipo                  | Ejemplo                        | Descripción                                    |
|----------------------|--------------------------------|------------------------------------------------|
| Tipos Básicos        |                                |                                                |
| `string`             | `"usuario@email.com"`          | Cadena de texto                                |
| `number`             | `42`                           | Número entero o decimal                        |
| `boolean`            | `true \| false`                | Valor lógico                                   |
| Tipos Complejos      |                                |                                                |
| `T[]`                | `Usuario[]`                    | Array de un tipo específico                    |
| `T \| null`          | `Usuario \| null`              | Unión: tipo o null                             |
| `T \| undefined`     | `string \| undefined`          | Unión: tipo o undefined                        |
| Utilidades           |                                |                                                |
| `Partial<T>`         | `Partial<Usuario>`             | Todos los campos opcionales                    |
| `Omit<T, K>`         | `Omit<Tarea, 'id'>`            | Tipo sin campo específico                      |
| `Record<K, V>`       | `Record<string, Tarea>`        | Diccionario tipado                             |
| Asincronía           |                                |                                                |
| `Promise<T>`         | `Promise<Usuario[]>`           | Promesa que resuelve a tipo T                  |
| `async/await`        | `await usuarioRepo.getAll()`   | Sintaxis moderna para promesas                 |
| React                |                                |                                                |
| `React.FC`           | `React.FC<Props>`              | Functional Component tipado                    |
| `ReactNode`          | `{ children: ReactNode }`      | Cualquier nodo React renderizable              |
| Genéricos            |                                |                                                |
| `<T>`                | `function get<T>(): T`         | Placeholder para cualquier tipo                |
| `extends`            | `<T extends Usuario>`          | Constrains genéricos                           |

---

## 7. Diagrama de Flujo de Inicialización

```
┌─ Aplicación Inicia ─────────────────┐
│                                      │
└─────────────────┬────────────────────┘
                  ▼
        ┌─ AuthProvider Monta ──┐
        │  • useState(user)      │
        │  • useEffect()         │
        └─────────────┬──────────┘
                      ▼
        ┌─ ¿sessionUser en localStorage? ─┐
        │                                  │
   ┌────┴─ SÍ ─────┐              ┌──────┴─ NO ─────┐
   ▼                              ▼
┌─ setUser(usuario) ─┐      ┌─ setUser(null) ─┐
│ • Renderiza UI     │      │ • Muestra Login │
│ • Inicializa datos │      └────────┬────────┘
└────────┬───────────┘               │
         │          ┌────────────────┘
         ▼          ▼
    ┌─ Usuario Autentica ─┐
    │  • Login correcto    │
    │  • Datos guardados   │
    └────────┬─────────────┘
             ▼
      ┌─ TascaList Monta ────────┐
      │  • useEffect carga datos │
      │  • useMemo filtra        │
      └────────┬─────────────────┘
               ▼
        ┌─ Renderizado Final ─┐
        │  • Tareas mostradas │
        └────────────────────┘
```

---

## 8. Patrones y Convenciones de Lectura del Código

### 8.1 Anotaciones de Tipo Básicas

```typescript
// Declaración: Nombre : Tipo = Valor
const usuarios: Usuario[] = await usuarioRepo.getAll();
```

Lectura formal: "usuarios es una variable de tipo array de Usuario que recibe el resultado de aguardar la promesa resuelta por getAll()"

### 8.2 Genéricos

```typescript
function getFromLocalStorage<T>(key: string): T | null
```

Lectura: "Esta función es genérica sobre el tipo T. Toma una clave string y devuelve T o null. El tipo T se especifica en la invocación."

### 8.3 Type Assertions

```typescript
e.target.value as 'pendiente' | 'completada'
```

Lectura: "Aserta que el valor es específicamente uno de estos dos tipos literales. El desarrollador garantiza el tipo al compilador."

### 8.4 Tipos de Utilidad

```typescript
// Partial: todos los campos opcionales
const actualización: Partial<Usuario> = { email: "new@email.com" };

// Omit: excluye campos
const datosCreación: Omit<Usuario, 'id'> = { nombre: "Juan", email: "..." };

// Record: diccionario tipado
const cache: Record<string, Usuario> = {};
```

---

## 9. Conceptos Fundamentales de la Arquitectura

Este proyecto se construye sobre cinco pilares arquitectónicos:

### 9.1 Interfaces y Contratos
Las interfaces definen la estructura y el contrato que deben cumplir las entidades. Esto garantiza:
- Validación en tiempo de compilación
- Documentación automática
- Seguridad de tipos

### 9.2 Genéricos para Reutilización
El uso de genéricos `<T>` permite escribir código reutilizable sin duplicación:
- `DataRepository<T>` funciona con cualquier entidad
- Helpers como `getFromLocalStorage<T>()` son agnósticos al tipo
- La misma lógica se aplica a Usuario, Tarea, Módulo, etc.

### 9.3 Patrón Repositorio para Abstracción
El repositorio actúa como abstracción de la capa de datos:
- Los componentes no conocen localStorage directamente
- Permite cambiar de localStorage a API REST sin modificar componentes
- Testeable: se pueden inyectar repositorios mock

### 9.4 React Context para Estado Global
Context API proporciona gestión de estado sin prop drilling:
- AuthProvider es el único source of truth de autenticación
- Todos los componentes acceden vía hook `useAuth()`
- Evita propagación manual de props

### 9.5 Hooks para Efectos Secundarios
Los hooks de React permiten gestión declarativa de efectos:
- `useEffect()` para carga de datos
- `useMemo()` para optimización de rendimiento
- `useCallback()` para estabilidad de funciones

---

## 10. Escalabilidad: Transición a Fase 2

### 10.1 Estrategia de Migración

La arquitectura actual está diseñada para migración sin grandes cambios:

**Fase 1 (Actual):** LocalStorage
```typescript
const usuarioRepo = new LocalStorageUsuarioRepository();
```

**Fase 2 (Planeada):** API REST
```typescript
const usuarioRepo = new ApiUsuarioRepository(baseUrl);
```

### 10.2 Cambios Mínimos Necesarios

Solo serían necesarios cambios en dos cosas:
1. Crear nuevas clases que implementen `UsuarioRepository<T>`
2. Cambiar la instanciación del repositorio

```typescript
// Antes
const repo = new LocalStorageUsuarioRepository();

// Después
const repo = new ApiUsuarioRepository('https://api.ejemplo.com');
```

**Componentes:** Sin cambios. Continúan usando `useAuth()` y `tareaRepo`

### 10.3 Beneficios del Diseño Actual

- **Desacoplamiento:** Componentes independientes de implementación de datos
- **Testabilidad:** Fácil inyectar repositorios mock
- **Mantenibilidad:** Cambios centralizados en capa de datos
- **Escalabilidad:** Mismo patrón para nuevas entidades (Usuario, Tarea, Módulo, Evaluación)
