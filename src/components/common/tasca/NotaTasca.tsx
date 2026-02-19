import { useState } from "react";
import { Star } from "lucide-react";

interface NotaTascaProps {
  nota: number | undefined;
  onGuardar: (nota: number | undefined) => Promise<void>;
}

export default function NotaTasca({ nota, onGuardar }: NotaTascaProps) {
  const [editant, setEditant] = useState(false);
  const [valor, setValor] = useState(nota !== undefined ? String(nota) : "");
  const [guardant, setGuardant] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGuardar = async () => {
    if (valor !== "" && (isNaN(Number(valor)) || Number(valor) < 0 || Number(valor) > 10)) {
      setError("Nota entre 0 y 10");
      return;
    }
    setGuardant(true);
    setError(null);
    try {
      await onGuardar(valor !== "" ? Number(valor) : undefined);
      setEditant(false);
    } catch {
      setError("Error al guardar");
    } finally {
      setGuardant(false);
    }
  };

  if (!editant) {
    return (
      <button
        onClick={() => setEditant(true)}
        className="flex items-center gap-1 text-xs font-semibold text-amber-500 hover:text-amber-600 transition-colors"
        title="Editar nota"
      >
        <Star size={11} />
        {nota !== undefined ? nota : "Sin nota"}
      </button>
    );
  }

  return (
    <div className="flex items-center gap-1.5">
      <input
        type="number"
        min={0}
        max={10}
        step={0.1}
        value={valor}
        onChange={(e) => setValor(e.target.value)}
        placeholder="0-10"
        className="w-16 px-2 py-1 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-300"
        autoFocus
      />
      <button
        onClick={handleGuardar}
        disabled={guardant}
        className="text-xs px-2 py-1 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50"
      >
        {guardant ? "..." : "OK"}
      </button>
      <button
        onClick={() => { setEditant(false); setError(null); }}
        className="text-xs px-2 py-1 bg-white border border-gray-200 text-gray-600 rounded-lg hover:border-gray-300"
      >
        ✕
      </button>
      {error && <span className="text-xs text-red-500">{error}</span>}
    </div>
  );
}