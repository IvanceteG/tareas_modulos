// Importa hooks de React y el tipo ReactNode para tipar los hijos del componente
import { useState, useEffect, type ReactNode } from "react";

// Importa el contexto y el tipo User definidos en AuthContext
import { AuthContext, type User } from "./AuthContext";

// Importa el repositorio de usuarios para buscar por email en el login
import { LocalStorageUsuarioRepository } from "../data/repositories/LocalStorageUsuarioRepository";

// Importa funciones para inicializar datos mock de tareas y módulos del estudiante
import { inicializarTareasMock, inicializarModulosEstudiante } from "../data/mockData";

// Se crea UNA SOLA instancia del repositorio fuera del componente.
// Si estuviera dentro, se recrearía en cada render innecesariamente
const usuarioRepo = new LocalStorageUsuarioRepository();

// Componente proveedor que envuelve la app y distribuye el contexto de auth.
// { children }: { children: ReactNode } tipea los componentes hijos que recibirá
export function AuthProvider({ children }: { children: ReactNode }) {

  // Estado del usuario autenticado. null significa que no hay sesión activa
  const [user, setUser] = useState<User | null>(null);

  // Estado para indicar que hay una operación en curso (útil para mostrar spinners)
  const [isLoading, setIsLoading] = useState(false);

  // Estado para almacenar mensajes de error del login. null significa sin errores
  const [error, setError] = useState<string | null>(null);

  // useEffect con [] se ejecuta UNA SOLA VEZ al montar el componente.
  // Se usa para recuperar la sesión guardada e inicializar datos necesarios
  useEffect(() => {

    // Intenta recuperar la sesión guardada del localStorage
    const sessionUser = localStorage.getItem("sessionUser");
    if (sessionUser) {
      const userRecuperado: User = JSON.parse(sessionUser);  // Convierte el string JSON a objeto User
      setUser(userRecuperado);                                // Restaura el usuario en el estado

      // Si el usuario recuperado es estudiante, reinicializa sus módulos y tareas.
      // Necesario porque si recarga la página sin hacer login, los datos deben estar disponibles
      if (userRecuperado.role === "estudiante") {
        const usuariosLS = JSON.parse(localStorage.getItem("usuarios") || "[]");
        const usuarioReal = usuariosLS.find((u: any) => u.id === userRecuperado.id); // Busca el usuario completo (con cicloFormativo)
        if (usuarioReal?.cicloFormativo) {                    // ?. evita error si usuarioReal es undefined
          inicializarModulosEstudiante(userRecuperado.id, usuarioReal.cicloFormativo);
        }
        inicializarTareasMock(userRecuperado.id);
      }
    }

    // Comprueba si el admin por defecto ya existe en localStorage
    const usuarios = JSON.parse(localStorage.getItem("usuarios") || "[]");
    const adminExiste = usuarios.find((u: any) => u.email === "admin@admin.com");

    // Si no existe, lo crea y lo añade al arreglo de usuarios
    if (!adminExiste) {
      usuarios.push({
        id: "admin-1",
        nombre: "Admin",
        email: "admin@admin.com",
        password: "admin123",
        cicloFormativo: "DAW",
        rol: "administrador"
      });
      localStorage.setItem("usuarios", JSON.stringify(usuarios)); // Persiste el arreglo con el admin añadido
    }

    // Comprueba si ya existen módulos en localStorage
    const modulosExistentes = JSON.parse(localStorage.getItem("modulos") || "[]");

    // Solo carga los módulos iniciales si no hay ninguno guardado todavía
    if (modulosExistentes.length === 0) {
      const modulosIniciales = [
        // Módulos del ciclo DAW (curso 1 y 2)
        { id: "mod-1",  nombre: "Desarrollo Web en Entorno Cliente",              curso: 2, cicloFormativo: "DAW" },
        { id: "mod-2",  nombre: "Desarrollo Web en Entorno Servidor",             curso: 2, cicloFormativo: "DAW" },
        { id: "mod-3",  nombre: "Despliegue de Aplicaciones Web",                 curso: 2, cicloFormativo: "DAW" },
        { id: "mod-4",  nombre: "Diseño de Interfaces Web",                       curso: 2, cicloFormativo: "DAW" },
        { id: "mod-5",  nombre: "Programación",                                   curso: 1, cicloFormativo: "DAW" },
        { id: "mod-6",  nombre: "Bases de Datos",                                 curso: 1, cicloFormativo: "DAW" },
        { id: "mod-7",  nombre: "Lenguajes de Marcas",                            curso: 1, cicloFormativo: "DAW" },
        // Módulos del ciclo DAM
        { id: "mod-8",  nombre: "Programación Multimedia y Dispositivos Móviles", curso: 2, cicloFormativo: "DAM" },
        { id: "mod-9",  nombre: "Programación de Servicios y Procesos",           curso: 2, cicloFormativo: "DAM" },
        { id: "mod-10", nombre: "Sistemas de Gestión Empresarial",                curso: 2, cicloFormativo: "DAM" },
        { id: "mod-11", nombre: "Programación",                                   curso: 1, cicloFormativo: "DAM" },
        { id: "mod-12", nombre: "Bases de Datos",                                 curso: 1, cicloFormativo: "DAM" },
        // Módulos del ciclo ASIR
        { id: "mod-13", nombre: "Administración de Sistemas Operativos",          curso: 2, cicloFormativo: "ASIR" },
        { id: "mod-14", nombre: "Seguridad y Alta Disponibilidad",                curso: 2, cicloFormativo: "ASIR" },
        { id: "mod-15", nombre: "Implantación de Sistemas Operativos",            curso: 1, cicloFormativo: "ASIR" },
        // Módulos del ciclo SMR
        { id: "mod-16", nombre: "Redes Locales",                                  curso: 1, cicloFormativo: "SMR" },
        { id: "mod-17", nombre: "Sistemas Operativos en Red",                     curso: 2, cicloFormativo: "SMR" },
        { id: "mod-18", nombre: "Seguridad Informática",                          curso: 2, cicloFormativo: "SMR" },
      ];
      localStorage.setItem("modulos", JSON.stringify(modulosIniciales)); // Persiste los módulos iniciales
    }
  }, []); // [] = solo se ejecuta al montar, nunca más

  // Función async que gestiona el proceso de inicio de sesión
  const login = async (email: string, password: string) => {
    setError(null);       // Limpia errores anteriores antes de intentar
    setIsLoading(true);   // Activa el estado de carga

    // Busca el usuario por email en el repositorio
    const usuario = await usuarioRepo.getByEmail(email);

    // Si no existe ningún usuario con ese email, informa el error y sale
    if (!usuario) {
      setError("El usuario no existe");
      setIsLoading(false);
      return;
    }

    // Si la contraseña no coincide, informa el error y sale.
    // NOTA: en producción las contraseñas deberían estar hasheadas, nunca en texto plano
    if (usuario.password !== password) {
      setError("Contraseña incorrecta");
      setIsLoading(false);
      return;
    }

    // Mapea el usuario del repositorio al tipo User del contexto,
    // normalizando el campo 'rol' a los valores "admin" | "estudiante"
    const userMapeado: User = {
      id: usuario.id,
      name: usuario.nombre,
      email: usuario.email,
      role: usuario.rol === "administrador" ? "admin" : "estudiante", // Traduce el rol al formato del contexto
    };

    localStorage.setItem("sessionUser", JSON.stringify(userMapeado)); // Persiste la sesión para recuperarla al recargar
    setUser(userMapeado);                                              // Actualiza el estado con el usuario autenticado

    // Si es estudiante, inicializa sus módulos del ciclo y tareas mock.
    // La lógica interna de estas funciones evita duplicar datos si ya existen
    if (userMapeado.role === "estudiante") {
      inicializarModulosEstudiante(userMapeado.id, usuario.cicloFormativo);
      inicializarTareasMock(userMapeado.id);
    }

    setIsLoading(false); // Desactiva el estado de carga al terminar
  };

  // Función que cierra la sesión eliminando los datos del usuario del estado y localStorage
  const logout = () => {
    localStorage.removeItem("sessionUser"); // Borra la sesión persistida
    setUser(null);                          // Resetea el estado a sin usuario
  };

  // Renderiza el Provider pasando todos los valores del contexto a los componentes hijos.
  // !!user convierte el objeto User (o null) a booleano para isAuthenticated
  return (
    <AuthContext.Provider value={{
      user,
      login,
      logout,
      isAuthenticated: !!user,  // true si user es un objeto, false si es null
      isLoading,
      error
    }}>
      {children} {/* Renderiza todos los componentes hijos envueltos por el Provider */}
    </AuthContext.Provider>
  );
}