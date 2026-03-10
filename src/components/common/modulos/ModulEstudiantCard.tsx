// Importa el hook useNavigate de react-router-dom
// Se usa para navegar a otra página programáticamente
import { useNavigate } from "react-router-dom";

// Importa los tipos Modulo y ModuloEstudiante
import type { Modulo, ModuloEstudiante } from "../../../types";

// Define las props que recibirá el componente
interface ModulCardProps {

  // información del módulo (nombre, curso, ciclo, etc.)
  modulo: Modulo;

  // información del módulo del estudiante (estado, notas, id, etc.)
  moduloEstudiante: ModuloEstudiante;
}

// Objeto que asigna estilos CSS a cada estado del módulo
const estadoColors: Record<ModuloEstudiante["estado"], string> = {
  aprobado: "bg-green-100 text-green-700 border-green-200",
  cursando: "bg-blue-100 text-blue-700 border-blue-200",
  "no-cursa": "bg-gray-100 text-gray-500 border-gray-200",
  pendiente: "bg-yellow-100 text-yellow-700 border-yellow-200",
};

// Objeto que define el texto visible para cada estado
const estadoLabels: Record<ModuloEstudiante["estado"], string> = {
  aprobado: "Aprobado",
  cursando: "Cursando",
  "no-cursa": "No cursa",
  pendiente: "Pendiente",
};

// Componente que muestra una tarjeta de módulo
export default function ModulCard({ modulo, moduloEstudiante }: ModulCardProps) {

  // Hook para poder cambiar de página
  const navigate = useNavigate();

  // Guarda las notas del módulo del estudiante
  const notes = moduloEstudiante.notas;

  // Crea un array con todas las notas posibles
  const notesValors = [
    notes.trimestre1,
    notes.trimestre2,
    notes.trimestre3,
    notes.ordinaria,
    notes.extraordinaria,
  ]

  // Filtra las notas que no estén definidas
  .filter((n): n is number => n !== undefined);

  // Calcula la nota media si hay notas
  const notaMedia =
    notesValors.length > 0
      // suma todas las notas y las divide por la cantidad
      ? (notesValors.reduce((a, b) => a + b, 0) / notesValors.length).toFixed(1)
      // si no hay notas devuelve null
      : null;

  return (

    // Tarjeta principal del módulo
    <div

      // Al hacer clic navega a la página de detalle del módulo
      onClick={() => navigate(`/estudiante/modulos/${moduloEstudiante.id}`)}

      // Clases de estilo (tarjeta con hover)
      className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 cursor-pointer hover:shadow-md hover:border-indigo-200 transition-all duration-200 group"
    >

      {/* Parte superior con curso y estado */}
      <div className="flex justify-between items-start mb-3">

        {/* Curso y ciclo formativo */}
        <span className="text-xs font-semibold text-indigo-400 uppercase tracking-wider">
          {modulo.curso}º curso · {modulo.cicloFormativo}
        </span>

        {/* Estado del módulo con color */}
        <span
          className={`text-xs font-medium px-2 py-1 rounded-full border ${estadoColors[moduloEstudiante.estado]}`}
        >
          {estadoLabels[moduloEstudiante.estado]}
        </span>

      </div>

      {/* Nombre del módulo */}
      <h3 className="text-gray-800 font-semibold text-base mb-3 group-hover:text-indigo-600 transition-colors">
        {modulo.nombre}
      </h3>

      {/* Muestra la nota media solo si existe */}
      {notaMedia && (
        <div className="flex items-center gap-1 text-sm text-gray-500">
          <span>Nota media:</span>
          <span className="font-semibold text-gray-700">{notaMedia}</span>
        </div>
      )}

      {/* Texto que aparece al pasar el ratón */}
      <div className="mt-3 text-indigo-400 text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity">
        Ver detalle →
      </div>

    </div>
  );
}