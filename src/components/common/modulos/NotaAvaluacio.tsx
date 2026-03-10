// Componente input para cada evaluación del módulo

// Define las props que recibirá el componente
interface NotaAvaluacioProps {

  // Texto que se mostrará como etiqueta del input
  label: string;

  // Valor de la nota (puede ser un número o undefined si no hay nota)
  value: number | undefined;

  // Función que se ejecuta cuando cambia el valor del input
  onChange: (value: number | undefined) => void;
}

// Componente principal
export default function NotaAvaluacio({ label, value, onChange }: NotaAvaluacioProps) {

  // Función que se ejecuta cuando el usuario cambia el valor del input
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {

    // Obtiene el valor escrito en el input
    const val = e.target.value;

    // Si el input está vacío, se guarda como undefined
    if (val === "") {
      onChange(undefined);
      return;
    }

    // Convierte el valor a número
    const num = parseFloat(val);

    // Comprueba que sea un número válido entre 0 y 10
    if (!isNaN(num) && num >= 0 && num <= 10) {

      // Si es válido se envía al componente padre
      onChange(num);
    }
  };

  return (

    // Contenedor del input y la etiqueta
    <div className="flex flex-col gap-1">

      {/* Etiqueta del campo */}
      <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
        {label}
      </label>

      {/* Input para introducir la nota */}
      <input
        type="number"        // campo numérico
        min={0}              // valor mínimo permitido
        max={10}             // valor máximo permitido
        step={0.1}           // incremento decimal

        // si value es undefined muestra string vacío
        value={value ?? ""}

        // ejecuta la función cuando cambia
        onChange={handleChange}

        // placeholder cuando no hay valor
        placeholder="—"

        // estilos con Tailwind
        className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-300"
      />
    </div>
  );
}