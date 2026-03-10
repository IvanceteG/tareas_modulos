// Importamos React y tipos necesarios
import { useState, useEffect } from "react";
import type { Modulo, CicloFormativo } from "../../types";

// Props que recibe el formulario
interface ModulFormProps {
  modulo?: Modulo; // Si se pasa, el formulario está en modo edición
  onGuardar: (datos: Omit<Modulo, "id">) => void; // Callback al guardar
  onCancel: () => void; // Callback al cancelar
  isLoading?: boolean; // Flag para mostrar spinner y deshabilitar botones
  error?: string | null; // Mensaje de error global
}

// Lista de ciclos formativos disponibles
const CICLOS: CicloFormativo[] = ["DAW", "DAM", "ASIR", "SMR"];

// Etiquetas descriptivas de cada ciclo
const CICLO_LABELS: Record<CicloFormativo, string> = {
  DAW: "Desarrollo de Aplicaciones Web",
  DAM: "Desarrollo de Aplicaciones Multiplataforma",
  ASIR: "Administración de Sistemas Informáticos en Red",
  SMR: "Sistemas Microinformáticos y Redes",
};

// Componente principal del formulario
export default function ModulForm({ modulo, onGuardar, onCancel, isLoading, error }: ModulFormProps) {
  // Estados locales para inputs
  const [nombre, setNombre] = useState(modulo?.nombre ?? "");
  const [curso, setCurso] = useState<1 | 2>(modulo?.curso ?? 1);
  const [ciclo, setCiclo] = useState<CicloFormativo>(modulo?.cicloFormativo ?? "DAW");
  const [errores, setErrores] = useState<{ nombre?: string }>({}); // Errores de validación

  // Si cambia el módulo (modo edición), rellenamos los inputs
  useEffect(() => {
    if (modulo) {
      setNombre(modulo.nombre);
      setCurso(modulo.curso);
      setCiclo(modulo.cicloFormativo);
    }
  }, [modulo]);

  // Función de validación de formulario
  const validar = (): boolean => {
    const nuevos: typeof errores = {};
    if (!nombre.trim()) nuevos.nombre = "El nombre del módulo es obligatorio";
    setErrores(nuevos);
    return Object.keys(nuevos).length === 0; // Devuelve true si no hay errores
  };

  // Maneja el submit del formulario
  const handleSubmit = () => {
    if (!validar()) return; // No enviar si hay errores
    onGuardar({ nombre: nombre.trim(), curso, cicloFormativo: ciclo }); // Llama al callback
  };

  return (
    <div className="space-y-5">

      {/* Campo: Nombre del módulo */}
      <div>
        <label className="block text-sm font-medium text-gray-200 mb-1">
          Nombre del módulo <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={nombre}
          onChange={(e) => { setNombre(e.target.value); setErrores({}); }}
          placeholder="Ej: Programación, Bases de Datos..."
          className={`w-full px-3 text-gray-200 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 transition ${
            errores.nombre ? "border-red-400 bg-red-50" : "border-gray-300"
          }`}
        />
        {errores.nombre && <p className="text-red-500 text-xs mt-1">{errores.nombre}</p>}
      </div>

      {/* Campo: Curso */}
      <div>
        <label className="block text-sm font-medium text-gray-200 mb-1">
          Curso <span className="text-red-500">*</span>
        </label>
        <div className="flex gap-3">
          {([1, 2] as const).map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCurso(c)}
              className={`flex-1 py-2 text-gray-200 rounded-lg border text-sm font-medium transition ${
                curso === c
                  ? "bg-indigo-600 text-white border-indigo-600"
                  : "bg-white text-gray-600 border-gray-300 hover:border-indigo-300"
              }`}
            >
              {c}º curso
            </button>
          ))}
        </div>
      </div>

      {/* Campo: Ciclo formativo */}
      <div>
        <label className="block text-sm font-medium text-gray-200 mb-1">
          Ciclo formativo <span className="text-red-500">*</span>
        </label>
        <select
          value={ciclo}
          onChange={(e) => setCiclo(e.target.value as CicloFormativo)}
          className="w-full px-3 py-2 border text-gray-200 border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
        >
          {CICLOS.map((c) => (
            <option key={c} value={c}>
              {c} — {CICLO_LABELS[c]}
            </option>
          ))}
        </select>
      </div>

      {/* Error global */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg px-3 py-2">
          {error}
        </div>
      )}

      {/* Botones de acción */}
      <div className="flex gap-3 pt-2">
        {/* Cancelar */}
        <button
          type="button"
          onClick={onCancel}
          disabled={isLoading}
          className="flex-1 py-2 rounded-lg border border-gray-300 text-sm font-medium text-gray-600 hover:bg-gray-50 transition disabled:opacity-50"
        >
          Cancelar
        </button>

        {/* Guardar */}
        <button
          type="button"
          onClick={handleSubmit}
          disabled={isLoading}
          className="flex-1 py-2 rounded-lg bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 transition disabled:opacity-50 flex items-center justify-center gap-2"
        >
          {isLoading ? (
            <>
              <span className="animate-spin rounded-full h-4 w-4 border-b-2 border-white inline-block" />
              Guardando...
            </>
          ) : modulo ? (
            "Actualizar módulo"
          ) : (
            "Crear módulo"
          )}
        </button>
      </div>
    </div>
  );
}