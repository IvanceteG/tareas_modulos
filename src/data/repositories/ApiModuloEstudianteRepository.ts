// @ts-nocheck
import { api } from '../apiClient';

function mapearDesdeAPI(me) {
  return {
    id:           me.id,
    moduloId:     me.modulo_id,
    estudianteId: me.estudiante_id,
    estado:       me.estado,
    notas: {
      trimestre1:     me.nota_trimestre1     ?? undefined,
      trimestre2:     me.nota_trimestre2     ?? undefined,
      trimestre3:     me.nota_trimestre3     ?? undefined,
      ordinaria:      me.nota_ordinaria      ?? undefined,
      extraordinaria: me.nota_extraordinaria ?? undefined,
    },
  };
}

function notasParaAPI(notas) {
  return {
    nota_trimestre1:     notas.trimestre1     ?? null,
    nota_trimestre2:     notas.trimestre2     ?? null,
    nota_trimestre3:     notas.trimestre3     ?? null,
    nota_ordinaria:      notas.ordinaria      ?? null,
    nota_extraordinaria: notas.extraordinaria ?? null,
  };
}

export class ApiModuloEstudianteRepository {

  async getAll() {
    const data = await api.get('/modulos-estudiantes');
    return data.map(mapearDesdeAPI);
  }

  async getById(id) {
    try {
      const data = await api.get(`/modulos-estudiantes/${id}`);
      return mapearDesdeAPI(data);
    } catch {
      return undefined;
    }
  }

  async getByEstudianteId(estudianteId) {
    const data = await api.get(`/modulos-estudiantes/estudiante/${estudianteId}`);
    return data.map(mapearDesdeAPI);
  }

  async getByModuloId(moduloId) {
    const data = await api.get(`/modulos-estudiantes/modulo/${moduloId}`);
    return data.map(mapearDesdeAPI);
  }

  async create(item) {
    const data = await api.post('/modulos-estudiantes', {
      modulo_id:     item.moduloId,
      estudiante_id: item.estudianteId,
      estado:        item.estado,
      ...notasParaAPI(item.notas),
    });
    return mapearDesdeAPI(data);
  }

  async update(id, item) {
    const body = {};
    if (item.estado !== undefined) body.estado = item.estado;
    if (item.notas  !== undefined) Object.assign(body, notasParaAPI(item.notas));
    const data = await api.put(`/modulos-estudiantes/${id}`, body);
    return mapearDesdeAPI(data);
  }

  async delete(id) {
    await api.delete(`/modulos-estudiantes/${id}`);
    return true;
  }
}
