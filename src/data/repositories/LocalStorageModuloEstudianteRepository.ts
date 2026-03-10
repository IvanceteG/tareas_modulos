// Importa el tipo ModuloEstudiante (la entidad/modelo de datos)
import type { ModuloEstudiante } from '../../types';

// Importa la interfaz que define el contrato que esta clase debe cumplir
import type { ModuloEstudianteRepository } from '../../types/repositories';

// Importa las funciones utilitarias para interactuar con localStorage
import { getFromLocalStorage, setToLocalStorage, generateId } from './LocalStorageHelper';

// Declara la clase que implementa el repositorio de ModuloEstudiante.
// "implements ModuloEstudianteRepository<ModuloEstudiante>" obliga a que la clase
// tenga todos los métodos definidos en esa interfaz, o TypeScript lanzará un error
export class LocalStorageModuloEstudianteRepository implements ModuloEstudianteRepository<ModuloEstudiante> {

  // Clave privada usada para identificar los datos en localStorage.
  // Todos los métodos usarán esta misma clave para leer/escribir
  private key = 'modulosEstudiantes';

  // Obtiene todos los registros del localStorage usando la clave definida arriba.
  // async hace que la función devuelva automáticamente una Promise
  async getAll(): Promise<ModuloEstudiante[]> {
    return getFromLocalStorage<ModuloEstudiante>(this.key);
  }

  // Busca un registro por su ID.
  // Primero carga todos los datos, luego usa find() que retorna
  // el primer elemento que coincida, o undefined si no hay ninguno
  async getById(id: string): Promise<ModuloEstudiante | undefined> {
    const data = await this.getAll();             // Espera a obtener todos los datos
    return data.find(d => d.id === id);           // Busca el que tenga el mismo id
  }

  // Busca todos los registros asociados a un estudiante concreto.
  // filter() devuelve un nuevo arreglo con todos los que cumplan la condición
  async getByEstudianteId(estudianteId: string): Promise<ModuloEstudiante[]> {
    const data = await this.getAll();
    return data.filter(d => d.estudianteId === estudianteId); // Filtra por estudianteId
  }

  // Busca todos los registros asociados a un módulo concreto.
  // Igual que el anterior pero filtrando por moduloId
  async getByModuloId(moduloId: string): Promise<ModuloEstudiante[]> {
    const data = await this.getAll();
    return data.filter(d => d.moduloId === moduloId);         // Filtra por moduloId
  }

  // Crea un nuevo registro. Recibe el objeto sin 'id' porque lo genera aquí
  async create(item: Omit<ModuloEstudiante, 'id'>): Promise<ModuloEstudiante> {
    const data = await this.getAll();                         // Carga los datos existentes
    const nuevo: ModuloEstudiante = { ...item, id: generateId() }; // Combina el item recibido con un nuevo id generado
    data.push(nuevo);                                         // Añade el nuevo elemento al arreglo
    setToLocalStorage(this.key, data);                        // Guarda el arreglo actualizado en localStorage
    return nuevo;                                             // Devuelve el elemento creado con su id
  }

  // Actualiza parcialmente un registro existente por su ID
  async update(id: string, item: Partial<ModuloEstudiante>): Promise<ModuloEstudiante | undefined> {
    const data = await this.getAll();
    const index = data.findIndex(d => d.id === id);   // Busca la posición del elemento en el arreglo
    if (index === -1) return undefined;                // Si no existe (findIndex devuelve -1), retorna undefined
    data[index] = { ...data[index], ...item };         // Fusiona el elemento actual con los nuevos campos (solo sobreescribe los que llegaron)
    setToLocalStorage(this.key, data);                 // Guarda el arreglo actualizado
    return data[index];                                // Devuelve el elemento ya actualizado
  }

  // Elimina un registro por su ID
  async delete(id: string): Promise<boolean> {
    const data = await this.getAll();
    const filtered = data.filter(d => d.id !== id);   // Crea un nuevo arreglo excluyendo el elemento con ese id
    setToLocalStorage(this.key, filtered);             // Guarda el arreglo sin el elemento eliminado
    return data.length !== filtered.length;            // Si los tamaños difieren, significa que sí se eliminó algo → retorna true
  }                                                    // Si son iguales, el id no existía → retorna false
}