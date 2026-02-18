export interface Usuario {
  id: string;
  nombre: string;
  email: string;
  password: string;
  cicloFormativo: string;
  rol: "estudiante" | "administrador";
  /** Completamos toda la información que tendrá el usuario */
}

export interface Modulo {
  id: string;
  nombre: string;
  curso: 1 | 2;
  cicloFormativo: CicloFormativo;
  /** Interficie hecha para cada modulo */
}

export interface ModuloEstudiante {
  id: string;
  moduloId: string;
  estudianteId: string;
  estado: "aprobado" | "cursando" | "no-cursa" | "pendiente";
  notas: {
    trimestre1?: number;
    trimestre2?: number;
    trimestre3?: number;
    ordinaria?: number;
    extraordinaria?: number;
  };
  /** Interficie hecha con todo lo necesario para el modulo de cada estudiante */
}

export interface Tarea {
  id: string;
  moduloId: string;
  estudianteId: string;
  titulo: string;
  descripcion: string;
  fechaCreacion: string;
  fechaVencimiento?: string;
  estado: "pendiente" | "en-progreso" | "completada";
  nota?: number;
  /** Interficie para la tarea, con todo lo necesario */
}

export type CicloFormativo = 'DAW' | 'DAM' | 'ASIX' | 'SMR'; /** Aquí van todos los ciclos disponibles para cada estudiante */

export interface Cicle {
  id: string;
  nom: string;
  grau: 'Superior' | 'Mitjà';
  familia: string;
}

export interface ModulPublic {
  id: string;
  nom: string;
  curs: 1 | 2;
  hores: number;
  cicleId: string;
}