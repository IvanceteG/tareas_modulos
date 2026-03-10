// Define una interfaz genérica base llamada DataRepository
// que sirve como contrato para cualquier repositorio de datos.
// El tipo genérico <T> representa la entidad que manejará el repositorio.
export interface DataRepository<T> {

  // Retorna una promesa que resuelve con un arreglo de todos los elementos de tipo T
  getAll(): Promise<T[]>;

  // Busca un elemento por su ID (string). Retorna el elemento o undefined si no existe
  getById(id: string): Promise<T | undefined>;

  // Crea un nuevo elemento. Usa Omit<T, 'id'> para excluir el campo 'id'
  // ya que este se genera automáticamente al crear. Retorna el elemento creado con su ID
  create(item: Omit<T, 'id'>): Promise<T>;

  // Actualiza parcialmente un elemento por su ID usando Partial<T>,
  // lo que hace que todos los campos de T sean opcionales.
  // Retorna el elemento actualizado o undefined si no se encontró
  update(id: string, item: Partial<T>): Promise<T | undefined>;

  // Elimina un elemento por su ID.
  // Retorna true si se eliminó correctamente, false si no se encontró
  delete(id: string): Promise<boolean>;
}

// Extiende DataRepository agregando un método específico para usuarios.
// Al extender DataRepository<T>, hereda todos sus métodos (getAll, getById, etc.)
export interface UsuarioRepository<T> extends DataRepository<T> {

  // Busca un usuario por su email. Retorna el usuario o undefined si no existe
  getByEmail(email: string): Promise<T | undefined>;
}

// Extiende DataRepository sin agregar métodos adicionales.
// Se define por separado para permitir extensión futura específica de Módulos
export interface ModuloRepository<T> extends DataRepository<T> {}

// Extiende DataRepository con métodos para manejar la relación
// entre estudiantes y módulos (tabla intermedia / many-to-many)
export interface ModuloEstudianteRepository<T> extends DataRepository<T> {

  // Retorna todos los registros asociados a un estudiante específico por su ID
  getByEstudianteId(estudianteId: string): Promise<T[]>;

  // Retorna todos los registros asociados a un módulo específico por su ID
  getByModuloId(moduloId: string): Promise<T[]>;
}

// Extiende DataRepository con métodos de consulta adicionales para Tareas
export interface TareaRepository<T> extends DataRepository<T> {

  // Retorna todas las tareas pertenecientes a un módulo específico
  getByModuloId(moduloId: string): Promise<T[]>;

  // Retorna todas las tareas asignadas o relacionadas a un estudiante específico
  getByEstudianteId(estudianteId: string): Promise<T[]>;
}