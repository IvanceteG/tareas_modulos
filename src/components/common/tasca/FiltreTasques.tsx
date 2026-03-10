// Importa el tipo Tarea desde types
import type { Tarea } from "../../../types";

// Define las props que recibirá el componente
interface FiltreTasquesProps {

  // Filtro por estado de la tarea (todos o un estado específico)
  filtreEstat: "tots" | Tarea["estado"];

  // Fecha inicial del filtro
  dataInici: string;

  // Fecha final del filtro
  dataFi: string;

  // Campo por el que se ordenarán las tareas
  ordenacio: "fechaCreacion" | "fechaVencimiento" | "estado" | "titulo" | "nota";

  // Dirección del orden (ascendente o descendente)
  direccio: "asc" | "desc";

  // Función para cambiar el filtro de estado
  onFiltreEstatChange: (estat: "tots" | Tarea["estado"]) => void;

  // Función para cambiar la fecha inicial
  onDataIniciChange: (data: string) => void;

  // Función para cambiar la fecha final
  onDataFiChange: (data: string) => void;

  // Función para cambiar el tipo de ordenación
  onOrdenacioChange: (ordenacio: "fechaCreacion" | "fechaVencimiento" | "estado" | "titulo" | "nota") => void;

  // Función para cambiar la dirección del orden
  onDireccioChange: (direccio: "asc" | "desc") => void;
}

// Componente principal de filtros de tareas
export default function FiltreTasques({

  // Props recibidas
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

    // Contenedor principal de los filtros
    <div className="flex flex-wrap gap-4 mb-6 p-4 bg-gray-50 rounded-xl border border-gray-100">

      {/* Filtro por estado */}
      <div className="flex flex-col gap-1">

        {/* Etiqueta */}
        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
          Estado
        </label>

        {/* Selector de estado */}
        <select
          value={filtreEstat}

          // Cuando cambia se ejecuta la función que actualiza el filtro
          onChange={(e) => onFiltreEstatChange(e.target.value as any)}

          // estilos
          className="px-3 py-2 rounded-lg text-sm bg-white border border-gray-200 text-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-300"
        >
          <option value="tots">Todos</option>
          <option value="pendiente">Pendiente</option>
          <option value="en-progreso">En progreso</option>
          <option value="completada">Completada</option>
        </select>
      </div>

      {/* Filtro por fecha inicial */}
      <div className="flex flex-col gap-1">

        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
          Desde
        </label>

        <input
          type="date"
          value={dataInici}

          // actualiza la fecha inicial
          onChange={(e) => onDataIniciChange(e.target.value)}

          className="px-3 py-2 rounded-lg text-sm bg-white border border-gray-200 text-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-300"
        />
      </div>

      {/* Filtro por fecha final */}
      <div className="flex flex-col gap-1">

        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
          Hasta
        </label>

        <input
          type="date"
          value={dataFi}

          // actualiza la fecha final
          onChange={(e) => onDataFiChange(e.target.value)}

          className="px-3 py-2 rounded-lg text-sm bg-white border border-gray-200 text-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-300"
        />
      </div>

      {/* Selector de ordenación */}
      <div className="flex flex-col gap-1">

        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
          Ordenar por
        </label>

        <select
          value={ordenacio}

          // cambia el campo de ordenación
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

      {/* Botones para cambiar dirección de orden */}
      <div className="flex flex-col gap-1">

        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
          Dirección
        </label>

        <div className="flex gap-2">

          {/* crea los botones asc y desc */}
          {(["asc", "desc"] as const).map((dir) => (

            <button
              key={dir}

              // cambia la dirección del orden
              onClick={() => onDireccioChange(dir)}

              // estilos según si está seleccionado
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                direccio === dir
                  ? "bg-indigo-600 text-white shadow"
                  : "bg-white text-gray-600 border border-gray-200 hover:border-indigo-300"
              }`}
            >

              {/* texto del botón */}
              {dir === "asc" ? "↑ Asc" : "↓ Desc"}

            </button>
          ))}

        </div>
      </div>

      {/* Botón para limpiar filtros */}
      <div className="flex flex-col justify-end">

        <button
          onClick={() => {

            // reinicia todos los filtros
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