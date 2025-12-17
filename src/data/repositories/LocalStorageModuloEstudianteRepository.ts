import type { ModuloEstudiante } from '../../types';
import type { ModuloEstudianteRepository } from '../../types/repositories';
import { getFromLocalStorage, setToLocalStorage, generateId } from './LocalStorageHelper';

export class LocalStorageModuloEstudianteRepository implements ModuloEstudianteRepository<ModuloEstudiante> {
  private key = 'modulosEstudiantes';

  async getAll(): Promise<ModuloEstudiante[]> {
    return getFromLocalStorage<ModuloEstudiante>(this.key);
  }

  async getById(id: string): Promise<ModuloEstudiante | undefined> {
    const data = await this.getAll();
    return data.find(d => d.id === id);
  }

  async getByEstudianteId(estudianteId: string): Promise<ModuloEstudiante[]> {
    const data = await this.getAll();
    return data.filter(d => d.estudianteId === estudianteId);
  }

  async getByModuloId(moduloId: string): Promise<ModuloEstudiante[]> {
    const data = await this.getAll();
    return data.filter(d => d.moduloId === moduloId);
  }

  async create(item: Omit<ModuloEstudiante, 'id'>): Promise<ModuloEstudiante> {
    const data = await this.getAll();
    const nuevo: ModuloEstudiante = { ...item, id: generateId() };
    data.push(nuevo);
    setToLocalStorage(this.key, data);
    return nuevo;
  }

  async update(id: string, item: Partial<ModuloEstudiante>): Promise<ModuloEstudiante | undefined> {
    const data = await this.getAll();
    const index = data.findIndex(d => d.id === id);
    if (index === -1) return undefined;
    data[index] = { ...data[index], ...item };
    setToLocalStorage(this.key, data);
    return data[index];
  }

  async delete(id: string): Promise<boolean> {
    const data = await this.getAll();
    const filtered = data.filter(d => d.id !== id);
    setToLocalStorage(this.key, filtered);
    return data.length !== filtered.length;
  }
}
