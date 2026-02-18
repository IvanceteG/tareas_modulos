import { useNavigate } from "react-router-dom";
import type { Modulo, ModuloEstudiante } from "../../../types";

interface ModulCardProps {
  modulo: Modulo;
  moduloEstudiante: ModuloEstudiante;
}

const estadoColors: Record<ModuloEstudiante["estado"], string> = {
  aprobado: "bg-green-100 text-green-700 border-green-200",
  cursando: "bg-blue-100 text-blue-700 border-blue-200",
  "no-cursa": "bg-gray-100 text-gray-500 border-gray-200",
  pendiente: "bg-yellow-100 text-yellow-700 border-yellow-200",
};

const estadoLabels: Record<ModuloEstudiante["estado"], string> = {
  aprobado: "Aprobado",
  cursando: "Cursando",
  "no-cursa": "No cursa",
  pendiente: "Pendiente",
};

export default function ModulCard({ modulo, moduloEstudiante }: ModulCardProps) {
  const navigate = useNavigate();

  const notes = moduloEstudiante.notas;
  const notesValors = [
    notes.trimestre1,
    notes.trimestre2,
    notes.trimestre3,
    notes.ordinaria,
    notes.extraordinaria,
  ].filter((n): n is number => n !== undefined);
  const notaMedia =
    notesValors.length > 0
      ? (notesValors.reduce((a, b) => a + b, 0) / notesValors.length).toFixed(1)
      : null;

  return (
    <div
      onClick={() => navigate(`/estudiante/modulos/${moduloEstudiante.id}`)}
      className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 cursor-pointer hover:shadow-md hover:border-indigo-200 transition-all duration-200 group"
    >
      <div className="flex justify-between items-start mb-3">
        <span className="text-xs font-semibold text-indigo-400 uppercase tracking-wider">
          {modulo.curso}º curso · {modulo.cicloFormativo}
        </span>
        <span
          className={`text-xs font-medium px-2 py-1 rounded-full border ${estadoColors[moduloEstudiante.estado]}`}
        >
          {estadoLabels[moduloEstudiante.estado]}
        </span>
      </div>

      <h3 className="text-gray-800 font-semibold text-base mb-3 group-hover:text-indigo-600 transition-colors">
        {modulo.nombre}
      </h3>

      {notaMedia && (
        <div className="flex items-center gap-1 text-sm text-gray-500">
          <span>Nota media:</span>
          <span className="font-semibold text-gray-700">{notaMedia}</span>
        </div>
      )}

      <div className="mt-3 text-indigo-400 text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity">
        Ver detalle →
      </div>
    </div>
  );
}