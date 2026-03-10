import { createContext, useContext } from "react";

// Define y exporta un tipo que limita los roles posibles a solo dos valores.
// Usar un tipo union en vez de string evita errores como escribir "admin" mal escrito
export type UserRole = "estudiante" | "admin";

// Define la estructura de datos del usuario autenticado.
// Esta interfaz garantiza que todo usuario tenga exactamente estos campos
export interface User {
  id: string;       // Identificador único del usuario
  name: string;     // Nombre para mostrar en la interfaz
  email: string;    // Email usado para autenticarse
  role: UserRole;   // Rol que determina los permisos y vistas accesibles
}

// Define la estructura completa del contexto de autenticación.
// Todo lo que los componentes podrán leer o invocar relacionado con auth
export interface AuthContextType {
  user: User | null;                                          // Usuario actual, o null si no hay sesión activa
  login: (email: string, password: string) => Promise<void>; // Función async para iniciar sesión. Promise<void> porque no retorna valor, solo puede lanzar error
  logout: () => void;                                        // Función para cerrar sesión. void porque no retorna nada
  isAuthenticated: boolean;                                  // true si hay un usuario con sesión activa, false si no
  isLoading: boolean;                                        // true mientras se procesa el login (útil para mostrar spinners)
  error: string | null;                                      // Mensaje de error si el login falla, o null si todo va bien
}

// Crea el contexto de autenticación con undefined como valor por defecto.
// undefined indica que aún no ha sido provisto por ningún AuthProvider.
// El tipo genérico <AuthContextType | undefined> refleja ambos estados posibles
export const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Hook personalizado que encapsula el acceso al contexto de autenticación.
// Exportarlo como función permite usarlo en cualquier componente con una sola línea: const { user } = useAuth()
export function useAuth() {
  const context = useContext(AuthContext); // Intenta leer el valor actual del contexto

  // Protección: si context es undefined significa que useAuth se llamó
  // fuera del árbol de componentes donde AuthProvider está montado.
  // Lanzar un error aquí da un mensaje claro en lugar de fallar silenciosamente
  if (!context) {
    throw new Error(
      "useAuth debe usarse dentro de un componente envuelto por <AuthProvider>"
    );
  }

  // Si el contexto existe, lo retorna para que el componente acceda
  // a user, login, logout, isAuthenticated, isLoading y error
  return context;
}