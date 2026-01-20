import { createContext, useContext } from "react";

// Definimos los roles que puede tener un usuario
export type UserRole = "estudiante" | "admin";

// Estructura de datos del usuario autenticado
interface User {
  id: string;
  name: string;
  email: string; // Email del usuario
  role: UserRole; // Rol: estudiante o admin
}

// Estructura del contexto que compartiremos en toda la app
interface AuthContextType {
  user: User | null; // Usuario actual (null si no está autenticado)
  login: (email: string, password: string, role: UserRole) => void; // Iniciar sesión
  logout: () => void; // Cerrar sesión
  isLoading: boolean; // Estado de carga durante autenticación
}

// Creamos el contexto con undefined por defecto
export const AuthContext = createContext<AuthContextType | undefined>(undefined);


// HOOK - Para usar el contexto en componentes

export function useAuth() {
  // Obtenemos el contexto
  const context = useContext(AuthContext);

  // Si no existe, el componente no está dentro del Provider
  if (!context) {
    throw new Error(
      "useAuth debe usarse dentro de un componente envuelto por <AuthProvider>"
    );
  }

  // Retornamos el contexto para que lo use el componente
  return context;
}