import { useState, useEffect, useCallback } from "react";
import type { Tarea } from "../../types";
import { LocalStorageTareaRepository } from "../../data/repositories/LocalStorageTareaRepository";
import TascaCard from "./TascaCard";
import TascaForm from "./TascaForm";
import { Plus, ClipboardX } from "lucide-react";

// Props que necesita la lista de tareas
interface TascaListProps {
  /** ID del módulo del que se mostrarán las tareas */
  moduloId: string;
  /** ID del estudiante autenticado */
  estudianteId: string;
}

/**
 * TascaList - Gestiona y muestra todas las tareas de un módulo concreto.
 * Permite crear, editar y eliminar tareas, y maneja estados de carga y error.
 */
export default function TascaList({ moduloId, estudianteId }: TascaListProps) {
  const [tareas, setTareas] = useState<Tarea[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Controla si el formulario está abierto y qué tarea se edita (null = crear nueva)
  const [formObert, setFormObert] = useState(false);
  const [tareaEditant, setTareaEditant] = useState<Tarea | undefined>(undefined);

  const tareaRepo = new LocalStorageTareaRepository();

  // Carga las tareas del módulo y estudiante desde localStorage
  const carregarTareas = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const totas = await tareaRepo.getByModuloId(moduloId);
      // Filtramos solo las del estudiante actual para no mezclar datos
      const delEstudiant = totas.filter((t) => t.estudianteId === estudianteId);
      setTareas(delEstudiant);
    } catch (err) {
      console.error("Error cargando tareas:", err);
      setError("No se pudieron cargar las tareas. Inténtalo de nuevo.");
    } finally {
      setIsLoading(false);
    }
  }, [moduloId, estudianteId]);

  // Cargamos al montar el componente
  useEffect(() => {
    carregarTareas();
  }, [carregarTareas]);

  // Abre el formulario en modo "nueva tarea"
  const obrirFormCrear = () => {
    setTareaEditant(undefined);
    setFormObert(true);
  };

  // Abre el formulario en modo "editar tarea"
  const obrirFormEditar = (tarea: Tarea) => {
    setTareaEditant(tarea);
    setFormObert(true);
  };

  // Cierra el formulario
  const tancarForm = () => {
    setFormObert(false);
    setTareaEditant(undefined);
  };

  /**
   * Crea una tarea nueva o actualiza una existente.
   * Recibe los datos del formulario y los combina con moduloId, estudianteId y fecha.
   */
  const handleGuardar = async (
    dades: Omit<Tarea, "id" | "fechaCreacion" | "moduloId" | "estudianteId">
  ) => {
    try {
      if (tareaEditant) {
        // MODO EDICIÓN: actualiza la tarea existente
        await tareaRepo.update(tareaEditant.id, dades);
      } else {
        // MODO CREACIÓ: crea una tarea nueva con fecha actual
        await tareaRepo.create({
          ...dades,
          moduloId,
          estudianteId,
          fechaCreacion: new Date().toISOString(),
        });
      }
      tancarForm();
      await carregarTareas(); // Refresca la lista
    } catch (err) {
      console.error("Error guardando tarea:", err);
      setError("Error al guardar la tarea. Inténtalo de nuevo.");
    }
  };

  /**
   * Elimina una tarea por su ID y refresca la lista.
   */
  const handleEliminar = async (id: string) => {
    try {
      await tareaRepo.delete(id);
      await carregarTareas(); // Refresca la lista
    } catch (err) {
      console.error("Error eliminando tarea:", err);
      setError("Error al eliminar la tarea. Inténtalo de nuevo.");
    }
  };

  // ─── Renderizado ──────────────────────────────────────────────────────────

  // Estado: cargando
  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-16">
        <div className="animate-spin rounded-full h-9 w-9 border-b-2 border-indigo-600" />
      </div>
    );
  }

  return (
    <div>
      {/* Cabecera: título + botón "Nova Tasca" */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h3 className="text-xl font-bold text-gray-800">Tareas del módulo</h3>
          <p className="text-gray-500 text-sm mt-0.5">
            {tareas.length === 0
              ? "Aún no hay tareas"
              : `${tareas.length} tarea${tareas.length !== 1 ? "s" : ""}`}
          </p>
        </div>
        <button
          onClick={obrirFormCrear}
          className="flex items-center gap-2 px-4 py-2.5 bg-indigo-600 text-white text-sm font-semibold rounded-lg hover:bg-indigo-700 transition-colors shadow-sm"
        >
          <Plus size={16} />
          Nova tasca
        </button>
      </div>

      {/* Mensaje de error (si lo hay) */}
      {error && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700">
          {error}
        </div>
      )}

      {/* Lista de tareas o mensaje vacío */}
      {tareas.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-gray-400">
          <ClipboardX size={40} className="mb-3 opacity-40" />
          <p className="text-base font-medium">No hay tareas todavía</p>
          <p className="text-sm mt-1">Crea tu primera tarea con el botón de arriba</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {tareas.map((tarea) => (
            <TascaCard
              key={tarea.id}
              tarea={tarea}
              onEdit={obrirFormEditar}
              onDelete={handleEliminar}
            />
          ))}
        </div>
      )}

      {/* Modal del formulario (crear / editar) */}
      {formObert && (
        <TascaForm
          tareaInicial={tareaEditant}
          onSave={handleGuardar}
          onCancel={tancarForm}
        />
      )}
    </div>
  );
}
