import { useState, useEffect, type ReactNode } from "react";
import { AuthContext, type User } from "./AuthContext";
import { LocalStorageUsuarioRepository } from "../data/repositories/LocalStorageUsuarioRepository";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const usuarioRepo = new LocalStorageUsuarioRepository();

  useEffect(() => {
    // Recuperar sesión
    const sessionUser = localStorage.getItem("sessionUser");
    if (sessionUser) {
      setUser(JSON.parse(sessionUser));
    }

    // Crear admin fijo si no existe
    const usuarios = JSON.parse(localStorage.getItem("usuarios") || "[]");
    const adminExiste = usuarios.find((u: any) => u.email === "admin@admin.com");
    if (!adminExiste) {
      usuarios.push({
        id: "admin-1",
        nombre: "Admin",
        email: "admin@admin.com",
        password: "admin123",
        cicloFormativo: "DAW",
        rol: "administrador"
      });
      localStorage.setItem("usuarios", JSON.stringify(usuarios));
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

  return (
    <AuthContext.Provider value={{
      user,
      login,
      logout,
      isAuthenticated: !!user,
      isLoading,
      error
    }}>
      {children}
    </AuthContext.Provider>
  );
}