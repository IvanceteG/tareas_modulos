// @ts-nocheck
import { api } from '../apiClient';

// Convierte una tarea del formato de la API (snake_case) al formato interno (camelCase)
function mapearDesdeAPI(t) {
  return {
    id:               t.id,
    moduloId:         t.modulo_id,
    estudianteId:     t.estudiante_id,
    titulo:           t.titulo,
    descripcion:      t.descripcion,
    fechaCreacion:    t.fecha_creacion,
    // Si la API devuelve null lo convierte a undefined (más limpio en TypeScript)
    fechaVencimiento: t.fecha_vencimiento ?? undefined,
    estado:           t.estado,
    // Si no hay nota devuelve undefined en lugar de null
    nota:             t.nota ?? undefined,
  };
}

// Repositorio que gestiona todas las operaciones CRUD de tareas contra la API
export class ApiTareaRepository {

  // Devuelve todas las tareas (sin filtro)
  async getAll() {
    const data = await api.get('/tareas');
    return data.map(mapearDesdeAPI);
  }

  // Devuelve una tarea por su ID o undefined si no existe
  async getById(id) {
    try {
      const data = await api.get(`/tareas/${id}`);
      return mapearDesdeAPI(data);
    } catch {
      // Si la API lanza error devuelve undefined en lugar de romper
      return undefined;
    }
  }

  // Devuelve todas las tareas que pertenecen a un módulo concreto
  async getByModuloId(moduloId) {
    const data = await api.get(`/tareas/modulo/${moduloId}`);
    return data.map(mapearDesdeAPI);
  }

  // Devuelve todas las tareas asignadas a un estudiante concreto
  async getByEstudianteId(estudianteId) {
    const data = await api.get(`/tareas/estudiante/${estudianteId}`);
    return data.map(mapearDesdeAPI);
  }

  // Crea una nueva tarea y la devuelve ya mapeada
  async create(item) {
    const data = await api.post('/tareas', {
      // Convierte camelCase a snake_case para enviar a la API
      modulo_id:         item.moduloId,
      estudiante_id:     item.estudianteId,
      titulo:            item.titulo,
      descripcion:       item.descripcion,
      // Si no hay fecha de vencimiento envía null (la API acepta null)
      fecha_vencimiento: item.fechaVencimiento ?? null,
      estado:            item.estado,
      // Si no hay nota envía null
      nota:              item.nota ?? null,
    });
    return mapearDesdeAPI(data);
  }

  // Actualiza solo los campos que se hayan pasado (actualización parcial)
  async update(id, item) {
    const body = {};
    // Solo incluye en el body los campos que no sean undefined
    if (item.titulo           !== undefined) body.titulo            = item.titulo;
    if (item.descripcion      !== undefined) body.descripcion       = item.descripcion;
    if (item.estado           !== undefined) body.estado            = item.estado;
    // Para nota y fechaVencimiento, si son undefined no se incluyen; si son null se envían null (borrar el valor)
    if (item.nota             !== undefined) body.nota              = item.nota ?? null;
    if (item.fechaVencimiento !== undefined) body.fecha_vencimiento = item.fechaVencimiento ?? null;
    const data = await api.put(`/tareas/${id}`, body);
    return mapearDesdeAPI(data);
  }

  // Elimina una tarea por su ID
  async delete(id) {
    await api.delete(`/tareas/${id}`);
    return true;
  }
}
