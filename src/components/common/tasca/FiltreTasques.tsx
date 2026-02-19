import type { Tarea } from "../../../types";

interface FiltreTasquesProps {
  filtreEstat: "tots" | Tarea["estado"];
  dataInici: string;
  dataFi: string;
  ordenacio: "fechaCreacion" | "fechaVencimiento" | "estado" | "titulo" | "nota";
  direccio: "asc" | "desc";
  onFiltreEstatChange: (estat: "tots" | Tarea["estado"]) => void;
  onDataIniciChange: (data: string) => void;
  onDataFiChange: (data: string) => void;
  onOrdenacioChange: (ordenacio: "fechaCreacion" | "fechaVencimiento" | "estado" | "titulo" | "nota") => void;
  onDireccioChange: (direccio: "asc" | "desc") => void;
}

export default function FiltreTasques({
  filtreEstat,
  dataInici,
  dataFi,
  ordenacio,
  direccio,
  onFiltreEstatChange,
  onDataIniciChange,
  onDataFiChange,
  onOrdenacioChange,
  onDireccioChange,
}: FiltreTasquesProps) {
  return (
    <div className="flex flex-wrap gap-4 mb-6 p-4 bg-gray-50 rounded-xl border border-gray-100">

      {/* Filtro por estado */}
      <div className="flex flex-col gap-1">
        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
          Estado
        </label>
        <select
          value={filtreEstat}
          onChange={(e) => onFiltreEstatChange(e.target.value as any)}
          className="px-3 py-2 rounded-lg text-sm bg-white border border-gray-200 text-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-300"
        >
          <option value="tots">Todos</option>
          <option value="pendiente">Pendiente</option>
          <option value="en-progreso">En progreso</option>
          <option value="completada">Completada</option>
        </select>
      </div>

      {/* Filtro por fecha inicio */}
      <div className="flex flex-col gap-1">
        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
          Desde
        </label>
        <input
          type="date"
          value={dataInici}
          onChange={(e) => onDataIniciChange(e.target.value)}
          className="px-3 py-2 rounded-lg text-sm bg-white border border-gray-200 text-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-300"
        />
      </div>

      {/* Filtro por fecha fin */}
      <div className="flex flex-col gap-1">
        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
          Hasta
        </label>
        <input
          type="date"
          value={dataFi}
          onChange={(e) => onDataFiChange(e.target.value)}
          className="px-3 py-2 rounded-lg text-sm bg-white border border-gray-200 text-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-300"
        />
      </div>

      {/* Ordenación */}
      <div className="flex flex-col gap-1">
        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
          Ordenar por
        </label>
        <select
          value={ordenacio}
          onChange={(e) => onOrdenacioChange(e.target.value as any)}
          className="px-3 py-2 rounded-lg text-sm bg-white border border-gray-200 text-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-300"
        >
          <option value="fechaCreacion">Fecha creación</option>
          <option value="fechaVencimiento">Fecha vencimiento</option>
          <option value="estado">Estado</option>
          <option value="titulo">Título</option>
          <option value="nota">Nota</option>
        </select>
      </div>

      {/* Dirección */}
      <div className="flex flex-col gap-1">
        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
          Dirección
        </label>
        <div className="flex gap-2">
          {(["asc", "desc"] as const).map((dir) => (
            <button
              key={dir}
              onClick={() => onDireccioChange(dir)}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                direccio === dir
                  ? "bg-indigo-600 text-white shadow"
                  : "bg-white text-gray-600 border border-gray-200 hover:border-indigo-300"
              }`}
            >
              {dir === "asc" ? "↑ Asc" : "↓ Desc"}
            </button>
          ))}
        </div>
      </div>

      {/* Botón limpiar filtros */}
      <div className="flex flex-col justify-end">
        <button
          onClick={() => {
            onFiltreEstatChange("tots");
            onDataIniciChange("");
            onDataFiChange("");
            onOrdenacioChange("fechaCreacion");
            onDireccioChange("desc");
          }}
          className="px-3 py-2 rounded-lg text-sm text-gray-500 border border-gray-200 bg-white hover:border-gray-300 hover:text-gray-700 transition-all"
        >
          Limpiar
        </button>
      </div>
    </div>
  );
}