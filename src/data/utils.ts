import { modulosMock, mockUsuarios, mockTareas, mockModuloEstudiante } from './mockData';

export function leerDatos(key: string): any[] {
  const datos = localStorage.getItem(key);
  return datos ? JSON.parse(datos) : [];
}

export function guardarDatos(key: string, datos: any[]): void {
  localStorage.setItem(key, JSON.stringify(datos));
}

export function generarId(): string {
  return Math.random().toString(36).substr(2, 9);
}

export function inicializarDatos(): void {
  if (!localStorage.getItem('usuarios')) {
    guardarDatos('usuarios', mockUsuarios);
  }

  if (!localStorage.getItem('modulos')) {
    const listaModulos = Object.values(modulosMock).flat();
    guardarDatos('modulos', listaModulos);
  }

  if (!localStorage.getItem('tareas')) {
    guardarDatos('tareas', mockTareas);
  }

  if (!localStorage.getItem('modulosEstudiantes')) {
    guardarDatos('modulosEstudiantes', mockModuloEstudiante);
  }
}