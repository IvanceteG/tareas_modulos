// Importa el tipo Modulo (la entidad/modelo de datos)
import type { Modulo } from '../../types';

// Importa la interfaz que define el contrato que esta clase debe cumplir
import type { ModuloRepository } from '../../types/repositories';

// Importa las funciones utilitarias para interactuar con localStorage
import { getFromLocalStorage, setToLocalStorage, generateId } from './LocalStorageHelper';

// Declara la clase que implementa el repositorio de Modulo.
// "implements ModuloRepository<Modulo>" obliga a que la clase
// tenga todos los métodos definidos en esa interfaz
export class LocalStorageModuloRepository implements ModuloRepository<Modulo> {

  // Clave privada usada para identificar los datos de módulos en localStorage
  private key = 'modulos';

  // Obtiene todos los módulos almacenados en localStorage
  async getAll(): Promise<Modulo[]> {
    return getFromLocalStorage<Modulo>(this.key); // Llama al helper con la clave 'modulos'
  }

  // Busca un módulo por su ID
  async getById(id: string): Promise<Modulo | undefined> {
    const modulos = await this.getAll();          // Carga todos los módulos
    return modulos.find(m => m.id === id);        // Retorna el primero que coincida, o undefined
  }

  // Crea un nuevo módulo. Recibe el objeto sin 'id' porque lo genera aquí
  async create(item: Omit<Modulo, 'id'>): Promise<Modulo> {
    const modulos = await this.getAll();                    // Carga los módulos existentes
    const nuevo: Modulo = { ...item, id: generateId() };   // Combina el item con un id nuevo generado
    modulos.push(nuevo);                                    // Añade el nuevo módulo al arreglo
    setToLocalStorage(this.key, modulos);                   // Persiste el arreglo actualizado
    return nuevo;                                           // Devuelve el módulo creado con su id
  }

  // Actualiza parcialmente un módulo existente por su ID
  async update(id: string, item: Partial<Modulo>): Promise<Modulo | undefined> {
    const modulos = await this.getAll();
    const index = modulos.findIndex(m => m.id === id);  // Busca la posición del módulo en el arreglo
    if (index === -1) return undefined;                  // Si no existe, retorna undefined
    modulos[index] = { ...modulos[index], ...item };     // Sobreescribe solo los campos recibidos, mantiene el resto
    setToLocalStorage(this.key, modulos);                // Persiste el arreglo con el módulo actualizado
    return modulos[index];                               // Devuelve el módulo ya actualizado
  }

  // Elimina un módulo por su ID
  async delete(id: string): Promise<boolean> {
    const modulos = await this.getAll();
    const filtered = modulos.filter(m => m.id !== id);  // Crea un arreglo con todos excepto el que tenga ese id
    setToLocalStorage(this.key, filtered);               // Persiste el arreglo sin el módulo eliminado
    return modulos.length !== filtered.length;           // true si se eliminó algo, false si el id no existía
  }
}