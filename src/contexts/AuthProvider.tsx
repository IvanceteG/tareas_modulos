import { useState, useEffect, type ReactNode } from "react";
import { AuthContext, type User, type AuthContextType } from "./AuthContext";
import { LocalStorageUsuarioRepository } from "../data/repositories/LocalStorageUsuarioRepository";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const usuarioRepo = new LocalStorageUsuarioRepository();

  // Recuperar sesión al recargar
  useEffect(() => {
    const sessionUser = localStorage.getItem("sessionUser");
    if (sessionUser) {
      setUser(JSON.parse(sessionUser));
    }
  }, []);

  const login = async (email: string, password: string) => {
    setError(null);
    setIsLoading(true);

    const usuario = await usuarioRepo.getByEmail(email);

    if (!usuario) {
      setError("El usuario no existe");
      setIsLoading(false);
      return;
    }

    if (usuario.password !== password) {
      setError("Contraseña incorrecta");
      setIsLoading(false);
      return;
    }

    const userMapeado: User = {
      id: usuario.id,
      name: usuario.nombre,
      email: usuario.email,
      role: usuario.rol === "administrador" ? "admin" : "estudiante",
    };

    localStorage.setItem("sessionUser", JSON.stringify(userMapeado));
    setUser(userMapeado);
    setIsLoading(false);
  };

  const logout = () => {
    localStorage.removeItem("sessionUser");
    setUser(null);
  };

  const value: AuthContextType = {
    user,
    login,
    logout,
    isAuthenticated: !!user,
    isLoading,
    error
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}