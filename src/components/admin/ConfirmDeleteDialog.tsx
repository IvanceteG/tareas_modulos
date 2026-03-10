// Importamos el tipo Modulo
import type { Modulo } from "../../types";

// Props que recibe el componente
interface ConfirmDeleteDialogProps {
  modulo: Modulo;               // Módulo que se va a eliminar
  onConfirmar: () => void;      // Callback al confirmar eliminación
  onCancel: () => void;         // Callback al cancelar
  isLoading?: boolean;          // Indica si se está procesando la eliminación
}

export default function ConfirmDeleteDialog({ modulo, onConfirmar, onCancel, isLoading }: ConfirmDeleteDialogProps) {
  return (
    // Overlay que cubre toda la pantalla
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">

      {/* Contenedor del modal */}
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6">

        {/* Icono de advertencia en la parte superior */}
        <div className="flex items-center justify-center w-14 h-14 rounded-full bg-red-100 mx-auto mb-4">
          <svg
            className="w-7 h-7 text-red-600"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 9v4m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"
            />
          </svg>
        </div>

        {/* Título del modal */}
        <h3 className="text-xl font-bold text-gray-800 text-center mb-2">Eliminar módulo</h3>

        {/* Texto descriptivo */}
        <p className="text-gray-500 text-sm text-center mb-1">
          Estás a punto de eliminar el módulo:
        </p>

        {/* Nombre del módulo en negrita */}
        <p className="text-gray-800 font-semibold text-center mb-1">
          "{modulo.nombre}"
        </p>

        {/* Información adicional del módulo */}
        <p className="text-gray-500 text-xs text-center mb-6">
          {modulo.curso}º curso · {modulo.cicloFormativo}
        </p>

        {/* Advertencia sobre la acción irreversible */}
        <div className="bg-amber-50 border border-amber-200 rounded-lg px-4 py-3 mb-6">
          <p className="text-amber-700 text-xs font-medium">
            ⚠️ Esta acción eliminará el módulo de todos los estudiantes del ciclo {modulo.cicloFormativo}. No se puede deshacer.
          </p>
        </div>

        {/* Botones de acción: Cancelar / Confirmar */}
        <div className="flex gap-3">

          {/* Botón cancelar */}
          <button
            type="button"
            onClick={onCancel}
            disabled={isLoading} // Deshabilita si está cargando
            className="flex-1 py-2.5 rounded-lg border border-gray-300 text-sm font-medium text-gray-600 hover:bg-gray-50 transition disabled:opacity-50"
          >
            Cancelar
          </button>

          {/* Botón confirmar eliminación */}
          <button
            type="button"
            onClick={onConfirmar}
            disabled={isLoading} // Deshabilita si está cargando
            className="flex-1 py-2.5 rounded-lg bg-red-600 text-white text-sm font-medium hover:bg-red-700 transition disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <>
                {/* Spinner de carga mientras elimina */}
                <span className="animate-spin rounded-full h-4 w-4 border-b-2 border-white inline-block" />
                Eliminando...
              </>
            ) : (
              "Sí, eliminar"
            )}
          </button>

        </div>
      </div>
    </div>
  );
}