// Componente selector del estado del módulo

import type { ModuloEstudiante } from "../../../types";

interface EstatModulSelectorProps {
  estadoActual: ModuloEstudiante["estado"];
  onChange: (estado: ModuloEstudiante["estado"]) => void;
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

export default function EstatModulSelector({ estadoActual, onChange }: EstatModulSelectorProps) {
  const estados: ModuloEstudiante["estado"][] = ["cursando", "aprobado", "pendiente", "no-cursa"];

  return (
    <div className="flex flex-col gap-2">
      <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
        Estado del módulo
      </label>
      <div className="flex flex-wrap gap-2">
        {estados.map((estado) => (
          <button
            key={estado}
            onClick={() => onChange(estado)}
            className={`px-4 py-2 rounded-lg text-sm font-medium border transition-all ${
              estadoActual === estado
                ? estadoColors[estado] + " ring-2 ring-offset-1 ring-indigo-300"
                : "bg-white text-gray-500 border-gray-200 hover:border-indigo-200"
            }`}
          >
            {estadoLabels[estado]}
          </button>
        ))}
      </div>
    </div>
  );
}