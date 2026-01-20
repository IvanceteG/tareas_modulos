import { useState, ReactNode } from "react";
import { AuthContext, type UserRole } from "./AuthContext";

// PROVIDER - Componente que envuelve la app

export function AuthProvider({ children }: { children: ReactNode }) {
  // Estado del usuario actual (null = no autenticado)
  const [user, setUser] = useState<AuthContext | null>(null);

  // Estado de carga durante la autenticación
  const [isLoading, setIsLoading] = useState(false);

  // Función para iniciar sesión
  const login = (email: string, password: string, role: UserRole) => {
    setIsLoading(true);

    // Simulamos una llamada a API con delay de 500ms
    setTimeout(() => {
      // Creamos el usuario con los datos proporcionados
      setUser({
        id: "1",
        name: "Usuario Demo",
        email: email,
        role: role,
      });
      setIsLoading(false);
    }, 500);
  };

  // Función para cerrar sesión
  const logout = () => {
    setUser(null);
  };

  // Proveemos el contexto a todos los componentes hijos
  return (
    <AuthContext.Provider value={{ user, login, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}