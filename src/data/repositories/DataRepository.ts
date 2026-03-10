// Define y exporta una interfaz genérica que actúa como contrato base
// para cualquier repositorio de datos. <T> representa la entidad (ej: Usuario, Tarea...)
export interface DataRepository<T> {

  // Obtiene todos los registros. 
  // Retorna una Promise que resuelve con un arreglo de todos los elementos de tipo T
  getAll(): Promise<T[]>;

  // Busca un único registro por su ID.
  // Retorna el elemento si existe, o undefined si no se encuentra.
  // T | undefined indica que puede devolver una de las dos cosas
  getById(id: string): Promise<T | undefined>;

  // Crea un nuevo registro.
  // Omit<T, 'id'> excluye el campo 'id' del tipo T, ya que el ID
  // lo genera el sistema automáticamente, no lo envía el usuario.
  // Retorna el elemento ya creado, incluyendo su nuevo ID
  create(item: Omit<T, 'id'>): Promise<T>;

  // Actualiza parcialmente un registro existente por su ID.
  // Partial<T> hace que todos los campos de T sean opcionales,
  // permitiendo actualizar solo los campos que se necesiten (no todos).
  // Retorna el elemento actualizado, o undefined si el ID no existe
  update(id: string, item: Partial<T>): Promise<T | undefined>;

  // Elimina un registro por su ID.
  // Retorna true si la eliminación fue exitosa,
  // o false si no se encontró ningún elemento con ese ID
  delete(id: string): Promise<boolean>;
}