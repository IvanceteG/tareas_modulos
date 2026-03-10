// Importa hooks y tipos necesarios
import { useState } from "react";
import type { Tarea } from "../../../types";
import { Pencil, Trash2, Calendar, ClipboardList } from "lucide-react";
import EstatSelector, { ESTATS_TASCA } from "./EstatSelector";
import NotaTasca from "./NotaTasca";

// Define las props del componente
interface TascaCardProps {
  tarea: Tarea; // La tarea a mostrar
  onEdit: (tarea: Tarea) => void; // Función al editar tarea
  onDelete: (id: string) => void; // Función al eliminar tarea
  onCanviEstat: (id: string, nouEstat: Tarea["estado"]) => Promise<void>; // Cambiar estado
  onCanviNota: (id: string, nota: number | undefined) => Promise<void>; // Cambiar nota
}

// Componente principal
export default function TascaCard({
  tarea,
  onEdit,
  onDelete,
  onCanviEstat,
  onCanviNota
}: TascaCardProps) {

  // Estado para confirmar eliminación
  const [confirmDelete, setConfirmDelete] = useState(false);

  // Estado local del estado de la tarea (para UI inmediata)
  const [estatLocal, setEstatLocal] = useState<Tarea["estado"]>(tarea.estado);

  // Estado de guardado mientras se cambia el estado
  const [isGuardant, setIsGuardant] = useState(false);

  // Mensaje de error al cambiar estado
  const [errorEstat, setErrorEstat] = useState<string | null>(null);

  // Función para formatear fechas a "dd/mmm/yyyy"
  const formatDate = (dateStr: string) =>
    new Date(dateStr).toLocaleDateString("es-ES", {
      day: "2-digit", month: "short", year: "numeric",
    });

  // Determina si la tarea está vencida
  const isVencida =
    tarea.fechaVencimiento &&
    estatLocal !== "completada" &&
    new Date(tarea.fechaVencimiento) < new Date();

  // Configuración visual del estado de la tarea (colores, bordes)
  const estatConfig = ESTATS_TASCA[estatLocal];

  // Función para cambiar el estado de la tarea
  const handleCanviEstat = async (nouEstat: Tarea["estado"]) => {
    const estatAnterior = estatLocal; // Guardamos estado previo
    setEstatLocal(nouEstat); // Cambiamos UI inmediatamente
    setIsGuardant(true); // Mostramos loading
    setErrorEstat(null); // Limpiamos errores

    try {
      await onCanviEstat(tarea.id, nouEstat); // Guardamos en backend/localStorage
    } catch {
      setEstatLocal(estatAnterior); // Si falla, revertimos estado
      setErrorEstat("No se pudo guardar el cambio"); // Mostramos error
    } finally {
      setIsGuardant(false); // Fin del loading
    }
  };

  // Render del card
  return (
    <div
      className={`
        bg-white rounded-xl border shadow-sm p-5 hover:shadow-md transition-all duration-200 group
        ${estatConfig.cardBorderClass} 
        ${estatLocal === "completada" ? "opacity-80" : ""}
      `}
    >
      {/* Cabecera: selector de estado y botones de edición/eliminación */}
      <div className="flex justify-between items-start mb-3">
        <EstatSelector
          estat={estatLocal}
          onCanvi={handleCanviEstat}
          isGuardant={isGuardant}
        />
        <div className="flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
          {/* Botón editar */}
          <button
            onClick={() => onEdit(tarea)}
            className="p-1.5 rounded-lg text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 transition-colors"
            title="Editar tarea"
          >
            <Pencil size={14} />
          </button>

          {/* Botón eliminar */}
          <button
            onClick={() => setConfirmDelete(true)}
            className="p-1.5 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors"
            title="Eliminar tarea"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      {/* Título de la tarea */}
      <h3
        className={`
          font-semibold text-base mb-1 transition-colors
          ${estatLocal === "completada" ? "line-through text-gray-400" : "text-gray-800 group-hover:text-indigo-600"}
        `}
      >
        {tarea.titulo}
      </h3>

      {/* Descripción, opcional */}
      {tarea.descripcion && (
        <p className="text-gray-500 text-sm mb-3 line-clamp-2">{tarea.descripcion}</p>
      )}

      {/* Mensaje de error al cambiar estado */}
      {errorEstat && (
        <p className="text-xs text-red-500 mb-2 flex items-center gap-1">⚠ {errorEstat}</p>
      )}

      {/* Pie del card: fechas y nota */}
      <div className="flex flex-wrap gap-3 text-xs text-gray-400 mt-3 pt-3 border-t border-gray-50">
        {/* Fecha de creación */}
        <span className="flex items-center gap-1">
          <ClipboardList size={11} />
          {formatDate(tarea.fechaCreacion)}
        </span>

        {/* Fecha de vencimiento */}
        {tarea.fechaVencimiento && (
          <span className={`flex items-center gap-1 font-medium ${isVencida ? "text-red-500" : "text-gray-400"}`}>
            <Calendar size={11} />
            {formatDate(tarea.fechaVencimiento)}
            {isVencida && " ⚠️"}
          </span>
        )}

        {/* Nota editable */}
        <span className="ml-auto">
          <NotaTasca
            nota={tarea.nota}
            onGuardar={(novaNota) => onCanviNota(tarea.id, novaNota)}
          />
        </span>
      </div>

      {/* Confirmación de eliminación */}
      {confirmDelete && (
        <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-sm text-red-700 font-medium mb-3">
            ¿Seguro que quieres eliminar esta tarea?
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
              Cancelar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}