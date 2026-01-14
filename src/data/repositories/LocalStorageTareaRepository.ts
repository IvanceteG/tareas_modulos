import type { Tarea } from '../../types';
import type { TareaRepository } from '../../types/repositories';
import { getFromLocalStorage, setToLocalStorage, generateId } from './LocalStorageHelper';

export class LocalStorageTareaRepository implements TareaRepository<Tarea> {
  private key = 'tareas';

  async getAll(): Promise<Tarea[]> {
    return getFromLocalStorage<Tarea>(this.key);
  }

  async getById(id: string): Promise<Tarea | undefined> {
    const tareas = await this.getAll();
    return tareas.find(t => t.id === id);
  }

  async getByModuloId(moduloId: string): Promise<Tarea[]> {
    const tareas = await this.getAll();
    return tareas.filter(t => t.moduloId === moduloId);
  }

  async getByEstudianteId(estudianteId: string): Promise<Tarea[]> {
    const tareas = await this.getAll();
    return tareas.filter(t => t.estudianteId === estudianteId);
  }

  async create(item: Omit<Tarea, 'id'>): Promise<Tarea> {
    const tareas = await this.getAll();
    const nuevo: Tarea = { ...item, id: generateId() };
    tareas.push(nuevo);
    setToLocalStorage(this.key, tareas);
    return nuevo;
  }

  async update(id: string, item: Partial<Tarea>): Promise<Tarea | undefined> {
    const tareas = await this.getAll();
    const index = tareas.findIndex(t => t.id === id);
    if (index === -1) return undefined;
    tareas[index] = { ...tareas[index], ...item };
    setToLocalStorage(this.key, tareas);
    return tareas[index];
  }

  async delete(id: string): Promise<boolean> {
    const tareas = await this.getAll();
    const filtered = tareas.filter(t => t.id !== id);
    setToLocalStorage(this.key, filtered);
    return tareas.length !== filtered.length;
  }
}