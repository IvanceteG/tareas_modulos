// Importa useNavigate para navegar programáticamente sin recargar la página
import { useNavigate } from "react-router-dom";

// Importa el hook personalizado para acceder al contexto de autenticación
import { useAuth } from "../contexts/AuthContext";

// Dashboard principal del estudiante. Página simple con bienvenida y acceso a módulos.
// Al clicar la tarjeta navega a /estudiante/modulos
export default function EstudianteDashboard() {
  const { user } = useAuth();     // Obtiene el usuario autenticado para mostrar su nombre
  const navigate = useNavigate(); // Hook para navegar programáticamente sin recargar

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Cabecera con saludo personalizado */}
      <div className="bg-white border-b border-gray-200 px-6 py-6">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-800">
            {/* user?.name usa optional chaining por si user es null */}
            Bienvenido, {user?.name} 👋
          </h1>
          <p className="text-gray-500 mt-1">Aquí puedes gestionar tus módulos</p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Tarjeta clicable que redirige a la lista de módulos del estudiante */}
        <div
          onClick={() => navigate("/estudiante/modulos")}
          className="bg-white rounded-xl border border-gray-200 p-6 cursor-pointer hover:border-indigo-300 hover:shadow-md transition-all"
        >
          <h2 className="text-xl font-semibold text-gray-800 mb-1">Mis Módulos</h2>
          <p className="text-gray-500 text-sm">Ver y filtrar los módulos de tu ciclo formativo</p>
          <span className="mt-3 inline-block text-indigo-500 text-sm font-medium">Ver módulos →</span>
        </div>
      </div>
    </div>
  );
}