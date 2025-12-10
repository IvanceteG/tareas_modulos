export interface Usuario {
  id: string;
  nombre: string;
  apellidos?: string;
  email: string;
  password: string;
  cicloFormativo: CicloFormativo;
  rol: RolUsuario;
  fechaRegistro?: string;
  avatarUrl?: string;
  estado?: EstadoUsuario;
}

export interface Modulo {
  id: string;
  nombre: string;
  curso: 1 | 2;
  cicloFormativo: CicloFormativo;
}

export interface ModuloEstudiante {
  id: string;
  moduloId: string;
  estudianteId: string;
  notas: {
    trimestre1: number | null;
    trimestre2: number | null;
    trimestre3: number | null;
    ordinaria: number | null;
    extraordinaria: number | null;
  };
  estado: EstadoModuloEstudiante;
}

export interface Tarea {
  id: string;
  moduloId: string;
  estudianteId: string;
  titulo: string;
  descripcion: string;
  fechaCreacion: string;
  fechaVencimiento?: string;
  estado: EstadoTarea;
  nota?: number;
}

export type CicloFormativo = 'DAW1' | 'DAW2' | 'DAM1' | 'DAM2';

export type EstadoUsuario = 'activo' | 'inactivo';

export type RolUsuario = 'estudiante' | 'administrador';

export type EstadoModuloEstudiante =
  | 'aprobado'
  | 'cursando'
  | 'no-cursa'
  | 'pendiente';

export type EstadoTarea = 'pendiente' | 'en-progreso' | 'completada';