// Importamos el tipo Modulo
import type { Modulo } from "../../types";

// Props que recibe el componente
interface ModulAdminCardProps {
  modulo: Modulo;                 // Módulo que se va a mostrar
  onEditar: (modulo: Modulo) => void;  // Callback al pulsar editar
  onEliminar: (modulo: Modulo) => void; // Callback al pulsar eliminar
}

// Colores asociados a cada ciclo formativo para el badge
const CICLE_COLORS: Record<string, string> = {
  DAW: "bg-indigo-600/20 text-indigo-400",
  DAM: "bg-emerald-600/20 text-emerald-400",
  ASIR: "bg-orange-600/20 text-orange-400",
  SMR: "bg-purple-600/20 text-purple-400",
};

export default function ModulAdminCard({ modulo, onEditar, onEliminar }: ModulAdminCardProps) {
  return (
    // Card principal del módulo
    <div className="bg-slate-800/50 rounded-xl border border-slate-700 p-4 flex items-center justify-between gap-4 hover:border-indigo-500/50 hover:bg-slate-800 transition-all group">

      {/* Información principal del módulo */}
      <div className="flex items-center gap-3 min-w-0">

        {/* Número de curso en un círculo */}
        <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-slate-700/50 border border-slate-600 flex items-center justify-center">
          <span className="text-lg font-bold text-slate-400">{modulo.curso}</span>
        </div>

        {/* Nombre del módulo y badges */}
        <div className="min-w-0">
          {/* Nombre del módulo */}
          <h3 className="font-semibold text-slate-100 text-sm truncate group-hover:text-indigo-400 transition-colors">
            {modulo.nombre}
          </h3>

          {/* Badges del ciclo y curso */}
          <div className="flex items-center gap-2 mt-0.5">
            {/* Badge con color según el ciclo */}
            <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${CICLE_COLORS[modulo.cicloFormativo] ?? "bg-slate-700 text-slate-400"}`}>
              {modulo.cicloFormativo}
            </span>

            {/* Curso en texto pequeño */}
            <span className="text-xs text-slate-500">{modulo.curso}r curs</span>
          </div>
        </div>
      </div>

      {/* Acciones: Editar y Eliminar */}
      <div className="flex items-center gap-2 flex-shrink-0">

        {/* Botón de editar */}
        <button
          onClick={() => onEditar(modulo)}
          className="p-2 rounded-lg text-slate-500 hover:text-indigo-400 hover:bg-indigo-600/10 transition"
          title="Editar mòdul"
        >
          {/* Icono lápiz */}
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
        </button>

        {/* Botón de eliminar */}
        <button
          onClick={() => onEliminar(modulo)}
          className="p-2 rounded-lg text-slate-500 hover:text-red-400 hover:bg-red-600/10 transition"
          title="Eliminar mòdul"
        >
          {/* Icono papelera */}
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>

      </div>
    </div>
  );
}