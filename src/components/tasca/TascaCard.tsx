import { useState } from "react";
import type { Tarea } from "../../types";
import { Pencil, Trash2, Calendar, ClipboardList, Star } from "lucide-react";

// Props que necesita la TascaCard
interface TascaCardProps {
  tarea: Tarea;
  onEdit: (tarea: Tarea) => void;
  onDelete: (id: string) => void;
}

// Colores y etiquetas según el estado de la tarea
const estatColors: Record<Tarea["estado"], string> = {
  pendiente: "bg-yellow-100 text-yellow-700 border-yellow-200",
  "en-progreso": "bg-blue-100 text-blue-700 border-blue-200",
  completada: "bg-green-100 text-green-700 border-green-200",
};

const estatLabels: Record<Tarea["estado"], string> = {
  pendiente: "Pendiente",
  "en-progreso": "En progreso",
  completada: "Completada",
};

/**
 * TascaCard - Muestra la información de una tarea individual.
 * Incluye botones para editar y eliminar con diálogo de confirmación.
 */
export default function TascaCard({ tarea, onEdit, onDelete }: TascaCardProps) {
  // Controla si se muestra el diálogo de confirmación de eliminación
  const [confirmDelete, setConfirmDelete] = useState(false);

  // Formatea una fecha ISO a formato legible en español
  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("es-ES", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  // Comprueba si la fecha de vencimiento ya ha pasado
  const isVencida =
    tarea.fechaVencimiento &&
    tarea.estado !== "completada" &&
    new Date(tarea.fechaVencimiento) < new Date();

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 hover:shadow-md hover:border-indigo-200 transition-all duration-200 group">
      
      {/* Cabecera: estado + botones de acción */}
      <div className="flex justify-between items-start mb-3">
        <span
          className={`text-xs font-medium px-2 py-1 rounded-full border ${estatColors[tarea.estado]}`}
        >
          {estatLabels[tarea.estado]}
        </span>

        {/* Botones editar / eliminar */}
        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={() => onEdit(tarea)}
            className="p-1.5 rounded-lg text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 transition-colors"
            title="Editar tarea"
          >
            <Pencil size={15} />
          </button>
          <button
            onClick={() => setConfirmDelete(true)}
            className="p-1.5 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors"
            title="Eliminar tarea"
          >
            <Trash2 size={15} />
          </button>
        </div>
      </div>

      {/* Título */}
      <h3 className="text-gray-800 font-semibold text-base mb-1 group-hover:text-indigo-600 transition-colors">
        {tarea.titulo}
      </h3>

      {/* Descripción */}
      {tarea.descripcion && (
        <p className="text-gray-500 text-sm mb-3 line-clamp-2">{tarea.descripcion}</p>
      )}

      {/* Metadatos: fechas y nota */}
      <div className="flex flex-wrap gap-3 text-xs text-gray-400 mt-auto">
        {/* Fecha de creación */}
        <span className="flex items-center gap-1">
          <ClipboardList size={12} />
          Creada: {formatDate(tarea.fechaCreacion)}
        </span>

        {/* Fecha de vencimiento (si existe) */}
        {tarea.fechaVencimiento && (
          <span
            className={`flex items-center gap-1 font-medium ${
              isVencida ? "text-red-500" : "text-gray-400"
            }`}
          >
            <Calendar size={12} />
            Vence: {formatDate(tarea.fechaVencimiento)}
            {isVencida && " ⚠️"}
          </span>
        )}

        {/* Nota (si existe) */}
        {tarea.nota !== undefined && (
          <span className="flex items-center gap-1 text-amber-500 font-semibold">
            <Star size={12} />
            Nota: {tarea.nota}
          </span>
        )}
      </div>

      {/* Diálogo de confirmación de eliminación */}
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
