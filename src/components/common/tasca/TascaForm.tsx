import { useState, useEffect } from "react";
import type { Tarea } from "../../../types";
import { X } from "lucide-react";

// Props que recibe el formulario
interface TascaFormProps {
  /** Si se pasa una tarea, el formulario actúa en modo edición */
  tareaInicial?: Tarea;
  /** Callback que se ejecuta al guardar (crear o editar) */
  onSave: (dades: Omit<Tarea, "id" | "fechaCreacion" | "moduloId" | "estudianteId">) => void;
  /** Callback para cancelar y cerrar el formulario */
  onCancel: () => void;
}

/**
 * TascaForm - Formulario reutilizable para crear y editar tareas.
 * En modo edición, pre-carga los datos de la tarea recibida.
 * Valida que el título no esté vacío antes de guardar.
 */
export default function TascaForm({ tareaInicial, onSave, onCancel }: TascaFormProps) {
  // Estado del formulario
  const [titol, setTitol] = useState("");
  const [descripcio, setDescripcio] = useState("");
  const [dataVenciment, setDataVenciment] = useState("");
  const [estat, setEstat] = useState<Tarea["estado"]>("pendiente");
  const [nota, setNota] = useState<string>("");
  const [errors, setErrors] = useState<{ titol?: string; nota?: string }>({});

  // Si recibimos una tarea inicial (modo edición), llenamos el formulario
  useEffect(() => {
    if (tareaInicial) {
      setTitol(tareaInicial.titulo);
      setDescripcio(tareaInicial.descripcion || "");
      setDataVenciment(tareaInicial.fechaVencimiento || "");
      setEstat(tareaInicial.estado);
      setNota(tareaInicial.nota !== undefined ? String(tareaInicial.nota) : "");
    }
  }, [tareaInicial]);

  // Valida el formulario y devuelve si es válido
  const validar = (): boolean => {
    const nous: { titol?: string; nota?: string } = {};

    if (!titol.trim()) {
      nous.titol = "El título es obligatorio";
    }

    if (nota !== "" && (isNaN(Number(nota)) || Number(nota) < 0 || Number(nota) > 10)) {
      nous.nota = "La nota debe ser un número entre 0 y 10";
    }

    setErrors(nous);
    return Object.keys(nous).length === 0;
  };

  // Maneja el envío del formulario
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validar()) return;

    onSave({
      titulo: titol.trim(),
      descripcion: descripcio.trim(),
      fechaVencimiento: dataVenciment || undefined,
      estado: estat,
      nota: nota !== "" ? Number(nota) : undefined,
    });
  };

  const esModoEdicio = !!tareaInicial;

  return (
    // Overlay oscuro que cubre la pantalla (modal)
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md">
        
        {/* Cabecera del modal */}
        <div className="flex justify-between items-center px-6 py-4 border-b border-gray-100">
          <h2 className="text-lg font-bold text-gray-800">
            {esModoEdicio ? "Editar tarea" : "Nueva tarea"}
          </h2>
          <button
            onClick={onCancel}
            className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Cuerpo del formulario */}
        <form onSubmit={handleSubmit} className="px-6 py-5 space-y-4">
          
          {/* Campo: Título (obligatorio) */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Título <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={titol}
              onChange={(e) => setTitol(e.target.value)}
              placeholder="Escribe el título de la tarea"
              className={`w-full px-3 py-2 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 transition-colors ${
                errors.titol ? "border-red-400 bg-red-50" : "border-gray-200 bg-gray-50"
              }`}
            />
            {errors.titol && (
              <p className="text-xs text-red-500 mt-1">{errors.titol}</p>
            )}
          </div>

          {/* Campo: Descripción (opcional) */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Descripción
            </label>
            <textarea
              value={descripcio}
              onChange={(e) => setDescripcio(e.target.value)}
              placeholder="Describe en qué consiste la tarea (opcional)"
              rows={3}
              className="w-full px-3 py-2 rounded-lg border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 resize-none transition-colors"
            />
          </div>

          {/* Fila: Fecha vencimiento + Estado */}
          <div className="grid grid-cols-2 gap-3">
            
            {/* Campo: Fecha de vencimiento (opcional) */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                Fecha de vencimiento
              </label>
              <input
                type="date"
                value={dataVenciment}
                onChange={(e) => setDataVenciment(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 transition-colors"
              />
            </div>

            {/* Campo: Estado */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                Estado
              </label>
              <select
                value={estat}
                onChange={(e) => setEstat(e.target.value as Tarea["estado"])}
                className="w-full px-3 py-2 rounded-lg border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 transition-colors"
              >
                <option value="pendiente">Pendiente</option>
                <option value="en-progreso">En progreso</option>
                <option value="completada">Completada</option>
              </select>
            </div>
          </div>

          {/* Campo: Nota (opcional, solo si está editando o completada) */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Nota <span className="text-gray-400 font-normal">(0–10, opcional)</span>
            </label>
            <input
              type="number"
              value={nota}
              onChange={(e) => setNota(e.target.value)}
              placeholder="—"
              min={0}
              max={10}
              step={0.1}
              className={`w-full px-3 py-2 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 transition-colors ${
                errors.nota ? "border-red-400 bg-red-50" : "border-gray-200 bg-gray-50"
              }`}
            />
            {errors.nota && (
              <p className="text-xs text-red-500 mt-1">{errors.nota}</p>
            )}
          </div>

          {/* Botones de acción */}
          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              className="flex-1 py-2.5 bg-indigo-600 text-white text-sm font-semibold rounded-lg hover:bg-indigo-700 transition-colors shadow-sm"
            >
              {esModoEdicio ? "Guardar cambios" : "Crear tarea"}
            </button>
            <button
              type="button"
              onClick={onCancel}
              className="flex-1 py-2.5 bg-white text-gray-600 text-sm font-semibold border border-gray-200 rounded-lg hover:border-gray-300 hover:text-gray-700 transition-colors"
            >
              Cancelar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
