// Importa Link de React Router para navegación sin recargar la página
import { Link } from "react-router-dom";
import { GraduationCap } from "lucide-react";

// Página de inicio pública. Es lo primero que ve el usuario al entrar a la app.
// Muestra el nombre de la app, botones de acceso y un acceso directo al catálogo público.
export default function HomePage() {
  return (
    // Fondo con gradiente diagonal de tonos oscuros
    <div className="min-h-screen bg-gradient-to-br from-slate-950 to-slate-900 flex flex-col items-center justify-center p-4 gap-16">

      {/* Sección principal: título y botones de acceso */}
      <div className="text-center">
        <h1 className="text-5xl font-bold text-white mb-4">
          AulaDigital
        </h1>
        <p className="text-xl text-gray-500 mb-8">
          Gestiona tus módulos y tareas
        </p>
        {/* Botones de acceso: Link en vez de <a> para evitar recarga completa */}
        <div className="flex gap-4 justify-center flex-wrap">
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

      {/* Sección pública: acceso al catálogo de módulos sin login */}
      <div className="text-center">
        <p className="text-slate-500 text-sm mb-3">¿Quieres explorar antes de registrarte?</p>
        <Link
          to="/modulos-publicos"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-slate-700 bg-slate-800/60 text-slate-300 hover:text-white hover:border-indigo-500/50 hover:bg-slate-800 transition-all duration-150 text-sm font-medium"
        >
          <GraduationCap size={16} className="text-indigo-400" />
          Ver módulos por ciclo formativo
        </Link>
      </div>

    </div>
  );
}
