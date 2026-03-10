// Define la estructura de un usuario del sistema
export interface Usuario {
  id: string;                                    // Identificador único
  nombre: string;                                // Nombre del usuario
  email: string;                                 // Email (usado para login)
  password: string;                              // Contraseña en texto plano (solo para demo)
  cicloFormativo: string;                        // Ciclo al que pertenece el usuario
  rol: "estudiante" | "administrador";           // Rol que determina los permisos
  /** Completamos toda la información que tendrá el usuario */
}

// Define la estructura de un módulo (asignatura de un ciclo formativo)
export interface Modulo {
  id: string;                                    // Identificador único
  nombre: string;                                // Nombre del módulo
  curso: 1 | 2;                                  // Solo puede ser 1º o 2º curso
  cicloFormativo: CicloFormativo;                // Ciclo al que pertenece
  /** Interficie hecha para cada modulo */
}

// Define la relación entre un estudiante y un módulo.
// Equivale a una tabla intermedia many-to-many con datos extra
export interface ModuloEstudiante {
  id: string;                                    // Identificador único de la relación
  moduloId: string;                              // Referencia al módulo (clave foránea)
  estudianteId: string;                          // Referencia al estudiante (clave foránea)
  estado: "aprobado" | "cursando" | "no-cursa" | "pendiente"; // Estado actual del módulo para el estudiante
  notas: {                                       // Objeto con todas las notas posibles (todas opcionales)
    trimestre1?: number;
    trimestre2?: number;
    trimestre3?: number;
    ordinaria?: number;
    extraordinaria?: number;
  };
  /** Interficie hecha con todo lo necesario para el modulo de cada estudiante */
}

// Define la estructura de una tarea asociada a un módulo y estudiante
export interface Tarea {
  id: string;                                    // Identificador único
  moduloId: string;                              // Módulo al que pertenece
  estudianteId: string;                          // Estudiante al que está asignada
  titulo: string;                                // Título descriptivo
  descripcion: string;                           // Descripción detallada
  fechaCreacion: string;                         // Fecha en formato ISO string
  fechaVencimiento?: string;                     // Opcional: fecha límite de entrega
  estado: "pendiente" | "en-progreso" | "completada"; // Estado actual de la tarea
  nota?: number;                                 // Opcional: nota obtenida (0-10)
  /** Interficie para la tarea, con todo lo necesario */
}

// Tipo union que limita los ciclos formativos disponibles a solo estos 4 valores
export type CicloFormativo = 'DAW' | 'DAM' | 'ASIR' | 'SMR'; /** Aquí van todos los ciclos disponibles para cada estudiante */

// Estructura de un ciclo formativo (usado en el ORM de módulos)
export interface Cicle {
  id: string;                                    // Identificador corto (ej: 'daw')
  nom: string;                                   // Nombre completo del ciclo
  grau: 'Superior' | 'Mitjà';                   // Grado del ciclo (Solo puede ser uno de los dos)
  familia: string;                               // Familia profesional a la que pertenece
}

// Estructura de un módulo público (usado en el ORM, incluye horas y nombre en catalán)
export interface ModulPublic {
  id: string;                                    // Identificador único
  nom: string;                                   // Nombre en catalán
  curs: 1 | 2;                                   // Curso (1 o 2)
  hores: number;                                 // Horas totales del módulo
  cicleId: string;                               // ID del ciclo al que pertenece
}