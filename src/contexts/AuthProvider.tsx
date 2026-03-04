import { useState, useEffect, type ReactNode } from "react";
import { AuthContext, type User } from "./AuthContext";
import { LocalStorageUsuarioRepository } from "../data/repositories/LocalStorageUsuarioRepository";
import { inicializarTareasMock, inicializarModulosEstudiante } from "../data/mockData";

// Instancia única fuera del componente para evitar re-creación en cada render
const usuarioRepo = new LocalStorageUsuarioRepository();

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Recuperar sesión
    const sessionUser = localStorage.getItem("sessionUser");
    if (sessionUser) {
      const userRecuperado: User = JSON.parse(sessionUser);
      setUser(userRecuperado);
      // También inyectamos módulos y tareas si es estudiante (por si recarga sin hacer login)
      if (userRecuperado.role === "estudiante") {
        const usuariosLS = JSON.parse(localStorage.getItem("usuarios") || "[]");
        const usuarioReal = usuariosLS.find((u: any) => u.id === userRecuperado.id);
        if (usuarioReal?.cicloFormativo) {
          inicializarModulosEstudiante(userRecuperado.id, usuarioReal.cicloFormativo);
        }
        inicializarTareasMock(userRecuperado.id);
      }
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

    // Crear módulos iniciales si no existen
    const modulosExistentes = JSON.parse(localStorage.getItem("modulos") || "[]");
    if (modulosExistentes.length === 0) {
      const modulosIniciales = [
        // DAW
        { id: "mod-1",  nombre: "Desarrollo Web en Entorno Cliente",         curso: 2, cicloFormativo: "DAW" },
        { id: "mod-2",  nombre: "Desarrollo Web en Entorno Servidor",         curso: 2, cicloFormativo: "DAW" },
        { id: "mod-3",  nombre: "Despliegue de Aplicaciones Web",             curso: 2, cicloFormativo: "DAW" },
        { id: "mod-4",  nombre: "Diseño de Interfaces Web",                   curso: 2, cicloFormativo: "DAW" },
        { id: "mod-5",  nombre: "Programación",                               curso: 1, cicloFormativo: "DAW" },
        { id: "mod-6",  nombre: "Bases de Datos",                             curso: 1, cicloFormativo: "DAW" },
        { id: "mod-7",  nombre: "Lenguajes de Marcas",                        curso: 1, cicloFormativo: "DAW" },
        // DAM
        { id: "mod-8",  nombre: "Programación Multimedia y Dispositivos Móviles", curso: 2, cicloFormativo: "DAM" },
        { id: "mod-9",  nombre: "Programación de Servicios y Procesos",       curso: 2, cicloFormativo: "DAM" },
        { id: "mod-10", nombre: "Sistemas de Gestión Empresarial",            curso: 2, cicloFormativo: "DAM" },
        { id: "mod-11", nombre: "Programación",                               curso: 1, cicloFormativo: "DAM" },
        { id: "mod-12", nombre: "Bases de Datos",                             curso: 1, cicloFormativo: "DAM" },
        // ASIX
        { id: "mod-13", nombre: "Administración de Sistemas Operativos",     curso: 2, cicloFormativo: "ASIR" },
        { id: "mod-14", nombre: "Seguridad y Alta Disponibilidad",            curso: 2, cicloFormativo: "ASIR" },
        { id: "mod-15", nombre: "Implantación de Sistemas Operativos",       curso: 1, cicloFormativo: "ASIR" },
        // SMR
        { id: "mod-16", nombre: "Redes Locales",                             curso: 1, cicloFormativo: "SMR" },
        { id: "mod-17", nombre: "Sistemas Operativos en Red",                curso: 2, cicloFormativo: "SMR" },
        { id: "mod-18", nombre: "Seguridad Informática",                     curso: 2, cicloFormativo: "SMR" },
      ];
      localStorage.setItem("modulos", JSON.stringify(modulosIniciales));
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

    // Si es estudiante, inyectar módulos del ciclo y tareas mock (solo la primera vez)
    if (userMapeado.role === "estudiante") {
      inicializarModulosEstudiante(userMapeado.id, usuario.cicloFormativo);
      inicializarTareasMock(userMapeado.id);
    }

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