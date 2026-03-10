// Componente selector del estado del módulo

// Importa el tipo ModuloEstudiante desde la carpeta types.
// Solo importa el tipo (no código en ejecución) gracias a "type".
import type { ModuloEstudiante } from "../../../types";

// Define las propiedades (props) que recibirá el componente
interface EstatModulSelectorProps {

  // estadoActual será uno de los valores posibles del campo "estado"
  // dentro del tipo ModuloEstudiante
  estadoActual: ModuloEstudiante["estado"];

  // onChange es una función que se ejecutará cuando cambie el estado.
  // Recibe como parámetro un nuevo estado.
  onChange: (estado: ModuloEstudiante["estado"]) => void;
}

// Objeto que asocia cada estado con clases CSS (Tailwind)
// para definir colores de fondo, texto y borde
const estadoColors: Record<ModuloEstudiante["estado"], string> = {
  aprobado: "bg-green-100 text-green-700 border-green-200",   // verde
  cursando: "bg-blue-100 text-blue-700 border-blue-200",      // azul
  "no-cursa": "bg-gray-100 text-gray-500 border-gray-200",    // gris
  pendiente: "bg-yellow-100 text-yellow-700 border-yellow-200", // amarillo
};

// Objeto que define el texto visible para cada estado
const estadoLabels: Record<ModuloEstudiante["estado"], string> = {
  aprobado: "Aprobado",
  cursando: "Cursando",
  "no-cursa": "No cursa",
  pendiente: "Pendiente",
};

// Componente principal
// Recibe estadoActual y la función onChange desde las props
export default function EstatModulSelector({ estadoActual, onChange }: EstatModulSelectorProps) {

  // Lista de estados posibles que se mostrarán como botones
  const estados: ModuloEstudiante["estado"][] = ["cursando", "aprobado", "pendiente", "no-cursa"];

  // JSX que renderiza el componente
  return (

    // Contenedor principal con flex en columna y separación
    <div className="flex flex-col gap-2">

      {/* Etiqueta del selector */}
      <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
        Estado del módulo
      </label>

      {/* Contenedor de los botones */}
      <div className="flex flex-wrap gap-2">

        {/* Recorre cada estado y crea un botón */}
        {estados.map((estado) => (

          <button
            key={estado} // clave única para React

            // Cuando se hace clic llama a onChange con el nuevo estado
            onClick={() => onChange(estado)}

            // Clases CSS dinámicas
            className={`px-4 py-2 rounded-lg text-sm font-medium border transition-all ${
              
              // Si el estado es el actual → aplica colores del estado
              estadoActual === estado
                ? estadoColors[estado] + " ring-2 ring-offset-1 ring-indigo-300"

                // Si no está seleccionado → estilo normal
                : "bg-white text-gray-500 border-gray-200 hover:border-indigo-200"
            }`}
          >

            {/* Texto visible del botón */}
            {estadoLabels[estado]}

          </button>
        ))}

      </div>
    </div>
  );
}