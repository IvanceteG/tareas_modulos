// @ts-nocheck
// Importa hooks de React para estado y efectos secundarios
import { useState, useEffect } from "react";
// Importa useParams para leer el ID de la URL y useNavigate para navegar
import { useParams, useNavigate } from "react-router-dom";
// Importa el hook de autenticación para obtener el usuario actual
import { useAuth } from "../contexts/AuthContext";
// Importa los repositorios necesarios para cargar datos de la API
import { ApiModuloEstudianteRepository } from "../data/repositories/ApiModuloEstudianteRepository";
import { ApiModuloRepository } from "../data/repositories/ApiModuloRepository";
// Importa los componentes que se renderizan en esta página
import TascaList from "../components/common/tasca/TascaList";
import GestioNotesModul from "../components/common/modulos/GestioNotesModul";
// Importa iconos de Lucide React
import { ArrowLeft, BookOpen, Star } from "lucide-react";

// Objeto que mapea cada estado a sus clases CSS de color (badge de estado)
const estatColors = {
  aprobado:   "bg-green-100 text-green-700 border-green-200",
  cursando:   "bg-blue-100 text-blue-700 border-blue-200",
  "no-cursa": "bg-gray-100 text-gray-500 border-gray-200",
  pendiente:  "bg-yellow-100 text-yellow-700 border-yellow-200",
};

// Objeto que mapea cada estado a su etiqueta legible en español
const estatLabels = {
  aprobado:   "Aprobado",
  cursando:   "Cursando",
  "no-cursa": "No cursa",
  pendiente:  "Pendiente",
};

// Instancias de los repositorios creadas fuera del componente para no recrearlas en cada render
const moduloEstudianteRepo = new ApiModuloEstudianteRepository();
const moduloRepo           = new ApiModuloRepository();

// Página de detalle de un módulo del estudiante.
// Muestra la información del módulo, el gestor de notas y la lista de tareas.
export default function ModulDetallPage() {
  // Lee el ID de la relación módulo-estudiante desde la URL (/estudiante/modulos/:moduloEstudianteId)
  const { moduloEstudianteId } = useParams();
  const { user }  = useAuth();
  const navigate  = useNavigate();

  // Estados de la página
  const [modulo, setModulo]                     = useState(null); // Datos del módulo (nombre, ciclo, curso)
  const [moduloEstudiante, setModuloEstudiante] = useState(null); // Relación del estudiante con el módulo (notas, estado)
  const [isLoading, setIsLoading]               = useState(true); // True mientras se cargan los datos
  const [error, setError]                       = useState(null); // Mensaje de error si algo falla

  // Carga los datos cuando cambia el ID de la URL o el usuario
  useEffect(() => {
    // No carga si faltan datos necesarios
    if (!moduloEstudianteId || !user) return;
    carregarModul();
  }, [moduloEstudianteId, user]);

  // Carga la relación módulo-estudiante y luego los datos del módulo
  const carregarModul = async () => {
    setIsLoading(true);
    setError(null);
    try {
      // Busca la relación módulo-estudiante por el ID de la URL
      const me = await moduloEstudianteRepo.getById(moduloEstudianteId);
      if (!me) { setError("No se encontró el módulo."); return; }

      // Verificación de seguridad: comprueba que el módulo pertenece al usuario autenticado
      // Sin esto, un estudiante podría cambiar el ID en la URL y ver módulos de otro
      if (me.estudianteId !== user.id) { setError("No tienes acceso a este módulo."); return; }

      // Carga los datos del módulo usando el moduloId de la relación
      const m = await moduloRepo.getById(me.moduloId);
      if (!m) { setError("No se encontró la información del módulo."); return; }

      // Guarda ambos en el estado para renderizarlos
      setModuloEstudiante(me);
      setModulo(m);
    } catch (err) {
      console.error("Error cargando el módulo:", err);
      setError("Error al cargar el módulo. Inténtalo de nuevo.");
    } finally {
      setIsLoading(false);
    }
  };

  // Calcula la nota media a partir de todas las notas disponibles del estudiante
  const calcularNotaMedia = (notas) => {
    // Crea un array con todas las notas y filtra las que son undefined (no introducidas)
    const valors = [
      notas.trimestre1, notas.trimestre2, notas.trimestre3,
      notas.ordinaria,  notas.extraordinaria,
    ].filter((n) => n !== undefined);

    // Si no hay ninguna nota devuelve null (no se muestra el badge de nota media)
    if (valors.length === 0) return null;

    // Suma todas las notas y divide entre el número de notas, redondeado a 1 decimal
    return (valors.reduce((a, b) => a + b, 0) / valors.length).toFixed(1);
  };

  // Pantalla de carga mientras se obtienen los datos
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-indigo-600" />
      </div>
    );
  }

  // Pantalla de error si algo falló o el módulo no existe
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

  // Calcula la nota media antes de renderizar para usarla en el JSX
  const notaMedia = calcularNotaMedia(moduloEstudiante.notas);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Cabecera con información del módulo, estado y notas rápidas */}
      <div className="bg-white border-b border-gray-200 px-6 py-6">
        <div className="max-w-6xl mx-auto">
          {/* Botón para volver a la lista de módulos */}
          <button
            onClick={() => navigate("/estudiante/modulos")}
            className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-indigo-600 mb-4 transition-colors"
          >
            <ArrowLeft size={15} />
            Volver a mis módulos
          </button>

          {/* Fila superior: nombre del módulo y badges de estado y nota media */}
          <div className="flex flex-wrap justify-between items-start gap-4">
            <div>
              {/* Ciclo y curso del módulo */}
              <p className="text-xs font-semibold text-indigo-400 uppercase tracking-wider mb-1 flex items-center gap-1">
                <BookOpen size={13} />
                {modulo.cicloFormativo} · {modulo.curso}º curso
              </p>
              <h1 className="text-2xl font-bold text-gray-800">{modulo.nombre}</h1>
            </div>
            <div className="flex gap-2 items-center flex-wrap">
              {/* Badge con el estado actual del módulo (coloreado según el valor) */}
              <span className={`text-sm font-medium px-3 py-1 rounded-full border ${estatColors[moduloEstudiante.estado]}`}>
                {estatLabels[moduloEstudiante.estado]}
              </span>
              {/* Badge de nota media — solo se muestra si hay al menos una nota */}
              {notaMedia && (
                <span className="flex items-center gap-1 text-sm font-semibold text-amber-600 bg-amber-50 border border-amber-200 px-3 py-1 rounded-full">
                  <Star size={13} />
                  Nota media: {notaMedia}
                </span>
              )}
            </div>
          </div>

          {/* Fila de notas individuales — solo se muestra si hay alguna nota introducida */}
          {Object.values(moduloEstudiante.notas).some((n) => n !== undefined) && (
            <div className="mt-4 flex flex-wrap gap-2">
              {/* Cada nota se muestra solo si tiene valor */}
              {moduloEstudiante.notas.trimestre1 !== undefined && (
                <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-lg">T1: {moduloEstudiante.notas.trimestre1}</span>
              )}
              {moduloEstudiante.notas.trimestre2 !== undefined && (
                <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-lg">T2: {moduloEstudiante.notas.trimestre2}</span>
              )}
              {moduloEstudiante.notas.trimestre3 !== undefined && (
                <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-lg">T3: {moduloEstudiante.notas.trimestre3}</span>
              )}
              {moduloEstudiante.notas.ordinaria !== undefined && (
                <span className="text-xs bg-indigo-100 text-indigo-700 px-2 py-1 rounded-lg font-medium">Ordinaria: {moduloEstudiante.notas.ordinaria}</span>
              )}
              {moduloEstudiante.notas.extraordinaria !== undefined && (
                <span className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded-lg font-medium">Extraordinaria: {moduloEstudiante.notas.extraordinaria}</span>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Contenido principal: gestor de notas y lista de tareas */}
      <div className="max-w-6xl mx-auto px-6 py-8 space-y-8">
        {/* Panel para editar las notas y el estado del módulo */}
        <GestioNotesModul
          moduloEstudiante={moduloEstudiante}
          // Cuando se guardan las notas, actualiza el estado local con los datos nuevos
          onGuardat={(actualizado) => setModuloEstudiante(actualizado)}
        />
        {/* Lista de tareas del módulo para este estudiante */}
        <TascaList
          moduloId={moduloEstudiante.moduloId}
          estudianteId={user.id}
        />
      </div>
    </div>
  );
}
