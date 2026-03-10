// Importa el hook de autenticación para acceder a la función logout
import { useAuth } from "../../contexts/AuthContext";

// Botón de logout alternativo (versión simplificada).
// ⚠️ Usa localStorage.clear() que borra TODO el localStorage,
// a diferencia del logout del AuthProvider que solo borra 'sessionUser'.
// Actualmente no se usa en la app principal (el Header tiene su propio logout)
const LogoutButton = () => {
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();               // Llama al logout del contexto (limpia el estado user a null)

    localStorage.clear();   // Borra TODO el localStorage (más agresivo que el del AuthProvider,
                            // elimina también módulos, tareas y usuarios guardados)

    window.location.href = "/login"; // Redirige forzando recarga completa de la página
  };

  return (
    <button
      onClick={handleLogout}
      className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition"
    >
      Cerrar Sesión
    </button>
  );
};

export default LogoutButton;
