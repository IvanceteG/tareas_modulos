// @ts-nocheck
import { useState, useEffect } from "react";
import { AuthContext } from "./AuthContext";
import { api } from "../data/apiClient";

export function AuthProvider({ children }) {
  const [user, setUser]           = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError]         = useState(null);

  // Al montar, recuperar la sesión guardada
  useEffect(() => {
    const stored = localStorage.getItem("sessionUser");
    if (stored) {
      setUser(JSON.parse(stored));
    }
  }, []);

  // Login: llama a POST /api/auth/login
  const login = async (email, password) => {
    setError(null);
    setIsLoading(true);
    try {
      const data = await api.post('/auth/login', { email, password });

      // Guardar el JWT para que apiClient lo incluya en cada petición
      localStorage.setItem('token', data.token);

      // Mapear usuario de la API al formato del contexto
      const userMapeado = {
        id:    data.usuario.id,
        name:  data.usuario.nombre,
        email: data.usuario.email,
        role:  data.usuario.rol === 'administrador' ? 'admin' : 'estudiante',
      };

      localStorage.setItem('sessionUser', JSON.stringify(userMapeado));
      setUser(userMapeado);
    } catch (err) {
      setError(err.message ?? 'Error al iniciar sesión');
    } finally {
      setIsLoading(false);
    }
  };

  // Logout: elimina token y sesión
  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('sessionUser');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{
      user,
      login,
      logout,
      isAuthenticated: !!user,
      isLoading,
      error,
    }}>
      {children}
    </AuthContext.Provider>
  );
}
