// Importa los datos de prueba (mock) desde el archivo mockData.
// Estos datos simulan una base de datos inicial para desarrollo/testing
import { modulosMock, mockUsuarios, mockTareas, mockModuloEstudiante } from './mockData';

// Lee y devuelve los datos almacenados bajo una clave en localStorage.
// Usa 'any[]' porque es una función genérica que no conoce el tipo de dato.
// (Equivalente a getFromLocalStorage del LocalStorageHelper, pero sin genéricos)
export function leerDatos(key: string): any[] {
  const datos = localStorage.getItem(key);          // Intenta obtener el string guardado bajo esa clave
  return datos ? JSON.parse(datos) : [];            // Si existe lo convierte a objeto JS, si no devuelve []
}

// Guarda un arreglo de datos en localStorage bajo una clave concreta.
// Retorna void porque solo realiza una acción, no necesita devolver nada
export function guardarDatos(key: string, datos: any[]): void {
  localStorage.setItem(key, JSON.stringify(datos)); // Convierte el arreglo a string JSON y lo guarda
}

// Genera un ID único aleatorio en formato string.
// (Idéntica a generateId() del LocalStorageHelper)
export function generarId(): string {
  return Math.random().toString(36).substr(2, 9);   // Número aleatorio en base 36, recortado a 9 caracteres
}

// Inicializa localStorage con datos mock si aún no existen.
// Se llama una sola vez al arrancar la app para asegurar que
// siempre haya datos disponibles desde el primer uso
export function inicializarDatos(): void {

  // Solo carga los usuarios mock si la clave 'usuarios' no existe todavía en localStorage.
  // El if evita sobreescribir datos reales que el usuario ya haya creado
  if (!localStorage.getItem('usuarios')) {
    guardarDatos('usuarios', mockUsuarios);
  }

  // Solo carga los módulos mock si la clave 'modulos' no existe todavía.
  // modulosMock es un objeto con arreglos anidados por ciclo, por eso se usa:
  // Object.values() → extrae los arreglos de cada ciclo como un arreglo de arreglos
  // .flat()         → aplana el arreglo de arreglos en un único arreglo plano
  if (!localStorage.getItem('modulos')) {
    const listaModulos = Object.values(modulosMock).flat();
    guardarDatos('modulos', listaModulos);
  }

  // Solo carga las tareas mock si la clave 'tareas' no existe todavía
  if (!localStorage.getItem('tareas')) {
    guardarDatos('tareas', mockTareas);
  }

  // Solo carga las relaciones módulo-estudiante mock si la clave no existe todavía
  if (!localStorage.getItem('modulosEstudiantes')) {
    guardarDatos('modulosEstudiantes', mockModuloEstudiante);
  }
}