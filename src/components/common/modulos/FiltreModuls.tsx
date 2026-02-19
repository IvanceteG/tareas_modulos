import type { ModuloEstudiante } from "../../../types";

interface FiltreModulsProps {
  filtreCurs: "tots" | 1 | 2;
  filtreEstat: "tots" | ModuloEstudiante["estado"];
  ordenacio: "nom" | "curs" | "estat" | "nota";
  onFiltreCursChange: (curs: "tots" | 1 | 2) => void;
  onFiltreEstatChange: (estat: "tots" | ModuloEstudiante["estado"]) => void;
  onOrdenacioChange: (ordenacio: "nom" | "curs" | "estat" | "nota") => void;
}

export default function FiltreModuls({
  filtreCurs,
  filtreEstat,
  ordenacio,
  onFiltreCursChange,
  onFiltreEstatChange,
  onOrdenacioChange,
}: FiltreModulsProps) {
  return (
    <div className="flex flex-wrap gap-4 mb-6">

      {/* Filtro por curso */}
      <div className="flex flex-col gap-1">
        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
          Filtrar por curso
        </label>
        <div className="flex gap-2">
          {(["tots", 1, 2] as const).map((curs) => (
            <button
              key={curs}
              onClick={() => onFiltreCursChange(curs)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                filtreCurs === curs
                  ? "bg-indigo-600 text-white shadow"
                  : "bg-white text-gray-600 border border-gray-200 hover:border-indigo-300 hover:text-indigo-600"
              }`}
            >
              {curs === "tots" ? "Todos" : `${curs}º`}
            </button>
          ))}
        </div>
      </div>

      {/* Filtro por estado */}
      <div className="flex flex-col gap-1">
        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
          Filtrar por estado
        </label>
        <select
          value={filtreEstat}
          onChange={(e) => onFiltreEstatChange(e.target.value as any)}
          className="px-4 py-2 rounded-lg text-sm font-medium bg-white border border-gray-200 text-gray-600 hover:border-indigo-300 focus:outline-none focus:ring-2 focus:ring-indigo-300"
        >
          <option value="tots">Todos</option>
          <option value="cursando">Cursando</option>
          <option value="aprobado">Aprobado</option>
          <option value="pendiente">Pendiente</option>
          <option value="no-cursa">No cursa</option>
        </select>
      </div>

      {/* Ordenación */}
      <div className="flex flex-col gap-1">
        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
          Ordenar por
        </label>
        <select
          value={ordenacio}
          onChange={(e) => onOrdenacioChange(e.target.value as any)}
          className="px-4 py-2 rounded-lg text-sm font-medium bg-white border border-gray-200 text-gray-600 hover:border-indigo-300 focus:outline-none focus:ring-2 focus:ring-indigo-300"
        >
          <option value="nom">Nombre</option>
          <option value="curs">Curso</option>
          <option value="estat">Estado</option>
          <option value="nota">Nota</option>
        </select>
      </div>
    </div>
  );
}