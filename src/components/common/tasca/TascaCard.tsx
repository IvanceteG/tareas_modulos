import { useState } from "react";
import type { Tarea } from "../../../types";
import { Pencil, Trash2, Calendar, ClipboardList } from "lucide-react";
import EstatSelector, { ESTATS_TASCA } from "./EstatSelector";
import NotaTasca from "./NotaTasca";

interface TascaCardProps {
  tarea: Tarea;
  onEdit: (tarea: Tarea) => void;
  onDelete: (id: string) => void;
  onCanviEstat: (id: string, nouEstat: Tarea["estado"]) => Promise<void>;
  onCanviNota: (id: string, nota: number | undefined) => Promise<void>;
}

export default function TascaCard({ tarea, onEdit, onDelete, onCanviEstat, onCanviNota }: TascaCardProps) {
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [estatLocal, setEstatLocal] = useState<Tarea["estado"]>(tarea.estado);
  const [isGuardant, setIsGuardant] = useState(false);
  const [errorEstat, setErrorEstat] = useState<string | null>(null);

  const formatDate = (dateStr: string) =>
    new Date(dateStr).toLocaleDateString("es-ES", {
      day: "2-digit", month: "short", year: "numeric",
    });

  const isVencida =
    tarea.fechaVencimiento &&
    estatLocal !== "completada" &&
    new Date(tarea.fechaVencimiento) < new Date();

  const estatConfig = ESTATS_TASCA[estatLocal];

  const handleCanviEstat = async (nouEstat: Tarea["estado"]) => {
    const estatAnterior = estatLocal;
    setEstatLocal(nouEstat);
    setIsGuardant(true);
    setErrorEstat(null);
    try {
      await onCanviEstat(tarea.id, nouEstat);
    } catch {
      setEstatLocal(estatAnterior);
      setErrorEstat("No s'ha pogut guardar el canvi");
    } finally {
      setIsGuardant(false);
    }
  };

  return (
    <div className={`bg-white rounded-xl border shadow-sm p-5 hover:shadow-md transition-all duration-200 group ${estatConfig.cardBorderClass} ${estatLocal === "completada" ? "opacity-80" : ""}`}>

      <div className="flex justify-between items-start mb-3">
        <EstatSelector estat={estatLocal} onCanvi={handleCanviEstat} isGuardant={isGuardant} />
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

      <h3 className={`font-semibold text-base mb-1 transition-colors ${estatLocal === "completada" ? "line-through text-gray-400" : "text-gray-800 group-hover:text-indigo-600"}`}>
        {tarea.titulo}
      </h3>

      {tarea.descripcion && (
        <p className="text-gray-500 text-sm mb-3 line-clamp-2">{tarea.descripcion}</p>
      )}

      {errorEstat && (
        <p className="text-xs text-red-500 mb-2 flex items-center gap-1">⚠ {errorEstat}</p>
      )}

      <div className="flex flex-wrap gap-3 text-xs text-gray-400 mt-3 pt-3 border-t border-gray-50">
        <span className="flex items-center gap-1">
          <ClipboardList size={11} />
          {formatDate(tarea.fechaCreacion)}
        </span>

        {tarea.fechaVencimiento && (
          <span className={`flex items-center gap-1 font-medium ${isVencida ? "text-red-500" : "text-gray-400"}`}>
            <Calendar size={11} />
            {formatDate(tarea.fechaVencimiento)}
            {isVencida && " ⚠️"}
          </span>
        )}

        <span className="ml-auto">
          <NotaTasca
            nota={tarea.nota}
            onGuardar={(novaNota) => onCanviNota(tarea.id, novaNota)}
          />
        </span>
      </div>

      {confirmDelete && (
        <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-sm text-red-700 font-medium mb-3">Segur que vols eliminar aquesta tasca?</p>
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