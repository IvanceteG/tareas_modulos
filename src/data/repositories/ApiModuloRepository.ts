// @ts-nocheck
import { api } from '../apiClient';

function mapearDesdeAPI(m) {
  return {
    id:             m.id,
    nombre:         m.nombre,
    curso:          m.curso,
    cicloFormativo: m.ciclo_formativo,
  };
}

export class ApiModuloRepository {

  // ciclo es opcional: si se pasa filtra por ciclo, si no devuelve todos
  async getAll(ciclo) {
    const endpoint = ciclo ? `/modulos?ciclo=${ciclo}` : '/modulos';
    const data = await api.get(endpoint);
    return data.map(mapearDesdeAPI);
  }

  async getById(id) {
    try {
      const data = await api.get(`/modulos/${id}`);
      return mapearDesdeAPI(data);
    } catch {
      return undefined;
    }
  }

  async create(item) {
    const data = await api.post('/modulos', {
      nombre:          item.nombre,
      curso:           item.curso,
      ciclo_formativo: item.cicloFormativo,
    });
    return mapearDesdeAPI(data);
  }

  async update(id, item) {
    const body = {};
    if (item.nombre         !== undefined) body.nombre          = item.nombre;
    if (item.curso          !== undefined) body.curso           = item.curso;
    if (item.cicloFormativo !== undefined) body.ciclo_formativo = item.cicloFormativo;
    const data = await api.put(`/modulos/${id}`, body);
    return mapearDesdeAPI(data);
  }

  async delete(id) {
    await api.delete(`/modulos/${id}`);
    return true;
  }
}
