// Componente principal para gestionar notas y estado del módulo

// Importa el hook useState de React para manejar estados internos
import { useState } from "react";

// Importa el tipo ModuloEstudiante desde types
import type { ModuloEstudiante } from "../../../types";

// Importa el repositorio que guarda datos en LocalStorage
import { LocalStorageModuloEstudianteRepository } from "../../../data/repositories/LocalStorageModuloEstudianteRepository";

// Importa el componente para introducir notas
import NotaAvaluacio from "./NotaAvaluacio";

// Importa el selector de estado del módulo
import EstatModulSelector from "./EstatModulSelector";

// Define las props que recibirá el componente
interface GestioNotesModulProps {

  // módulo del estudiante que contiene notas, estado, id, etc.
  moduloEstudiante: ModuloEstudiante;

  // función opcional que se ejecuta cuando se guardan cambios
  onGuardat?: (actualizado: ModuloEstudiante) => void;
}

// Crea una instancia del repositorio fuera del componente
// así no se vuelve a crear cada vez que el componente se renderiza
const repo = new LocalStorageModuloEstudianteRepository();

// Componente principal
export default function GestioNotesModul({ moduloEstudiante, onGuardat }: GestioNotesModulProps) {

  // Estado para guardar las notas actuales del módulo
  const [notas, setNotas] = useState(moduloEstudiante.notas);

  // Estado para guardar el estado del módulo (cursando, aprobado, etc.)
  const [estado, setEstado] = useState(moduloEstudiante.estado);

  // Estado que indica si se está guardando en ese momento
  const [guardando, setGuardando] = useState(false);

  // Estado que indica si se ha guardado correctamente
  const [guardado, setGuardado] = useState(false);

  // Función que se ejecuta al pulsar el botón "Guardar"
  const handleGuardar = async () => {

    // activa indicador de guardado
    setGuardando(true);

    try {

      // llama al repositorio para actualizar el módulo en LocalStorage
      const actualizado = await repo.update(moduloEstudiante.id, { notas, estado });

      // si se actualiza correctamente y existe la función onGuardat
      if (actualizado && onGuardat) {

        // avisa al componente padre del cambio
        onGuardat(actualizado);
      }

      // muestra mensaje de guardado correcto
      setGuardado(true);

      // oculta el mensaje después de 3 segundos
      setTimeout(() => setGuardado(false), 3000);

    } catch (err) {

      // si ocurre un error lo muestra en consola
      console.error("Error guardando:", err);

    } finally {

      // se desactiva el estado de guardando
      setGuardando(false);
    }
  };

  // JSX que renderiza el componente
  return (

    // Contenedor principal con estilos de tarjeta
    <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-6">

      {/* Título del panel */}
      <h2 className="text-lg font-bold text-gray-800">Gestión de notas</h2>

      {/* Selector del estado del módulo */}
      <EstatModulSelector estadoActual={estado} onChange={setEstado} />

      {/* Inputs para introducir las notas */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">

        {/* Nota del primer trimestre */}
        <NotaAvaluacio
          label="Trimestre 1"
          value={notas.trimestre1}
          onChange={(v) => setNotas({ ...notas, trimestre1: v })}
        />

        {/* Nota del segundo trimestre */}
        <NotaAvaluacio
          label="Trimestre 2"
          value={notas.trimestre2}
          onChange={(v) => setNotas({ ...notas, trimestre2: v })}
        />

        {/* Nota del tercer trimestre */}
        <NotaAvaluacio
          label="Trimestre 3"
          value={notas.trimestre3}
          onChange={(v) => setNotas({ ...notas, trimestre3: v })}
        />

        {/* Nota ordinaria */}
        <NotaAvaluacio
          label="Ordinaria"
          value={notas.ordinaria}
          onChange={(v) => setNotas({ ...notas, ordinaria: v })}
        />

        {/* Nota extraordinaria */}
        <NotaAvaluacio
          label="Extraordinaria"
          value={notas.extraordinaria}
          onChange={(v) => setNotas({ ...notas, extraordinaria: v })}
        />

      </div>

      {/* Botón para guardar cambios */}
      <div className="flex items-center gap-3">

        <button

          // ejecuta la función guardar
          onClick={handleGuardar}

          // desactiva el botón mientras se está guardando
          disabled={guardando}

          // estilos del botón
          className="px-6 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 disabled:opacity-50 transition-all"
        >

          {/* cambia el texto según si está guardando */}
          {guardando ? "Guardando..." : "Guardar cambios"}

        </button>

        {/* mensaje que aparece cuando se guarda correctamente */}
        {guardado && (
          <span className="text-sm text-green-600 font-medium">
            ✓ Guardado correctamente
          </span>
        )}

      </div>
    </div>
  );
}