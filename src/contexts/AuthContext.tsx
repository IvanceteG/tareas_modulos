import { createContext, useContext } from "react";

// Definimos los roles que puede tener un usuario
export type UserRole = "estudiante" | "admin";

// Estructura de datos del usuario autenticado
export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

// Estructura del contexto que compartiremos en toda la app
export interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>; // ✅ CANVI 1
  logout: () => void;
  isAuthenticated: boolean; // ✅ CANVI 2
  isLoading: boolean;
  error: string | null; // ✅ CANVI 3
}

// Creamos el contexto con undefined por defecto
export const AuthContext = createContext<AuthContextType | undefined>(undefined);

// HOOK - Para usar el contexto en componentes
export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth debe usarse dentro de un componente envuelto por <AuthProvider>"
  );
  }

  return context;
}