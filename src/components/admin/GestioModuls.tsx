// Importa hooks de React: useState para estados, useEffect para efectos, useCallback para evitar recrear funciones
import { useState, useEffect, useCallback } from "react";

// Importa los tipos necesarios para tipar los datos
import type { Modulo, CicloFormativo } from "../../types";

// Repositorios para acceder a los datos persistidos en localStorage
import { LocalStorageModuloRepository } from "../../data/repositories/LocalStorageModuloRepository";
import { LocalStorageModuloEstudianteRepository } from "../../data/repositories/LocalStorageModuloEstudianteRepository";
import { LocalStorageUsuarioRepository } from "../../data/repositories/LocalStorageUsuarioRepository";

// Componentes hijos para renderizar las tarjetas y los modales
import ModulAdminCard from "./ModulAdminCard";
import ModulForm from "./ModulForm";
import ConfirmDeleteDialog from "./ConfirmDeleteDialog";

// Array de ciclos formativos disponibles para filtrar la lista
const CICLES: CicloFormativo[] = ["DAW", "DAM", "ASIR", "SMR"];

// Nombres completos de los ciclos para mostrar debajo del selector
const CICLE_LABELS: Record<CicloFormativo, string> = {
  DAW: "Desarrollo de Aplicaciones Web",
  DAM: "Desarrollo de Aplicaciones Multiplataforma",
  ASIR: "Administración de Sistemas Informáticos en Red",
  SMR: "Sistemas Microinformáticos y Redes",
};

// Tipo discriminado para el estado del modal.
// El campo 'tipus' actúa como discriminador: TypeScript sabe qué propiedades extra tiene según su valor
type Modal =
  | { tipus: "crear" }                       // Sin datos extra: solo se muestra el formulario vacío
  | { tipus: "editar"; modulo: Modulo }       // Con datos del módulo a editar
  | { tipus: "eliminar"; modulo: Modulo }     // Con datos del módulo a eliminar
  | null;                                    // null = ningún modal abierto

// Instancias únicas fuera del componente para evitar recreación en cada render
const modulRepo = new LocalStorageModuloRepository();
const modulEstudiantRepo = new LocalStorageModuloEstudianteRepository();
const usuarioRepo = new LocalStorageUsuarioRepository();

export default function GestioModuls() {
  const [cicleSeleccionat, setCicleSeleccionat] = useState<CicloFormativo>("DAW");
  const [moduls, setModuls] = useState<Modulo[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [modal, setModal] = useState<Modal>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorModal, setErrorModal] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // ── Carrega mòduls del cicle seleccionat ──────────────────────────────
  const carregarModuls = useCallback(async () => {
    setIsLoading(true);
    try {
      const tots = await modulRepo.getAll();
      setModuls(tots.filter((m) => m.cicloFormativo === cicleSeleccionat));
    } finally {
      setIsLoading(false);
    }
  }, [cicleSeleccionat]);

  useEffect(() => {
    carregarModuls();
  }, [carregarModuls]);

  const mostrarExit = (msg: string) => {
    setSuccessMsg(msg);
    setTimeout(() => setSuccessMsg(null), 3000);
  };

  // ── Crear mòdul ───────────────────────────────────────────────────────
  const handleCrear = async (dades: Omit<Modulo, "id">) => {
    setIsSubmitting(true);
    setErrorModal(null);
    try {
      const tots = await modulRepo.getAll();
      const duplicat = tots.find(
        (m) =>
          m.nombre.toLowerCase() === dades.nombre.toLowerCase() &&
          m.cicloFormativo === dades.cicloFormativo &&
          m.curso === dades.curso
      );
      if (duplicat) {
        setErrorModal("Ya existe un módulo con ese nombre en el mismo ciclo y curso.");
        return;
      }

      const nouModul = await modulRepo.create(dades);

      const estudiants = await usuarioRepo.getAll();
      const estudiantsCicle = estudiants.filter(
        (u) => u.cicloFormativo === dades.cicloFormativo && u.rol === "estudiante"
      );
      for (const estudiant of estudiantsCicle) {
        const jaExisteix = (await modulEstudiantRepo.getByEstudianteId(estudiant.id)).find(
          (me) => me.moduloId === nouModul.id
        );
        if (!jaExisteix) {
          await modulEstudiantRepo.create({
            moduloId: nouModul.id,
            estudianteId: estudiant.id,
            estado: "cursando",
            notas: {},
          });
        }
      }

      setModal(null);
      await carregarModuls();
      mostrarExit(`Módulo "${nouModul.nombre}" creado correctamente.`);
    } catch {
      setErrorModal("Error inesperado al crear el módulo. Inténtalo de nuevo.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // ── Editar mòdul ──────────────────────────────────────────────────────
  const handleEditar = async (dades: Omit<Modulo, "id">) => {
    if (modal?.tipus !== "editar") return;
    setIsSubmitting(true);
    setErrorModal(null);
    try {
      const modulAntic = modal.modulo;

      const tots = await modulRepo.getAll();
      const duplicat = tots.find(
        (m) =>
          m.id !== modulAntic.id &&
          m.nombre.toLowerCase() === dades.nombre.toLowerCase() &&
          m.cicloFormativo === dades.cicloFormativo &&
          m.curso === dades.curso
      );
      if (duplicat) {
        setErrorModal("Ya existe un módulo con ese nombre en el mismo ciclo y curso.");
        return;
      }

      await modulRepo.update(modulAntic.id, dades);

      if (modulAntic.cicloFormativo !== dades.cicloFormativo) {
        const meAntics = await modulEstudiantRepo.getByModuloId(modulAntic.id);
        for (const me of meAntics) {
          await modulEstudiantRepo.delete(me.id);
        }

        const estudiants = await usuarioRepo.getAll();
        const estudiantsCicleNou = estudiants.filter(
          (u) => u.cicloFormativo === dades.cicloFormativo && u.rol === "estudiante"
        );
        for (const estudiant of estudiantsCicleNou) {
          await modulEstudiantRepo.create({
            moduloId: modulAntic.id,
            estudianteId: estudiant.id,
            estado: "cursando",
            notas: {},
          });
        }
      }

      setModal(null);
      await carregarModuls();
      mostrarExit(`Módulo "${dades.nombre}" actualizado correctamente.`);
    } catch {
      setErrorModal("Error inesperado al editar el módulo. Inténtalo de nuevo.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // ── Eliminar mòdul ────────────────────────────────────────────────────
  const handleEliminar = async () => {
    if (modal?.tipus !== "eliminar") return;
    setIsSubmitting(true);
    try {
      const { modulo } = modal;

      const meList = await modulEstudiantRepo.getByModuloId(modulo.id);
      for (const me of meList) {
        await modulEstudiantRepo.delete(me.id);
      }

      await modulRepo.delete(modulo.id);

      setModal(null);
      await carregarModuls();
      mostrarExit(`Módulo "${modulo.nombre}" eliminado correctamente.`);
    } catch {
      // silent
    } finally {
      setIsSubmitting(false);
    }
  };

  const obrirCrear = () => { setErrorModal(null); setModal({ tipus: "crear" }); };
  const obrirEditar = (m: Modulo) => { setErrorModal(null); setModal({ tipus: "editar", modulo: m }); };
  const obrirEliminar = (m: Modulo) => { setModal({ tipus: "eliminar", modulo: m }); };
  const tancarModal = () => { setModal(null); setErrorModal(null); };

  // ── Render ────────────────────────────────────────────────────────────
  return (
    <div>
      {/* Capçalera de la secció */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-white">Gestión de Módulos</h2>
          <p className="text-slate-400 text-sm mt-1">Crea, edita y elimina módulos para cada ciclo formativo</p>
        </div>
        <button
          onClick={obrirCrear}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-indigo-600 text-white text-sm font-medium rounded-xl hover:bg-indigo-700 transition shadow-sm"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
          Nuevo Módulo
        </button>
      </div>

      {/* Missatge d'èxit */}
      {successMsg && (
        <div className="mb-4 bg-emerald-600/10 border border-emerald-500/20 text-emerald-400 text-sm rounded-xl px-4 py-3 flex items-center gap-2">
          <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
          {successMsg}
        </div>
      )}

      {/* Selector de cicle */}
      <div className="flex gap-2 flex-wrap mb-6">
        {CICLES.map((c) => (
          <button
            key={c}
            onClick={() => setCicleSeleccionat(c)}
            className={`px-4 py-2 rounded-xl text-sm font-medium border transition ${
              cicleSeleccionat === c
                ? "bg-indigo-600 text-white border-indigo-600 shadow-sm"
                : "bg-slate-800 text-slate-400 border-slate-700 hover:border-indigo-500 hover:text-indigo-400"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Nom complet del cicle */}
      <p className="text-slate-400 text-sm mb-4">
        Mostrando módulos de: <span className="font-medium text-slate-200">{CICLE_LABELS[cicleSeleccionat]}</span>
      </p>

      {/* Llista de mòduls */}
      {isLoading ? (
        <div className="flex items-center justify-center py-20">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-indigo-500" />
        </div>
      ) : moduls.length === 0 ? (
        <div className="text-center py-20 bg-slate-800/50 rounded-2xl border-2 border-dashed border-slate-700">
          <svg className="w-12 h-12 text-slate-600 mx-auto mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <p className="text-slate-500 font-medium">No hay módulos para {cicleSeleccionat}</p>
          <button onClick={obrirCrear} className="mt-3 text-indigo-400 text-sm hover:underline">
            Crea el primer módulo →
          </button>
        </div>
      ) : (
        <>
          {([1, 2] as const).map((curs) => {
            const modulsCurs = moduls.filter((m) => m.curso === curs).sort((a, b) => a.nombre.localeCompare(b.nombre));
            if (modulsCurs.length === 0) return null;
            return (
              <div key={curs} className="mb-6">
                <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-3">{curs}º curso</h3>
                <div className="space-y-2">
                  {modulsCurs.map((m) => (
                    <ModulAdminCard
                      key={m.id}
                      modulo={m}
                      onEditar={obrirEditar}
                      onEliminar={obrirEliminar}
                    />
                  ))}
                </div>
              </div>
            );
          })}
          <p className="text-xs text-slate-600 mt-2">{moduls.length} módulo{moduls.length !== 1 ? "s" : ""} en total</p>
        </>
      )}

      {/* ── Modal Crear / Editar ── */}
      {(modal?.tipus === "crear" || modal?.tipus === "editar") && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl w-full max-w-md p-6">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-xl font-bold text-white">
                {modal.tipus === "crear" ? "Nuevo módulo" : "Editar módulo"}
              </h3>
              <button onClick={tancarModal} className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-800 transition">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <ModulForm
              modulo={modal.tipus === "editar" ? modal.modulo : undefined}
              onGuardar={modal.tipus === "crear" ? handleCrear : handleEditar}
              onCancel={tancarModal}
              isLoading={isSubmitting}
              error={errorModal}
            />
          </div>
        </div>
      )}

      {/* ── Modal Eliminar ── */}
      {modal?.tipus === "eliminar" && (
        <ConfirmDeleteDialog
          modulo={modal.modulo}
          onConfirmar={handleEliminar}
          onCancel={tancarModal}
          isLoading={isSubmitting}
        />
      )}
    </div>
  );
}