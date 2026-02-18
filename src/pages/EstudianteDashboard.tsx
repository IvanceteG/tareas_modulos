import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

export default function EstudianteDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-200 px-6 py-6">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-800">
            Bienvenido, {user?.name} 👋
          </h1>
          <p className="text-gray-500 mt-1">Aquí puedes gestionar tus módulos</p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-8">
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