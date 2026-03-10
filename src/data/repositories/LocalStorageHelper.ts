// Función genérica que recupera datos del localStorage del navegador.
// <T> permite indicar qué tipo de datos se esperan al llamar la función,
// por ejemplo: getFromLocalStorage<Usuario>('usuarios')
export function getFromLocalStorage<T>(key: string): T[] {

  // Intenta obtener el valor almacenado bajo la clave 'key'.
  // localStorage.getItem devuelve un string o null si no existe
  const data = localStorage.getItem(key);

  // Si data no es null (hay datos guardados), lo convierte de string JSON a objeto JS con JSON.parse.
  // Si data es null (no hay nada guardado), devuelve un arreglo vacío []
  return data ? JSON.parse(data) : [];
}

// Función genérica que guarda un arreglo de datos en el localStorage.
// Retorna void porque solo realiza una acción, no necesita devolver nada
export function setToLocalStorage<T>(key: string, data: T[]): void {

  // Convierte el arreglo 'data' a string JSON con JSON.stringify,
  // ya que localStorage solo puede almacenar strings.
  // Lo guarda bajo la clave 'key'
  localStorage.setItem(key, JSON.stringify(data));
}

// Función que genera un ID único aleatorio en formato string
export function generateId(): string {

  // Math.random() genera un número decimal aleatorio entre 0 y 1.
  // .toString(36) lo convierte a base 36 (usa dígitos 0-9 y letras a-z),
  // produciendo algo como "0.4fzyo82mvyr".
  // .substr(2, 9) elimina el "0." del inicio y toma solo 9 caracteres,
  // resultando en un ID como "4fzyo82mv"
  return Math.random().toString(36).substr(2, 9);
}