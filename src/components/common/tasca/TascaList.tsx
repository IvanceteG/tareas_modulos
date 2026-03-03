import { useState, useEffect, useCallback, useMemo } from "react";
import type { Tarea } from "../../../types";
import { LocalStorageTareaRepository } from "../../../data/repositories/LocalStorageTareaRepository";
import TascaCard from "./TascaCard";
import TascaForm from "./TascaForm";
import FiltreTasques from "./FiltreTasques";
import { ESTATS_TASCA } from "./EstatSelector";
import { Plus, ClipboardX } from "lucide-react";

interface TascaListProps {
  moduloId: string;
  estudianteId: string;
}

// Instancia única fuera del componente
const tareaRepo = new LocalStorageTareaRepository();

export default function TascaList({ moduloId, estudianteId }: TascaListProps) {
  const [tareas, setTareas] = useState<Tarea[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [formObert, setFormObert] = useState(false);
  const [tareaEditant, setTareaEditant] = useState<Tarea | undefined>(undefined);

  // Filtros y ordenación
  const [filtreEstat, setFiltreEstat] = useState<"tots" | Tarea["estado"]>("tots");
  const [dataInici, setDataInici] = useState("");
  const [dataFi, setDataFi] = useState("");
  const [ordenacio, setOrdenacio] = useState<"fechaCreacion" | "fechaVencimiento" | "estado" | "titulo" | "nota">("fechaCreacion");
  const [direccio, setDireccio] = useState<"asc" | "desc">("desc");

  const carregarTareas = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const totas = await tareaRepo.getByModuloId(moduloId);
      const delEstudiant = totas.filter((t) => t.estudianteId === estudianteId);
      setTareas(delEstudiant);
    } catch (err) {
      console.error("Error cargando tareas:", err);
      setError("No s'han pogut carregar les tasques.");
    } finally {
      setIsLoading(false);
    }
  }, [moduloId, estudianteId]);

  useEffect(() => {
    carregarTareas();
  }, [carregarTareas]);

  const obrirFormCrear = () => { setTareaEditant(undefined); setFormObert(true); };
  const obrirFormEditar = (tarea: Tarea) => { setTareaEditant(tarea); setFormObert(true); };
  const tancarForm = () => { setFormObert(false); setTareaEditant(undefined); };

  const handleGuardar = async (
    dades: Omit<Tarea, "id" | "fechaCreacion" | "moduloId" | "estudianteId">
  ) => {
    try {
      if (tareaEditant) {
        await tareaRepo.update(tareaEditant.id, dades);
      } else {
        await tareaRepo.create({
          ...dades, moduloId, estudianteId,
          fechaCreacion: new Date().toISOString(),
        });
      }
      tancarForm();
      await carregarTareas();
    } catch (err) {
      console.error("Error guardando tarea:", err);
      setError("Error en guardar la tasca.");
    }
  };

  const handleEliminar = async (id: string) => {
    try {
      await tareaRepo.delete(id);
      await carregarTareas();
    } catch (err) {
      console.error("Error eliminando tarea:", err);
      setError("Error en eliminar la tasca.");
    }
  };

  const handleCanviEstat = async (id: string, nouEstat: Tarea["estado"]) => {
    await tareaRepo.update(id, { estado: nouEstat });
    setTareas((prev) => prev.map((t) => (t.id === id ? { ...t, estado: nouEstat } : t)));
  };

  const handleCanviNota = async (id: string, nota: number | undefined) => {
    await tareaRepo.update(id, { nota });
    setTareas((prev) => prev.map((t) => (t.id === id ? { ...t, nota } : t)));
  };

  // Filtrado y ordenación con useMemo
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

    // Filtro por fecha fin
    if (dataFi) {
      result = result.filter((t) => new Date(t.fechaCreacion) <= new Date(dataFi + "T23:59:59"));
    }

    // Ordenación
    const estatOrdre: Record<Tarea["estado"], number> = {
      "pendiente": 0, "en-progreso": 1, "completada": 2,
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

  const comptadors = (["pendiente", "en-progreso", "completada"] as Tarea["estado"][]).map(
    (estat) => ({
      estat,
      count: tareas.filter((t) => t.estado === estat).length,
      config: ESTATS_TASCA[estat],
    })
  );

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-16">
        <div className="animate-spin rounded-full h-9 w-9 border-b-2 border-indigo-600" />
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-wrap justify-between items-start gap-4 mb-6">
        <div>
          <h3 className="text-xl font-bold text-gray-800">Tasques del mòdul</h3>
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
          Nova tasca
        </button>
      </div>

      {/* Filtros de tareas */}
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

      {error && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700">
          {error}
        </div>
      )}

      {tareasFiltrades.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-gray-400">
          <ClipboardX size={40} className="mb-3 opacity-40" />
          <p className="text-base font-medium">
            {tareas.length === 0 ? "Encara no hi ha tasques" : "No hay tareas con estos filtros"}
          </p>
          <p className="text-sm mt-1">
            {tareas.length === 0 ? "Crea la teva primera tasca amb el botó de dalt" : "Prueba a cambiar los filtros"}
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