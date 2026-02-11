// Importamos Link de react-router-dom para navegar sin recargar la página
import { Link } from "react-router-dom";
// Importamos el hook useAuth para acceder al contexto de autenticación
import { useAuth } from "../../contexts/AuthContext";
import { Button } from "../ui/button";
import LogoutButton from "../auth/LogoutButton";

export function Header() {
  // Obtenemos el usuario actual y la función logout del contexto
  // user = objeto con los datos del usuario o null si no está autenticado
  // logout = función para cerrar sesión
  const { user, logout } = useAuth();

  return (
    <header className="bg-white shadow p-4">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        {/* Logo/Título que lleva a la página principal */}
        {/* Link reemplaza el <a> de HTML para no recargar la página */}
        <Link to="/" className="text-xl font-bold text-indigo-600">
          Tareas Módulos
        </Link>

        {/* Navegación con los enlaces */}
        <nav className="flex gap-4">
          
          {/* SI NO HAY USUARIO (no está autenticado) */}
          {!user ? (
            <>
              {/* Enlace a Login */}
              <Link to="/login" className="text-gray-700">
                <Button className="border-2 bg-gray-300 hover:scale-115 transition-transform">
                  Login
                </Button>
              </Link>
              
              {/* Enlace a Registro */}
              <Link to="/register" className="text-gray-700">
                <Button className="border-2 bg-gray-300 hover:scale-115 transition-transform">
                  Registrarse
                </Button>
              </Link>
              <LogoutButton />
            </>
          ) : (
            // SI HAY USUARIO (está autenticado)
            <>
              {/* SI EL USUARIO ES ESTUDIANTE */}
              {/* Solo muestra este enlace si el rol es "estudiante" */}
              {user.role === "estudiante" && (
                <Link to="/estudiante" className="text-gray-700">
                  Mi Dashboard
                </Link>
              )}
              
              {/* SI EL USUARIO ES ADMIN */}
              {/* Solo muestra este enlace si el rol es "admin" */}
              {user.role === "admin" && (
                <Link to="/admin" className="text-gray-700 hover:text-indigo-600">
                  Panel Admin
                </Link>
              )}
              
              {/* Muestra el nombre del usuario autenticado */}
              <span className="text-gray-700">{user.name}</span>
              
              {/* Botón para cerrar sesión */}
              {/* onClick={logout} = ejecuta la función logout al hacer clic */}
              <button
                onClick={logout}
                className="text-red-600 hover:text-red-700"
              >
                Salir
              </button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}