import { useState, useEffect } from "react";
import type { Modulo, CicloFormativo } from "../../types";

interface ModulFormProps {
  modulo?: Modulo; // Si se pasa, es edición; si no, es creación
  onGuardar: (dades: Omit<Modulo, "id">) => void;
  onCancel: () => void;
  isLoading?: boolean;
  error?: string | null;
}

const CICLES: CicloFormativo[] = ["DAW", "DAM", "ASIX", "SMR"];

const CICLE_LABELS: Record<CicloFormativo, string> = {
  DAW: "Desarrollo de Aplicaciones Web",
  DAM: "Desarrollo de Aplicaciones Multiplataforma",
  ASIX: "Administración de Sistemas Informáticos en Red",
  SMR: "Sistemas Microinformáticos y Redes",
};

export default function ModulForm({ modulo, onGuardar, onCancel, isLoading, error }: ModulFormProps) {
  const [nom, setNom] = useState(modulo?.nombre ?? "");
  const [curs, setCurs] = useState<1 | 2>(modulo?.curso ?? 1);
  const [cicle, setCicle] = useState<CicloFormativo>(modulo?.cicloFormativo ?? "DAW");
  const [errors, setErrors] = useState<{ nom?: string }>({});

  useEffect(() => {
    if (modulo) {
      setNom(modulo.nombre);
      setCurs(modulo.curso);
      setCicle(modulo.cicloFormativo);
    }
  }, [modulo]);

  const validar = (): boolean => {
    const nous: typeof errors = {};
    if (!nom.trim()) nous.nom = "El nom del mòdul és obligatori";
    setErrors(nous);
    return Object.keys(nous).length === 0;
  };

  const handleSubmit = () => {
    if (!validar()) return;
    onGuardar({ nombre: nom.trim(), curso: curs, cicloFormativo: cicle });
  };

  return (
    <div className="space-y-5">
      {/* Nom del mòdul */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Nom del mòdul <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={nom}
          onChange={(e) => { setNom(e.target.value); setErrors({}); }}
          placeholder="Ej: Programació, Bases de Dades..."
          className={`w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 transition ${
            errors.nom ? "border-red-400 bg-red-50" : "border-gray-300"
          }`}
        />
        {errors.nom && <p className="text-red-500 text-xs mt-1">{errors.nom}</p>}
      </div>

      {/* Curs */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Curs <span className="text-red-500">*</span>
        </label>
        <div className="flex gap-3">
          {([1, 2] as const).map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCurs(c)}
              className={`flex-1 py-2 rounded-lg border text-sm font-medium transition ${
                curs === c
                  ? "bg-indigo-600 text-white border-indigo-600"
                  : "bg-white text-gray-600 border-gray-300 hover:border-indigo-300"
              }`}
            >
              {c}r curs
            </button>
          ))}
        </div>
      </div>

      {/* Cicle formatiu */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Cicle formatiu <span className="text-red-500">*</span>
        </label>
        <select
          value={cicle}
          onChange={(e) => setCicle(e.target.value as CicloFormativo)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
        >
          {CICLES.map((c) => (
            <option key={c} value={c}>
              {c} — {CICLE_LABELS[c]}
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

      {/* Botons */}
      <div className="flex gap-3 pt-2">
        <button
          type="button"
          onClick={onCancel}
          disabled={isLoading}
          className="flex-1 py-2 rounded-lg border border-gray-300 text-sm font-medium text-gray-600 hover:bg-gray-50 transition disabled:opacity-50"
        >
          Cancel·lar
        </button>
        <button
          type="button"
          onClick={handleSubmit}
          disabled={isLoading}
          className="flex-1 py-2 rounded-lg bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 transition disabled:opacity-50 flex items-center justify-center gap-2"
        >
          {isLoading ? (
            <>
              <span className="animate-spin rounded-full h-4 w-4 border-b-2 border-white inline-block" />
              Guardant...
            </>
          ) : modulo ? (
            "Actualitzar mòdul"
          ) : (
            "Crear mòdul"
          )}
        </button>
      </div>
    </div>
  );
}
