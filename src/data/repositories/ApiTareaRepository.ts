// @ts-nocheck

import { api } from '../apiClient';

function mapearDesdeAPI(t) {
  return {
    id:               t.id,
    moduloId:         t.modulo_id,
    estudianteId:     t.estudiante_id,
    titulo:           t.titulo,
    descripcion:      t.descripcion,
    fechaCreacion:    t.fecha_creacion,
    fechaVencimiento: t.fecha_vencimiento ?? undefined,
    estado:           t.estado,
    nota:             t.nota ?? undefined,
  };
}

export class ApiTareaRepository {

  async getAll() {
    const data = await api.get('/tareas');
    return data.map(mapearDesdeAPI);
  }

  async getById(id) {
    try {
      const data = await api.get(`/tareas/${id}`);
      return mapearDesdeAPI(data);
    } catch {
      return undefined;
    }
  }

  async getByModuloId(moduloId) {
    const data = await api.get(`/tareas/modulo/${moduloId}`);
    return data.map(mapearDesdeAPI);
  }

  async getByEstudianteId(estudianteId) {
    const data = await api.get(`/tareas/estudiante/${estudianteId}`);
    return data.map(mapearDesdeAPI);
  }

  async create(item) {
    const data = await api.post('/tareas', {
      modulo_id:         item.moduloId,
      estudiante_id:     item.estudianteId,
      titulo:            item.titulo,
      descripcion:       item.descripcion,
      fecha_vencimiento: item.fechaVencimiento ?? null,
      estado:            item.estado,
      nota:              item.nota ?? null,
    });
    return mapearDesdeAPI(data);
  }

  async update(id, item) {
    const body = {};
    if (item.titulo           !== undefined) body.titulo            = item.titulo;
    if (item.descripcion      !== undefined) body.descripcion       = item.descripcion;
    if (item.estado           !== undefined) body.estado            = item.estado;
    if (item.nota             !== undefined) body.nota              = item.nota ?? null;
    if (item.fechaVencimiento !== undefined) body.fecha_vencimiento = item.fechaVencimiento ?? null;
    const data = await api.put(`/tareas/${id}`, body);
    return mapearDesdeAPI(data);
  }

  async delete(id) {
    await api.delete(`/tareas/${id}`);
    return true;
  }
}
