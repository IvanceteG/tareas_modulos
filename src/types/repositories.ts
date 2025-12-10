export interface DataRepository<T> {
  getAll(): Promise<T[]>;
  getById(id: string): Promise<T | undefined>;
  create(item: Omit<T, 'id'>): Promise<T>;
  update(id: string, item: Partial<T>): Promise<T | undefined>;
  delete(id: string): Promise<boolean>;
}

export interface UsuarioRepository<T> extends DataRepository<T> {
  getByEmail(email: string): Promise<T | undefined>;
}

export interface ModuloRepository<T> extends DataRepository<T> {}

export interface ModuloEstudianteRepository<T> extends DataRepository<T> {
  getByEstudianteId(estudianteId: string): Promise<T[]>;
  getByModuloId(moduloId: string): Promise<T[]>;
}

export interface TareaRepository<T> extends DataRepository<T> {
  getByModuloId(moduloId: string): Promise<T[]>;
  getByEstudianteId(estudianteId: string): Promise<T[]>;
}