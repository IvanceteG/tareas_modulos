// Importa hooks y icono
import { useState } from "react";
import { Star } from "lucide-react";

// Define las props que recibirá el componente
interface NotaTascaProps {
  // Nota actual de la tarea, puede no existir
  nota: number | undefined;

  // Función para guardar la nota, devuelve una promesa
  onGuardar: (nota: number | undefined) => Promise<void>;
}

// Componente principal
export default function NotaTasca({ nota, onGuardar }: NotaTascaProps) {

  // Estado: si se está editando la nota
  const [editant, setEditant] = useState(false);

  // Valor del input de edición
  const [valor, setValor] = useState(nota !== undefined ? String(nota) : "");

  // Estado de guardado (loading)
  const [guardant, setGuardant] = useState(false);

  // Mensaje de error si hay problema
  const [error, setError] = useState<string | null>(null);

  // Función para guardar la nota
  const handleGuardar = async () => {

    // Validación: solo números entre 0 y 10
    if (valor !== "" && (isNaN(Number(valor)) || Number(valor) < 0 || Number(valor) > 10)) {
      setError("Nota entre 0 y 10");
      return;
    }

    // Activar estado de guardado y limpiar errores
    setGuardant(true);
    setError(null);

    try {
      // Llama a la función onGuardar pasando el valor numérico o undefined
      await onGuardar(valor !== "" ? Number(valor) : undefined);

      // Si guarda correctamente, salir del modo edición
      setEditant(false);
    } catch {
      // Si hay error al guardar, mostrar mensaje
      setError("Error al guardar");
    } finally {
      // Desactivar loading
      setGuardant(false);
    }
  };

  // Si NO estamos editando, mostramos solo la nota como botón
  if (!editant) {
    return (
      <button
        onClick={() => setEditant(true)} // Al hacer click, activar edición
        className="flex items-center gap-1 text-xs font-semibold text-amber-500 hover:text-amber-600 transition-colors"
        title="Editar nota"
      >
        {/* Icono de estrella */}
        <Star size={11} />

        {/* Mostrar la nota o "Sin nota" si está vacío */}
        {nota !== undefined ? nota : "Sin nota"}
      </button>
    );
  }

  // Si estamos editando, mostramos input y botones
  return (
    <div className="flex items-center gap-1.5">

      {/* Input numérico para la nota */}
      <input
        type="number"
        min={0}
        max={10}
        step={0.1} // permite decimales
        value={valor}
        onChange={(e) => setValor(e.target.value)} // actualizar valor
        placeholder="0-10"
        className="w-16 px-2 py-1 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-300"
        autoFocus
      />

      {/* Botón para guardar la nota */}
      <button
        onClick={handleGuardar}
        disabled={guardant} // deshabilitado si está guardando
        className="text-xs px-2 py-1 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50"
      >
        {guardant ? "..." : "OK"} {/* Muestra ... mientras guarda */}
      </button>

      {/* Botón para cancelar edición */}
      <button
        onClick={() => { setEditant(false); setError(null); }} // cerrar edición y limpiar error
        className="text-xs px-2 py-1 bg-white border border-gray-200 text-gray-600 rounded-lg hover:border-gray-300"
      >
        ✕
      </button>

      {/* Mostrar mensaje de error */}
      {error && <span className="text-xs text-red-500">{error}</span>}
    </div>
  );
}