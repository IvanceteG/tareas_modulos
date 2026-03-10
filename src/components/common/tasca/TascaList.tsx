// Hooks y tipos
import { useState, useEffect, useCallback, useMemo } from "react";
import type { Tarea } from "../../../types";
import { LocalStorageTareaRepository } from "../../../data/repositories/LocalStorageTareaRepository";
import TascaCard from "./TascaCard";
import TascaForm from "./TascaForm";
import FiltreTasques from "./FiltreTasques";
import { ESTATS_TASCA } from "./EstatSelector";
import { Plus, ClipboardX } from "lucide-react";

// Props que recibe el componente
interface TascaListProps {
  moduloId: string;       // ID del módulo al que pertenecen las tareas
  estudianteId: string;   // ID del estudiante propietario de las tareas
}

// Repositorio único fuera del componente (singleton)
const tareaRepo = new LocalStorageTareaRepository();

export default function TascaList({ moduloId, estudianteId }: TascaListProps) {
  // Estados generales
  const [tareas, setTareas] = useState<Tarea[]>([]);           // Lista de tareas
  const [isLoading, setIsLoading] = useState(true);            // Cargando datos
  const [error, setError] = useState<string | null>(null);     // Mensaje de error
  const [formObert, setFormObert] = useState(false);           // Modal abierto
  const [tareaEditant, setTareaEditant] = useState<Tarea | undefined>(undefined); // Tarea que estamos editando

  // Estados de filtros y ordenación
  const [filtreEstat, setFiltreEstat] = useState<"tots" | Tarea["estado"]>("tots");
  const [dataInici, setDataInici] = useState("");   // Filtrar desde fecha creación
  const [dataFi, setDataFi] = useState("");         // Filtrar hasta fecha creación
  const [ordenacio, setOrdenacio] = useState<"fechaCreacion" | "fechaVencimiento" | "estado" | "titulo" | "nota">("fechaCreacion");
  const [direccio, setDireccio] = useState<"asc" | "desc">("desc");

  // Función para cargar tareas desde el repositorio
  const carregarTareas = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const totas = await tareaRepo.getByModuloId(moduloId);              // Todas las tareas del módulo
      const delEstudiant = totas.filter((t) => t.estudianteId === estudianteId); // Solo las del estudiante
      setTareas(delEstudiant);
    } catch (err) {
      console.error("Error cargando tareas:", err);
      setError("No s'han pogut carregar les tasques.");
    } finally {
      setIsLoading(false);
    }
  }, [moduloId, estudianteId]);

  // Carga inicial de tareas
  useEffect(() => {
    carregarTareas();
  }, [carregarTareas]);

  // Abrir modal en modo creación
  const obrirFormCrear = () => { setTareaEditant(undefined); setFormObert(true); };

  // Abrir modal en modo edición
  const obrirFormEditar = (tarea: Tarea) => { setTareaEditant(tarea); setFormObert(true); };

  // Cerrar modal
  const tancarForm = () => { setFormObert(false); setTareaEditant(undefined); };

  // Guardar tarea (crear o actualizar)
  const handleGuardar = async (
    dades: Omit<Tarea, "id" | "fechaCreacion" | "moduloId" | "estudianteId">
  ) => {
    try {
      if (tareaEditant) {
        await tareaRepo.update(tareaEditant.id, dades); // Actualizar existente
      } else {
        await tareaRepo.create({
          ...dades,
          moduloId,
          estudianteId,
          fechaCreacion: new Date().toISOString(), // Fecha actual
        });
      }
      tancarForm();
      await carregarTareas(); // Recargar lista
    } catch (err) {
      console.error("Error guardando tarea:", err);
      setError("Error en guardar la tasca.");
    }
  };

  // Eliminar tarea
  const handleEliminar = async (id: string) => {
    try {
      await tareaRepo.delete(id);
      await carregarTareas();
    } catch (err) {
      console.error("Error eliminando tarea:", err);
      setError("Error en eliminar la tasca.");
    }
  };

  // Cambiar estado de la tarea
  const handleCanviEstat = async (id: string, nouEstat: Tarea["estado"]) => {
    await tareaRepo.update(id, { estado: nouEstat });
    // Actualizamos localmente sin recargar toda la lista
    setTareas((prev) => prev.map((t) => (t.id === id ? { ...t, estado: nouEstat } : t)));
  };

  // Cambiar nota de la tarea
  const handleCanviNota = async (id: string, nota: number | undefined) => {
    await tareaRepo.update(id, { nota });
    setTareas((prev) => prev.map((t) => (t.id === id ? { ...t, nota } : t)));
  };

  // Filtrar y ordenar tareas (useMemo para optimización)
  const tareasFiltrades = useMemo(() => {
    let result = [...tareas];

    // Filtro por estado
    if (filtreEstat !== "tots") {
      result = result.filter((t) => t.estado === filtreEstat);
    }

    // Filtro por fecha inicio
    if (dataInici) {
      result = result.filter((t) => new Date(t.fechaCreacion) >= new Date(dataInici));
    }

    // Filtro por fecha fin (hasta fin de día)
    if (dataFi) {
      result = result.filter((t) => new Date(t.fechaCreacion) <= new Date(dataFi + "T23:59:59"));
    }

    // Ordenación según criterio
    const estatOrdre: Record<Tarea["estado"], number> = {
      "pendiente": 0,
      "en-progreso": 1,
      "completada": 2,
    };

    result.sort((a, b) => {
      let comp = 0;
      switch (ordenacio) {
        case "fechaCreacion":
          comp = new Date(a.fechaCreacion).getTime() - new Date(b.fechaCreacion).getTime();
          break;
        case "fechaVencimiento":
          comp = (new Date(a.fechaVencimiento || "9999").getTime()) - (new Date(b.fechaVencimiento || "9999").getTime());
          break;
        case "estado":
          comp = estatOrdre[a.estado] - estatOrdre[b.estado];
          break;
        case "titulo":
          comp = a.titulo.localeCompare(b.titulo);
          break;
        case "nota":
          comp = (a.nota ?? -1) - (b.nota ?? -1);
          break;
      }
      return direccio === "asc" ? comp : -comp;
    });

    return result;
  }, [tareas, filtreEstat, dataInici, dataFi, ordenacio, direccio]);

  // Contadores por estado para badges
  const comptadors = (["pendiente", "en-progreso", "completada"] as Tarea["estado"][]).map(
    (estat) => ({
      estat,
      count: tareas.filter((t) => t.estado === estat).length,
      config: ESTATS_TASCA[estat],
    })
  );

  // Estado de carga
  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-16">
        <div className="animate-spin rounded-full h-9 w-9 border-b-2 border-indigo-600" />
      </div>
    );
  }

  return (
    <div>
      {/* Header con título, badges y botón de nueva tarea */}
      <div className="flex flex-wrap justify-between items-start gap-4 mb-6">
        <div>
          <h3 className="text-xl font-bold text-gray-800">Tareas del módulo</h3>
          {tareas.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-2">
              {comptadors.map(({ estat, count, config }) => {
                const { Icon } = config;
                return (
                  <span key={estat} className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-xs font-semibold ${config.badgeClass}`}>
                    <Icon size={11} className={config.iconClass} />
                    {count} {config.label.toLowerCase()}
                  </span>
                );
              })}
            </div>
          )}
        </div>
        <button
          onClick={obrirFormCrear}
          className="flex items-center gap-2 px-4 py-2.5 bg-indigo-600 text-white text-sm font-semibold rounded-lg hover:bg-indigo-700 transition-colors shadow-sm"
        >
          <Plus size={16} />
          Nueva tarea
        </button>
      </div>

      {/* Filtros */}
      <FiltreTasques
        filtreEstat={filtreEstat}
        dataInici={dataInici}
        dataFi={dataFi}
        ordenacio={ordenacio}
        direccio={direccio}
        onFiltreEstatChange={setFiltreEstat}
        onDataIniciChange={setDataInici}
        onDataFiChange={setDataFi}
        onOrdenacioChange={setOrdenacio}
        onDireccioChange={setDireccio}
      />

      {/* Mensaje de error */}
      {error && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700">
          {error}
        </div>
      )}

      {/* Contenido de tareas */}
      {tareasFiltrades.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-gray-400">
          <ClipboardX size={40} className="mb-3 opacity-40" />
          <p className="text-base font-medium">
            {tareas.length === 0 ? "Aún no hay tareas" : "No hay tareas con estos filtros"}
          </p>
          <p className="text-sm mt-1">
            {tareas.length === 0 ? "Crea tu primera tarea con el botón de arriba" : "Prueba a cambiar los filtros"}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {tareasFiltrades.map((tarea) => (
            <TascaCard
              key={tarea.id}
              tarea={tarea}
              onEdit={obrirFormEditar}
              onDelete={handleEliminar}
              onCanviEstat={handleCanviEstat}
              onCanviNota={handleCanviNota}
            />
          ))}
        </div>
      )}

      {/* Modal del formulario */}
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