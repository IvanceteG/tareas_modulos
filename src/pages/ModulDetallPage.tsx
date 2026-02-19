import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { LocalStorageModuloEstudianteRepository } from "../data/repositories/LocalStorageModuloEstudianteRepository";
import { LocalStorageModuloRepository } from "../data/repositories/LocalStorageModuloRepository";
import type { Modulo, ModuloEstudiante } from "../types";
import TascaList from "../components/common/tasca/TascaList";
import { ArrowLeft, BookOpen, Star } from "lucide-react";

// Colores y etiquetas del estado del módulo
const estatColors: Record<ModuloEstudiante["estado"], string> = {
  aprobado: "bg-green-100 text-green-700 border-green-200",
  cursando: "bg-blue-100 text-blue-700 border-blue-200",
  "no-cursa": "bg-gray-100 text-gray-500 border-gray-200",
  pendiente: "bg-yellow-100 text-yellow-700 border-yellow-200",
};

const estatLabels: Record<ModuloEstudiante["estado"], string> = {
  aprobado: "Aprobado",
  cursando: "Cursando",
  "no-cursa": "No cursa",
  pendiente: "Pendiente",
};

/**
 * ModulDetallPage - Página de detalle de un módulo del estudiante.
 * Muestra la información del módulo y la lista de tareas asociadas.
 * El parámetro de ruta `:moduloEstudianteId` identifica la relación módulo-estudiante.
 */
export default function ModulDetallPage() {
  const { moduloEstudianteId } = useParams<{ moduloEstudianteId: string }>();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [modulo, setModulo] = useState<Modulo | null>(null);
  const [moduloEstudiante, setModuloEstudiante] = useState<ModuloEstudiante | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const moduloEstudianteRepo = new LocalStorageModuloEstudianteRepository();
  const moduloRepo = new LocalStorageModuloRepository();

  useEffect(() => {
    if (!moduloEstudianteId || !user) return;
    carregarModul();
  }, [moduloEstudianteId, user]);

  // Carga los datos del módulo-estudiante y el módulo base
  const carregarModul = async () => {
    setIsLoading(true);
    setError(null);
    try {
      // Obtenemos la relación módulo-estudiante por su ID
      const me = await moduloEstudianteRepo.getById(moduloEstudianteId!);
      if (!me) {
        setError("No se encontró el módulo.");
        return;
      }

      // Verificamos que pertenece al estudiante autenticado
      if (me.estudianteId !== user!.id) {
        setError("No tienes acceso a este módulo.");
        return;
      }

      // Obtenemos la información base del módulo
      const m = await moduloRepo.getById(me.moduloId);
      if (!m) {
        setError("No se encontró la información del módulo.");
        return;
      }

      setModuloEstudiante(me);
      setModulo(m);
    } catch (err) {
      console.error("Error cargando el módulo:", err);
      setError("Error al cargar el módulo. Inténtalo de nuevo.");
    } finally {
      setIsLoading(false);
    }
  };

  // Calcula la nota media a partir de las notas disponibles
  const calcularNotaMedia = (notas: ModuloEstudiante["notas"]): string | null => {
    const valors = [
      notas.trimestre1,
      notas.trimestre2,
      notas.trimestre3,
      notas.ordinaria,
      notas.extraordinaria,
    ].filter((n): n is number => n !== undefined);
    if (valors.length === 0) return null;
    return (valors.reduce((a, b) => a + b, 0) / valors.length).toFixed(1);
  };

  // ─── Renderizado ──────────────────────────────────────────────────────────

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-indigo-600" />
      </div>
    );
  }

  if (error || !modulo || !moduloEstudiante) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center gap-4">
        <p className="text-red-600 font-medium">{error || "Módulo no encontrado"}</p>
        <button
          onClick={() => navigate("/estudiante/modulos")}
          className="flex items-center gap-2 text-indigo-600 hover:text-indigo-700 text-sm font-medium"
        >
          <ArrowLeft size={16} />
          Volver a mis módulos
        </button>
      </div>
    );
  }

  const notaMedia = calcularNotaMedia(moduloEstudiante.notas);

  return (
    <div className="min-h-screen bg-gray-50">
      
      {/* Cabecera del módulo */}
      <div className="bg-white border-b border-gray-200 px-6 py-6">
        <div className="max-w-6xl mx-auto">
          
          {/* Enlace volver */}
          <button
            onClick={() => navigate("/estudiante/modulos")}
            className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-indigo-600 mb-4 transition-colors"
          >
            <ArrowLeft size={15} />
            Volver a mis módulos
          </button>

          {/* Información del módulo */}
          <div className="flex flex-wrap justify-between items-start gap-4">
            <div>
              {/* Ciclo y curso */}
              <p className="text-xs font-semibold text-indigo-400 uppercase tracking-wider mb-1 flex items-center gap-1">
                <BookOpen size={13} />
                {modulo.cicloFormativo} · {modulo.curso}º curso
              </p>

              {/* Nombre del módulo */}
              <h1 className="text-2xl font-bold text-gray-800">{modulo.nombre}</h1>
            </div>

            {/* Badges: estado y nota */}
            <div className="flex gap-2 items-center flex-wrap">
              <span
                className={`text-sm font-medium px-3 py-1 rounded-full border ${estatColors[moduloEstudiante.estado]}`}
              >
                {estatLabels[moduloEstudiante.estado]}
              </span>
              {notaMedia && (
                <span className="flex items-center gap-1 text-sm font-semibold text-amber-600 bg-amber-50 border border-amber-200 px-3 py-1 rounded-full">
                  <Star size={13} />
                  Nota media: {notaMedia}
                </span>
              )}
            </div>
          </div>

          {/* Notas por trimestre (si existen) */}
          {Object.values(moduloEstudiante.notas).some((n) => n !== undefined) && (
            <div className="mt-4 flex flex-wrap gap-2">
              {moduloEstudiante.notas.trimestre1 !== undefined && (
                <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-lg">
                  T1: {moduloEstudiante.notas.trimestre1}
                </span>
              )}
              {moduloEstudiante.notas.trimestre2 !== undefined && (
                <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-lg">
                  T2: {moduloEstudiante.notas.trimestre2}
                </span>
              )}
              {moduloEstudiante.notas.trimestre3 !== undefined && (
                <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-lg">
                  T3: {moduloEstudiante.notas.trimestre3}
                </span>
              )}
              {moduloEstudiante.notas.ordinaria !== undefined && (
                <span className="text-xs bg-indigo-100 text-indigo-700 px-2 py-1 rounded-lg font-medium">
                  Ordinaria: {moduloEstudiante.notas.ordinaria}
                </span>
              )}
              {moduloEstudiante.notas.extraordinaria !== undefined && (
                <span className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded-lg font-medium">
                  Extraordinaria: {moduloEstudiante.notas.extraordinaria}
                </span>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Sección de tareas */}
      <div className="max-w-6xl mx-auto px-6 py-8">
        <TascaList
          moduloId={moduloEstudiante.moduloId}
          estudianteId={user!.id}
        />
      </div>
    </div>
  );
}
