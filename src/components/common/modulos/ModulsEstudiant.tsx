// Importa hooks de React para manejar estado y efectos
import { useState, useEffect } from "react";

// Hook personalizado para obtener el usuario autenticado
import { useAuth } from "../../../contexts/AuthContext";

// Repositorios que gestionan los datos guardados en LocalStorage
import { LocalStorageModuloRepository } from "../../../data/repositories/LocalStorageModuloRepository";
import { LocalStorageModuloEstudianteRepository } from "../../../data/repositories/LocalStorageModuloEstudianteRepository";
import { LocalStorageUsuarioRepository } from "../../../data/repositories/LocalStorageUsuarioRepository";

// Importa tipos
import type { Modulo, ModuloEstudiante } from "../../../types";

// Componentes usados en la interfaz
import ModulEstudiantCard from "./ModulEstudiantCard";
import FiltreModuls from "./FiltreModuls";

// Tipo que combina un módulo con su estado para el estudiante
interface ModulAmbEstat {
  modulo: Modulo;
  moduloEstudiante: ModuloEstudiante;
}

// Instancias de repositorios fuera del componente (para no recrearlas cada render)
const modulRepo = new LocalStorageModuloRepository();
const modulEstudiantRepo = new LocalStorageModuloEstudianteRepository();
const usuarioRepo = new LocalStorageUsuarioRepository();

export default function ModulsEstudiant() {

  // Obtiene el usuario autenticado
  const { user } = useAuth();

  // Estado que guarda los módulos combinados con su estado
  const [moduls, setModuls] = useState<ModulAmbEstat[]>([]);

  // Estado de carga
  const [isLoading, setIsLoading] = useState(true);

  // Ciclo formativo del estudiante
  const [cicleFormatiu, setCicleFormatiu] = useState<string>("");

  // Filtros
  const [filtreCurs, setFiltreCurs] = useState<"tots" | 1 | 2>("tots");
  const [filtreEstat, setFiltreEstat] = useState<"tots" | ModuloEstudiante["estado"]>("tots");

  // Tipo de ordenación
  const [ordenacio, setOrdenacio] = useState<"nom" | "curs" | "estat" | "nota">("nom");

  // Se ejecuta cuando cambia el usuario
  useEffect(() => {
    if (!user) return;
    carregarModuls();
  }, [user]);

  // Función que carga los módulos del estudiante
  const carregarModuls = async () => {

    // activa el estado de carga
    setIsLoading(true);

    try {

      // obtiene el usuario real desde el repositorio
      const usuarioReal = await usuarioRepo.getByEmail(user!.email);

      // guarda su ciclo formativo
      if (usuarioReal) setCicleFormatiu(usuarioReal.cicloFormativo);

      // obtiene los módulos del estudiante
      const modulosEstudiante = await modulEstudiantRepo.getByEstudianteId(user!.id);

      // obtiene todos los módulos del sistema
      const todosModulos = await modulRepo.getAll();

      // combina la información del módulo con la del estudiante
      const modulsCombinats: ModulAmbEstat[] = modulosEstudiante
        .map((me) => {

          // busca el módulo correspondiente
          const modulo = todosModulos.find((m) => m.id === me.moduloId);

          // si no existe lo descarta
          if (!modulo) return null;

          // devuelve objeto combinado
          return { modulo, moduloEstudiante: me };
        })

        // elimina valores null
        .filter((m): m is ModulAmbEstat => m !== null);

      // guarda los módulos en el estado
      setModuls(modulsCombinats);

    } catch (error) {

      // muestra error en consola
      console.error("Error cargando módulos:", error);

    } finally {

      // desactiva el loading
      setIsLoading(false);
    }
  };

  // Aplicar filtros
  const modulsFiltrats = moduls.filter((m) => {

    // filtro por curso
    if (filtreCurs !== "tots" && m.modulo.curso !== filtreCurs) return false;

    // filtro por estado
    if (filtreEstat !== "tots" && m.moduloEstudiante.estado !== filtreEstat) return false;

    return true;
  });

  // Orden para estados
  const estadoOrdre: Record<ModuloEstudiante["estado"], number> = {
    cursando: 0,
    pendiente: 1,
    aprobado: 2,
    "no-cursa": 3,
  };

  // Ordenación de módulos
  const modulsOrdenats = [...modulsFiltrats].sort((a, b) => {

    switch (ordenacio) {

      // ordenar por nombre
      case "nom":
        return a.modulo.nombre.localeCompare(b.modulo.nombre);

      // ordenar por curso
      case "curs":
        return a.modulo.curso - b.modulo.curso;

      // ordenar por estado
      case "estat":
        return estadoOrdre[a.moduloEstudiante.estado] - estadoOrdre[b.moduloEstudiante.estado];

      // ordenar por nota
      case "nota": {

        // obtiene nota (ordinaria o trimestre3)
        const notaA = a.moduloEstudiante.notas.ordinaria ?? a.moduloEstudiante.notas.trimestre3 ?? 0;
        const notaB = b.moduloEstudiante.notas.ordinaria ?? b.moduloEstudiante.notas.trimestre3 ?? 0;

        return notaB - notaA;
      }

      default:
        return 0;
    }
  });

  // Pantalla de carga
  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-indigo-600" />
      </div>
    );
  }

  return (
    <div>

      {/* Título */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Mis Módulos</h2>

        {/* Ciclo formativo */}
        {cicleFormatiu && (
          <p className="text-gray-500 text-sm mt-1">
            Ciclo: {cicleFormatiu}
          </p>
        )}
      </div>

      {/* Componente de filtros */}
      <FiltreModuls
        filtreCurs={filtreCurs}
        filtreEstat={filtreEstat}
        ordenacio={ordenacio}
        onFiltreCursChange={setFiltreCurs}
        onFiltreEstatChange={setFiltreEstat}
        onOrdenacioChange={setOrdenacio}
      />

      {/* Si no hay módulos */}
      {modulsOrdenats.length === 0 ? (

        <div className="text-center py-16 text-gray-400">
          <p className="text-lg">No hay módulos para mostrar</p>
          <p className="text-sm mt-1">Prueba a cambiar los filtros</p>
        </div>

      ) : (

        // Grid de tarjetas
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">

          {/* Renderiza cada módulo */}
          {modulsOrdenats.map((m) => (
            <ModulEstudiantCard
              key={m.moduloEstudiante.id}
              modulo={m.modulo}
              moduloEstudiante={m.moduloEstudiante}
            />
          ))}

        </div>
      )}
    </div>
  );
}