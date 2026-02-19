import { useState } from "react";
import type { Tarea } from "../../../types";
import { Pencil, Trash2, Calendar, ClipboardList, Star } from "lucide-react";
import EstatSelector, { ESTATS_TASCA } from "./EstatSelector";

// Props que necessita la TascaCard
interface TascaCardProps {
  tarea: Tarea;
  onEdit: (tarea: Tarea) => void;
  onDelete: (id: string) => void;
  /** Callback cridat quan l'usuari canvia l'estat directament des de la card */
  onCanviEstat: (id: string, nouEstat: Tarea["estado"]) => Promise<void>;
}

/**
 * TascaCard - Mostra la informació d'una tasca individual.
 *
 * Funcionalitats:
 *  - Badge d'estat interactiu (EstatSelector) per canviar l'estat inline
 *  - Optimistic update: actualitza la UI immediatament i reverteix si hi ha error
 *  - Indicadors visuals diferenciats per estat (vora de color)
 *  - Botons d'editar i eliminar amb confirmació
 *  - Avís visual si la data de venciment ha passat
 */
export default function TascaCard({ tarea, onEdit, onDelete, onCanviEstat }: TascaCardProps) {
  // ─── Estat local ──────────────────────────────────────────────────────────
  const [confirmDelete, setConfirmDelete] = useState(false);

  // Optimistic update: guardem l'estat que es mostra localment
  const [estatLocal, setEstatLocal] = useState<Tarea["estado"]>(tarea.estado);
  const [isGuardant, setIsGuardant] = useState(false);
  const [errorEstat, setErrorEstat] = useState<string | null>(null);

  // ─── Helpers ──────────────────────────────────────────────────────────────

  // Formata una data ISO a format llegible en espanyol
  const formatDate = (dateStr: string) =>
    new Date(dateStr).toLocaleDateString("es-ES", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

  // Comprova si la data de venciment ha passat (i la tasca no està completada)
  const isVencida =
    tarea.fechaVencimiento &&
    estatLocal !== "completada" &&
    new Date(tarea.fechaVencimiento) < new Date();

  // Configuració visual de l'estat actual (colors de la vora de la card)
  const estatConfig = ESTATS_TASCA[estatLocal];

  // ─── Handlers ─────────────────────────────────────────────────────────────

  /**
   * Canvia l'estat amb optimistic update:
   *  1. Actualitza la UI immediatament (sense esperar localStorage)
   *  2. Persisted el canvi al repositori
   *  3. Si falla, reverteix al valor anterior i mostra error
   */
  const handleCanviEstat = async (nouEstat: Tarea["estado"]) => {
    const estatAnterior = estatLocal;
    setEstatLocal(nouEstat);     // Optimistic: actualitza UI de seguida
    setIsGuardant(true);
    setErrorEstat(null);

    try {
      await onCanviEstat(tarea.id, nouEstat);
    } catch {
      setEstatLocal(estatAnterior); // Reverteix si falla
      setErrorEstat("No s'ha pogut guardar el canvi");
    } finally {
      setIsGuardant(false);
    }
  };

  // ─── Render ───────────────────────────────────────────────────────────────
  return (
    <div
      className={`
        bg-white rounded-xl border shadow-sm p-5
        hover:shadow-md transition-all duration-200 group
        ${estatConfig.cardBorderClass}
        ${estatLocal === "completada" ? "opacity-80" : ""}
      `}
    >
      {/* Capçalera: selector d'estat + botons d'acció */}
      <div className="flex justify-between items-start mb-3">

        {/* Selector d'estat inline */}
        <EstatSelector
          estat={estatLocal}
          onCanvi={handleCanviEstat}
          isGuardant={isGuardant}
        />

        {/* Botons editar / eliminar (visibles en hover) */}
        <div className="flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={() => onEdit(tarea)}
            className="p-1.5 rounded-lg text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 transition-colors"
            title="Editar tasca"
          >
            <Pencil size={14} />
          </button>
          <button
            onClick={() => setConfirmDelete(true)}
            className="p-1.5 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors"
            title="Eliminar tasca"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      {/* Títol — ratllat si la tasca és completada */}
      <h3
        className={`
          font-semibold text-base mb-1 transition-colors
          ${estatLocal === "completada"
            ? "line-through text-gray-400"
            : "text-gray-800 group-hover:text-indigo-600"
          }
        `}
      >
        {tarea.titulo}
      </h3>

      {/* Descripció */}
      {tarea.descripcion && (
        <p className="text-gray-500 text-sm mb-3 line-clamp-2">{tarea.descripcion}</p>
      )}

      {/* Error en canviar estat */}
      {errorEstat && (
        <p className="text-xs text-red-500 mb-2 flex items-center gap-1">
          ⚠ {errorEstat}
        </p>
      )}

      {/* Metadades: dates i nota */}
      <div className="flex flex-wrap gap-3 text-xs text-gray-400 mt-3 pt-3 border-t border-gray-50">

        {/* Data de creació */}
        <span className="flex items-center gap-1">
          <ClipboardList size={11} />
          {formatDate(tarea.fechaCreacion)}
        </span>

        {/* Data de venciment (si existeix) */}
        {tarea.fechaVencimiento && (
          <span
            className={`flex items-center gap-1 font-medium ${
              isVencida ? "text-red-500" : "text-gray-400"
            }`}
          >
            <Calendar size={11} />
            {formatDate(tarea.fechaVencimiento)}
            {isVencida && " ⚠️"}
          </span>
        )}

        {/* Nota (si existeix) */}
        {tarea.nota !== undefined && (
          <span className="flex items-center gap-1 text-amber-500 font-semibold ml-auto">
            <Star size={11} />
            {tarea.nota}
          </span>
        )}
      </div>

      {/* Diàleg de confirmació d'eliminació */}
      {confirmDelete && (
        <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-sm text-red-700 font-medium mb-3">
            Segur que vols eliminar aquesta tasca?
          </p>
          <div className="flex gap-2">
            <button
              onClick={() => onDelete(tarea.id)}
              className="px-3 py-1.5 bg-red-600 text-white text-sm font-medium rounded-lg hover:bg-red-700 transition-colors"
            >
              Sí, eliminar
            </button>
            <button
              onClick={() => setConfirmDelete(false)}
              className="px-3 py-1.5 bg-white text-gray-600 text-sm font-medium border border-gray-200 rounded-lg hover:border-gray-300 transition-colors"
            >
              Cancel·lar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
