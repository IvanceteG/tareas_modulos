import type { Modulo } from '../../types';
import type { ModuloRepository } from '../../types/repositories';
import { getFromLocalStorage, setToLocalStorage, generateId } from './LocalStorageHelper';

export class LocalStorageModuloRepository implements ModuloRepository<Modulo> {
  private key = 'modulos';

  async getAll(): Promise<Modulo[]> {
    return getFromLocalStorage<Modulo>(this.key);
  }

  async getById(id: string): Promise<Modulo | undefined> {
    const modulos = await this.getAll();
    return modulos.find(m => m.id === id);
  }

  async create(item: Omit<Modulo, 'id'>): Promise<Modulo> {
    const modulos = await this.getAll();
    const nuevo: Modulo = { ...item, id: generateId() };
    modulos.push(nuevo);
    setToLocalStorage(this.key, modulos);
    return nuevo;
  }

  async update(id: string, item: Partial<Modulo>): Promise<Modulo | undefined> {
    const modulos = await this.getAll();
    const index = modulos.findIndex(m => m.id === id);
    if (index === -1) return undefined;
    modulos[index] = { ...modulos[index], ...item };
    setToLocalStorage(this.key, modulos);
    return modulos[index];
  }

  async delete(id: string): Promise<boolean> {
    const modulos = await this.getAll();
    const filtered = modulos.filter(m => m.id !== id);
    setToLocalStorage(this.key, filtered);
    return modulos.length !== filtered.length;
  }
}