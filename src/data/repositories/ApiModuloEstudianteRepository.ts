// @ts-nocheck
import { api } from '../apiClient';

// Convierte una relación módulo-estudiante del formato API (snake_case) al formato interno (camelCase)
function mapearDesdeAPI(me) {
  return {
    id:           me.id,
    moduloId:     me.modulo_id,
    estudianteId: me.estudiante_id,
    estado:       me.estado,
    // Agrupa todas las notas en un objeto, convirtiendo null a undefined
    notas: {
      trimestre1:     me.nota_trimestre1     ?? undefined,
      trimestre2:     me.nota_trimestre2     ?? undefined,
      trimestre3:     me.nota_trimestre3     ?? undefined,
      ordinaria:      me.nota_ordinaria      ?? undefined,
      extraordinaria: me.nota_extraordinaria ?? undefined,
    },
  };
}

// Convierte el objeto de notas del formato interno al formato que espera la API
// Transforma undefined a null porque la API acepta null para borrar valores
function notasParaAPI(notas) {
  return {
    nota_trimestre1:     notas.trimestre1     ?? null,
    nota_trimestre2:     notas.trimestre2     ?? null,
    nota_trimestre3:     notas.trimestre3     ?? null,
    nota_ordinaria:      notas.ordinaria      ?? null,
    nota_extraordinaria: notas.extraordinaria ?? null,
  };
}

// Repositorio que gestiona las operaciones CRUD de la relación módulo-estudiante
export class ApiModuloEstudianteRepository {

  // Devuelve todas las relaciones módulo-estudiante (sin filtro)
  async getAll() {
    const data = await api.get('/modulos-estudiantes');
    return data.map(mapearDesdeAPI);
  }

  // Devuelve una relación por su ID o undefined si no existe
  async getById(id) {
    try {
      const data = await api.get(`/modulos-estudiantes/${id}`);
      return mapearDesdeAPI(data);
    } catch {
      // Si la API lanza error devuelve undefined en lugar de romper
      return undefined;
    }
  }

  // Devuelve todas las relaciones de un estudiante concreto (sus módulos)
  async getByEstudianteId(estudianteId) {
    const data = await api.get(`/modulos-estudiantes/estudiante/${estudianteId}`);
    return data.map(mapearDesdeAPI);
  }

  // Devuelve todas las relaciones de un módulo concreto (sus estudiantes)
  async getByModuloId(moduloId) {
    const data = await api.get(`/modulos-estudiantes/modulo/${moduloId}`);
    return data.map(mapearDesdeAPI);
  }

  // Crea una nueva relación módulo-estudiante (asigna un módulo a un estudiante)
  async create(item) {
    const data = await api.post('/modulos-estudiantes', {
      modulo_id:     item.moduloId,
      estudiante_id: item.estudianteId,
      estado:        item.estado,
      // Expande las notas al formato de la API con spread operator
      ...notasParaAPI(item.notas),
    });
    return mapearDesdeAPI(data);
  }

  // Actualiza solo los campos que se hayan pasado (estado y/o notas)
  async update(id, item) {
    const body = {};
    // Solo incluye estado si se ha pasado
    if (item.estado !== undefined) body.estado = item.estado;
    // Si se pasan notas, las convierte al formato de la API y las mezcla en el body
    if (item.notas  !== undefined) Object.assign(body, notasParaAPI(item.notas));
    const data = await api.put(`/modulos-estudiantes/${id}`, body);
    return mapearDesdeAPI(data);
  }

  // Elimina una relación módulo-estudiante por su ID
  async delete(id) {
    await api.delete(`/modulos-estudiantes/${id}`);
    return true;
  }
}
