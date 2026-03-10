// Importa el tipo Usuario (la entidad/modelo de datos)
import type { Usuario } from "../../types";

// Importa la interfaz que define el contrato que esta clase debe cumplir
import type { UsuarioRepository } from "../../types/repositories";

// Importa las funciones utilitarias para interactuar con localStorage
import { getFromLocalStorage, setToLocalStorage, generateId } from "./LocalStorageHelper";

// Declara la clase que implementa el repositorio de Usuario.
// "implements UsuarioRepository<Usuario>" obliga a que la clase
// tenga todos los métodos definidos en esa interfaz
export class LocalStorageUsuarioRepository implements UsuarioRepository<Usuario> {

  // Clave privada usada para identificar los datos de usuarios en localStorage
  private key = "usuarios";

  // Obtiene todos los usuarios almacenados en localStorage
  async getAll(): Promise<Usuario[]> {
    return getFromLocalStorage<Usuario>(this.key);  // Llama al helper con la clave 'usuarios'
  }

  // Busca un usuario por su ID
  async getById(id: string): Promise<Usuario | undefined> {
    const usuarios = await this.getAll();           // Carga todos los usuarios
    return usuarios.find(u => u.id === id);         // Retorna el primero que coincida, o undefined
  }

  // Busca un usuario por su email. Método específico de UsuarioRepository,
  // no existe en los demás repositorios porque solo Usuario tiene email único
  async getByEmail(email: string): Promise<Usuario | undefined> {
    const usuarios = await this.getAll();
    return usuarios.find(u => u.email === email);   // Retorna el usuario con ese email, o undefined
  }

  // Crea un nuevo usuario. Recibe el objeto sin 'id' porque lo genera aquí
  async create(item: Omit<Usuario, "id">): Promise<Usuario> {
    const usuarios = await this.getAll();                     // Carga los usuarios existentes
    const nuevo: Usuario = { ...item, id: generateId() };    // Combina el item con un id nuevo generado
    usuarios.push(nuevo);                                     // Añade el nuevo usuario al arreglo
    setToLocalStorage(this.key, usuarios);                    // Persiste el arreglo actualizado
    return nuevo;                                             // Devuelve el usuario creado con su id
  }

  // Actualiza parcialmente un usuario existente por su ID
  async update(id: string, item: Partial<Usuario>): Promise<Usuario | undefined> {
    const usuarios = await this.getAll();
    const index = usuarios.findIndex(u => u.id === id);  // Busca la posición del usuario en el arreglo
    if (index === -1) return undefined;                   // Si no existe, retorna undefined
    usuarios[index] = { ...usuarios[index], ...item };    // Sobreescribe solo los campos recibidos, mantiene el resto
    setToLocalStorage(this.key, usuarios);                // Persiste el arreglo con el usuario actualizado
    return usuarios[index];                               // Devuelve el usuario ya actualizado
  }

  // Elimina un usuario por su ID
  async delete(id: string): Promise<boolean> {
    const usuarios = await this.getAll();
    const filtered = usuarios.filter(u => u.id !== id);  // Crea un arreglo con todos excepto el de ese id
    setToLocalStorage(this.key, filtered);                // Persiste el arreglo sin el usuario eliminado
    return usuarios.length !== filtered.length;           // true si se eliminó algo, false si el id no existía
  }
}