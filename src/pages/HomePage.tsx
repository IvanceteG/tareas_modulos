// Importa Link de React Router para navegación sin recargar la página
import { Link } from "react-router-dom";

// Página de inicio pública. Es lo primero que ve el usuario al entrar a la app.
// Muestra el nombre de la app y dos botones: iniciar sesión o registrarse
export default function HomePage() {
  return (
    // Fondo con gradiente diagonal de tonos oscuros
    <div className="min-h-screen bg-gradient-to-br from-slate-950 to-slate-900 flex items-center justify-center p-4">
      <div className="text-center">
        <h1 className="text-5xl font-bold text-white mb-4">
          Tareas Módulos
        </h1>
        <p className="text-xl text-gray-500 mb-8">
          Gestiona tus módulos y tareas
        </p>
        {/* Botones de acceso: Link en vez de <a> para evitar recarga completa */}
        <div className="flex gap-4 justify-center">
          <Link
            to="/login"
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-8 py-3 rounded-lg transition"
          >
            Iniciar Sesión
          </Link>
          <Link
            to="/register"
            className="bg-white hover:bg-gray-50 text-indigo-600 font-semibold px-8 py-3 rounded-lg border-2 border-indigo-600 transition"
          >
            Registrarse
          </Link>
        </div>
      </div>
    </div>
  );
}
