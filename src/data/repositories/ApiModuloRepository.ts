// @ts-nocheck
import { api } from '../apiClient';

// Convierte un módulo del formato de la API (snake_case) al formato interno (camelCase)
function mapearDesdeAPI(m) {
  return {
    id:             m.id,
    nombre:         m.nombre,
    curso:          m.curso,
    // La API devuelve ciclo_formativo, el frontend usa cicloFormativo
    cicloFormativo: m.ciclo_formativo,
  };
}

// Repositorio que gestiona todas las operaciones CRUD de módulos contra la API
export class ApiModuloRepository {

  // ciclo es opcional: si se pasa filtra por ciclo, si no devuelve todos
  async getAll(ciclo) {
    const endpoint = ciclo ? `/modulos?ciclo=${ciclo}` : '/modulos';
    const data = await api.get(endpoint);
    // Mapea cada módulo al formato interno antes de devolverlo
    return data.map(mapearDesdeAPI);
  }

  // Devuelve un módulo por su ID o undefined si no existe
  async getById(id) {
    try {
      const data = await api.get(`/modulos/${id}`);
      return mapearDesdeAPI(data);
    } catch {
      // Si la API lanza error (404, etc.) devuelve undefined en lugar de romper
      return undefined;
    }
  }

  // Crea un nuevo módulo y lo devuelve ya mapeado
  async create(item) {
    const data = await api.post('/modulos', {
      nombre:          item.nombre,
      curso:           item.curso,
      // Convierte camelCase a snake_case para enviar a la API
      ciclo_formativo: item.cicloFormativo,
    });
    return mapearDesdeAPI(data);
  }

  // Actualiza solo los campos que se hayan pasado (actualización parcial)
  async update(id, item) {
    const body = {};
    // Solo incluye en el body los campos que no sean undefined
    if (item.nombre         !== undefined) body.nombre          = item.nombre;
    if (item.curso          !== undefined) body.curso           = item.curso;
    if (item.cicloFormativo !== undefined) body.ciclo_formativo = item.cicloFormativo;
    const data = await api.put(`/modulos/${id}`, body);
    return mapearDesdeAPI(data);
  }

  // Elimina un módulo por su ID. La API borra en cascada sus relaciones y tareas
  async delete(id) {
    await api.delete(`/modulos/${id}`);
    return true;
  }
}
