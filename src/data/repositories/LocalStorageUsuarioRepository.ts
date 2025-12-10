import type { Usuario } from '../../types';
import type { UsuarioRepository } from '../../types/repositories';
import { getFromLocalStorage, setToLocalStorage, generateId } from './LocalStorageHelper';

export class LocalStorageUsuarioRepository implements UsuarioRepository<Usuario> {
  private key = 'usuarios';

  async getAll(): Promise<Usuario[]> {
    return getFromLocalStorage<Usuario>(this.key);
  }

  async getById(id: string): Promise<Usuario | undefined> {
    const usuarios = await this.getAll();
    return usuarios.find(u => u.id === id);
  }

  async getByEmail(email: string): Promise<Usuario | undefined> {
    const usuarios = await this.getAll();
    return usuarios.find(u => u.email === email);
  }

  async create(item: Omit<Usuario, 'id'>): Promise<Usuario> {
    const usuarios = await this.getAll();
    const nuevo: Usuario = { ...item, id: generateId() };
    usuarios.push(nuevo);
    setToLocalStorage(this.key, usuarios);
    return nuevo;
  }

  async update(id: string, item: Partial<Usuario>): Promise<Usuario | undefined> {
    const usuarios = await this.getAll();
    const index = usuarios.findIndex(u => u.id === id);
    if (index === -1) return undefined;
    usuarios[index] = { ...usuarios[index], ...item };
    setToLocalStorage(this.key, usuarios);
    return usuarios[index];
  }

  async delete(id: string): Promise<boolean> {
    const usuarios = await this.getAll();
    const filtered = usuarios.filter(u => u.id !== id);
    setToLocalStorage(this.key, filtered);
    return usuarios.length !== filtered.length;
  }
}