import type { Modulo } from "../../types";

interface ModulAdminCardProps {
  modulo: Modulo;
  onEditar: (modulo: Modulo) => void;
  onEliminar: (modulo: Modulo) => void;
}

const CICLE_COLORS: Record<string, string> = {
  DAW: "bg-indigo-100 text-indigo-700",
  DAM: "bg-emerald-100 text-emerald-700",
  ASIX: "bg-orange-100 text-orange-700",
  SMR: "bg-purple-100 text-purple-700",
};

export default function ModulAdminCard({ modulo, onEditar, onEliminar }: ModulAdminCardProps) {
  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 flex items-center justify-between gap-4 hover:border-indigo-200 hover:shadow-md transition-all group">
      {/* Info principal */}
      <div className="flex items-center gap-3 min-w-0">
        {/* Numero de curs */}
        <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-gray-50 border border-gray-200 flex items-center justify-center">
          <span className="text-lg font-bold text-gray-500">{modulo.curso}</span>
        </div>

        <div className="min-w-0">
          <h3 className="font-semibold text-gray-800 text-sm truncate group-hover:text-indigo-700 transition-colors">
            {modulo.nombre}
          </h3>
          <div className="flex items-center gap-2 mt-0.5">
            <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${CICLE_COLORS[modulo.cicloFormativo] ?? "bg-gray-100 text-gray-600"}`}>
              {modulo.cicloFormativo}
            </span>
            <span className="text-xs text-gray-400">{modulo.curso}r curs</span>
          </div>
        </div>
      </div>

      {/* Accions */}
      <div className="flex items-center gap-2 flex-shrink-0">
        <button
          onClick={() => onEditar(modulo)}
          className="p-2 rounded-lg text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 transition"
          title="Editar mòdul"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
        </button>
        <button
          onClick={() => onEliminar(modulo)}
          className="p-2 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition"
          title="Eliminar mòdul"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>
    </div>
  );
}
