// Importa el tipo Tarea (la entidad/modelo de datos)
import type { Tarea } from '../../types';

// Importa la interfaz que define el contrato que esta clase debe cumplir
import type { TareaRepository } from '../../types/repositories';

// Importa las funciones utilitarias para interactuar con localStorage
import { getFromLocalStorage, setToLocalStorage, generateId } from './LocalStorageHelper';

// Declara la clase que implementa el repositorio de Tarea.
// "implements TareaRepository<Tarea>" obliga a que la clase
// tenga todos los métodos definidos en esa interfaz
export class LocalStorageTareaRepository implements TareaRepository<Tarea> {

  // Clave privada usada para identificar los datos de tareas en localStorage
  private key = 'tareas';

  // Obtiene todas las tareas almacenadas en localStorage
  async getAll(): Promise<Tarea[]> {
    return getFromLocalStorage<Tarea>(this.key);  // Llama al helper con la clave 'tareas'
  }

  // Busca una tarea por su ID
  async getById(id: string): Promise<Tarea | undefined> {
    const tareas = await this.getAll();           // Carga todas las tareas
    return tareas.find(t => t.id === id);         // Retorna la primera que coincida, o undefined
  }

  // Busca todas las tareas que pertenecen a un módulo concreto
  async getByModuloId(moduloId: string): Promise<Tarea[]> {
    const tareas = await this.getAll();
    return tareas.filter(t => t.moduloId === moduloId);       // Filtra las que tengan ese moduloId
  }

  // Busca todas las tareas asignadas a un estudiante concreto
  async getByEstudianteId(estudianteId: string): Promise<Tarea[]> {
    const tareas = await this.getAll();
    return tareas.filter(t => t.estudianteId === estudianteId); // Filtra las que tengan ese estudianteId
  }

  // Crea una nueva tarea. Recibe el objeto sin 'id' porque lo genera aquí
  async create(item: Omit<Tarea, 'id'>): Promise<Tarea> {
    const tareas = await this.getAll();                   // Carga las tareas existentes
    const nuevo: Tarea = { ...item, id: generateId() };  // Combina el item con un id nuevo generado
    tareas.push(nuevo);                                   // Añade la nueva tarea al arreglo
    setToLocalStorage(this.key, tareas);                  // Persiste el arreglo actualizado
    return nuevo;                                         // Devuelve la tarea creada con su id
  }

  // Actualiza parcialmente una tarea existente por su ID
  async update(id: string, item: Partial<Tarea>): Promise<Tarea | undefined> {
    const tareas = await this.getAll();
    const index = tareas.findIndex(t => t.id === id);  // Busca la posición de la tarea en el arreglo
    if (index === -1) return undefined;                 // Si no existe, retorna undefined
    tareas[index] = { ...tareas[index], ...item };      // Sobreescribe solo los campos recibidos, mantiene el resto
    setToLocalStorage(this.key, tareas);                // Persiste el arreglo con la tarea actualizada
    return tareas[index];                               // Devuelve la tarea ya actualizada
  }

  // Elimina una tarea por su ID
  async delete(id: string): Promise<boolean> {
    const tareas = await this.getAll();
    const filtered = tareas.filter(t => t.id !== id);  // Crea un arreglo con todas excepto la de ese id
    setToLocalStorage(this.key, filtered);              // Persiste el arreglo sin la tarea eliminada
    return tareas.length !== filtered.length;           // true si se eliminó algo, false si el id no existía
  }
}