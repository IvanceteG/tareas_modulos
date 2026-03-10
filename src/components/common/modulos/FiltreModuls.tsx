// Importa solo el tipo ModuloEstudiante desde el archivo types
import type { ModuloEstudiante } from "../../../types";

// Define las propiedades (props) que recibirá el componente
interface FiltreModulsProps {

  // filtro para el curso: puede ser "tots" (todos), 1 o 2
  filtreCurs: "tots" | 1 | 2;

  // filtro por estado: puede ser "tots" o uno de los estados de ModuloEstudiante
  filtreEstat: "tots" | ModuloEstudiante["estado"];

  // tipo de ordenación de los módulos
  ordenacio: "nom" | "curs" | "estat" | "nota";

  // función que se ejecuta cuando cambia el filtro de curso
  onFiltreCursChange: (curs: "tots" | 1 | 2) => void;

  // función que se ejecuta cuando cambia el filtro de estado
  onFiltreEstatChange: (estat: "tots" | ModuloEstudiante["estado"]) => void;

  // función que se ejecuta cuando cambia la ordenación
  onOrdenacioChange: (ordenacio: "nom" | "curs" | "estat" | "nota") => void;
}

// Componente principal que recibe todas las props
export default function FiltreModuls({
  filtreCurs,
  filtreEstat,
  ordenacio,
  onFiltreCursChange,
  onFiltreEstatChange,
  onOrdenacioChange,
}: FiltreModulsProps) {

  // JSX que renderiza los filtros
  return (

    // Contenedor principal con flex, separación entre elementos y margen inferior
    <div className="flex flex-wrap gap-4 mb-6">

      {/* Filtro por curso */}
      <div className="flex flex-col gap-1">

        {/* Texto etiqueta */}
        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
          Filtrar por curso
        </label>

        {/* Contenedor de botones */}
        <div className="flex gap-2">

          {/* Recorre el array y crea un botón para cada curso */}
          {(["tots", 1, 2] as const).map((curs) => (

            <button
              key={curs} // clave única para React

              // Al hacer clic se llama a la función que cambia el filtro
              onClick={() => onFiltreCursChange(curs)}

              // Clases dinámicas según si está seleccionado o no
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                filtreCurs === curs
                  ? "bg-indigo-600 text-white shadow" // estilo seleccionado
                  : "bg-white text-gray-600 border border-gray-200 hover:border-indigo-300 hover:text-indigo-600" // estilo normal
              }`}
            >

              {/* Texto que se muestra en el botón */}
              {curs === "tots" ? "Todos" : `${curs}º`}

            </button>
          ))}
        </div>
      </div>

      {/* Filtro por estado */}
      <div className="flex flex-col gap-1">

        {/* Etiqueta del selector */}
        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
          Filtrar por estado
        </label>

        {/* Selector desplegable */}
        <select

          // valor seleccionado actualmente
          value={filtreEstat}

          // cuando cambia se llama a la función que actualiza el filtro
          onChange={(e) => onFiltreEstatChange(e.target.value as any)}

          // clases de estilo
          className="px-4 py-2 rounded-lg text-sm font-medium bg-white border border-gray-200 text-gray-600 hover:border-indigo-300 focus:outline-none focus:ring-2 focus:ring-indigo-300"
        >

          {/* Opciones del selector */}
          <option value="tots">Todos</option>
          <option value="cursando">Cursando</option>
          <option value="aprobado">Aprobado</option>
          <option value="pendiente">Pendiente</option>
          <option value="no-cursa">No cursa</option>

        </select>
      </div>

      {/* Ordenación */}
      <div className="flex flex-col gap-1">

        {/* Etiqueta */}
        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
          Ordenar por
        </label>

        {/* Selector de ordenación */}
        <select

          // valor actual de ordenación
          value={ordenacio}

          // cuando cambia se llama a la función correspondiente
          onChange={(e) => onOrdenacioChange(e.target.value as any)}

          // estilos
          className="px-4 py-2 rounded-lg text-sm font-medium bg-white border border-gray-200 text-gray-600 hover:border-indigo-300 focus:outline-none focus:ring-2 focus:ring-indigo-300"
        >

          {/* Opciones de ordenación */}
          <option value="nom">Nombre</option>
          <option value="curs">Curso</option>
          <option value="estat">Estado</option>
          <option value="nota">Nota</option>

        </select>
      </div>

    </div>
  );
}