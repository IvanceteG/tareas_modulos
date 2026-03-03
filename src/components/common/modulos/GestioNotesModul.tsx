// Componente principal para gestionar notas y estado del módulo

import { useState } from "react";
import type { ModuloEstudiante } from "../../../types";
import { LocalStorageModuloEstudianteRepository } from "../../../data/repositories/LocalStorageModuloEstudianteRepository";
import NotaAvaluacio from "./NotaAvaluacio";
import EstatModulSelector from "./EstatModulSelector";

interface GestioNotesModulProps {
  moduloEstudiante: ModuloEstudiante;
  onGuardat?: (actualizado: ModuloEstudiante) => void;
}

// Instancia única fuera del componente
const repo = new LocalStorageModuloEstudianteRepository();

export default function GestioNotesModul({ moduloEstudiante, onGuardat }: GestioNotesModulProps) {

  const [notas, setNotas] = useState(moduloEstudiante.notas);
  const [estado, setEstado] = useState(moduloEstudiante.estado);
  const [guardando, setGuardando] = useState(false);
  const [guardado, setGuardado] = useState(false);

  const handleGuardar = async () => {
    setGuardando(true);
    try {
      const actualizado = await repo.update(moduloEstudiante.id, { notas, estado });
      if (actualizado && onGuardat) {
        onGuardat(actualizado);
      }
      setGuardado(true);
      setTimeout(() => setGuardado(false), 3000);
    } catch (err) {
      console.error("Error guardando:", err);
    } finally {
      setGuardando(false);
    }
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-6">
      <h2 className="text-lg font-bold text-gray-800">Gestión de notas</h2>

      {/* Selector de estado */}
      <EstatModulSelector estadoActual={estado} onChange={setEstado} />

      {/* Inputs de notas */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        <NotaAvaluacio
          label="Trimestre 1"
          value={notas.trimestre1}
          onChange={(v) => setNotas({ ...notas, trimestre1: v })}
        />
        <NotaAvaluacio
          label="Trimestre 2"
          value={notas.trimestre2}
          onChange={(v) => setNotas({ ...notas, trimestre2: v })}
        />
        <NotaAvaluacio
          label="Trimestre 3"
          value={notas.trimestre3}
          onChange={(v) => setNotas({ ...notas, trimestre3: v })}
        />
        <NotaAvaluacio
          label="Ordinaria"
          value={notas.ordinaria}
          onChange={(v) => setNotas({ ...notas, ordinaria: v })}
        />
        <NotaAvaluacio
          label="Extraordinaria"
          value={notas.extraordinaria}
          onChange={(v) => setNotas({ ...notas, extraordinaria: v })}
        />
      </div>

      {/* Botón guardar */}
      <div className="flex items-center gap-3">
        <button
          onClick={handleGuardar}
          disabled={guardando}
          className="px-6 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 disabled:opacity-50 transition-all"
        >
          {guardando ? "Guardando..." : "Guardar cambios"}
        </button>
        {guardado && (
          <span className="text-sm text-green-600 font-medium">✓ Guardado correctamente</span>
        )}
      </div>
    </div>
  );
}