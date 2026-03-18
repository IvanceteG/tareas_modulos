// @ts-nocheck
import { useState, useEffect } from "react";
import { useAuth } from "../../../contexts/AuthContext";
import { ApiModuloRepository } from "../../../data/repositories/ApiModuloRepository";
import { ApiModuloEstudianteRepository } from "../../../data/repositories/ApiModuloEstudianteRepository";
import ModulEstudiantCard from "./ModulEstudiantCard";
import FiltreModuls from "./FiltreModuls";

const modulRepo          = new ApiModuloRepository();
const modulEstudiantRepo = new ApiModuloEstudianteRepository();

export default function ModulsEstudiant() {
  const { user } = useAuth();

  const [moduls, setModuls]               = useState([]);
  const [isLoading, setIsLoading]         = useState(true);
  const [cicleFormatiu, setCicleFormatiu] = useState("");
  const [filtreCurs, setFiltreCurs]       = useState("tots");
  const [filtreEstat, setFiltreEstat]     = useState("tots");
  const [ordenacio, setOrdenacio]         = useState("nom");

  useEffect(() => {
    if (!user) return;
    carregarModuls();
  }, [user]);

  const carregarModuls = async () => {
    setIsLoading(true);
    try {
      const modulosEstudiante = await modulEstudiantRepo.getByEstudianteId(user.id);
      const todosModulos      = await modulRepo.getAll();

      if (modulosEstudiante.length > 0) {
        const primerModulo = todosModulos.find(m => m.id === modulosEstudiante[0].moduloId);
        if (primerModulo) setCicleFormatiu(primerModulo.cicloFormativo);
      }

      const modulsCombinats = modulosEstudiante
        .map((me) => {
          const modulo = todosModulos.find((m) => m.id === me.moduloId);
          if (!modulo) return null;
          return { modulo, moduloEstudiante: me };
        })
        .filter((m) => m !== null);

      setModuls(modulsCombinats);
    } catch (error) {
      console.error("Error cargando módulos:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const modulsFiltrats = moduls.filter((m) => {
    if (filtreCurs !== "tots" && m.modulo.curso !== filtreCurs) return false;
    if (filtreEstat !== "tots" && m.moduloEstudiante.estado !== filtreEstat) return false;
    return true;
  });

  const estadoOrdre = { cursando: 0, pendiente: 1, aprobado: 2, "no-cursa": 3 };

  const modulsOrdenats = [...modulsFiltrats].sort((a, b) => {
    switch (ordenacio) {
      case "nom":   return a.modulo.nombre.localeCompare(b.modulo.nombre);
      case "curs":  return a.modulo.curso - b.modulo.curso;
      case "estat": return estadoOrdre[a.moduloEstudiante.estado] - estadoOrdre[b.moduloEstudiante.estado];
      case "nota": {
        const notaA = a.moduloEstudiante.notas.ordinaria ?? a.moduloEstudiante.notas.trimestre3 ?? 0;
        const notaB = b.moduloEstudiante.notas.ordinaria ?? b.moduloEstudiante.notas.trimestre3 ?? 0;
        return notaB - notaA;
      }
      default: return 0;
    }
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-indigo-600" />
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Mis Módulos</h2>
        {cicleFormatiu && (
          <p className="text-gray-500 text-sm mt-1">Ciclo: {cicleFormatiu}</p>
        )}
      </div>

      <FiltreModuls
        filtreCurs={filtreCurs}
        filtreEstat={filtreEstat}
        ordenacio={ordenacio}
        onFiltreCursChange={setFiltreCurs}
        onFiltreEstatChange={setFiltreEstat}
        onOrdenacioChange={setOrdenacio}
      />

      {modulsOrdenats.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <p className="text-lg">No hay módulos para mostrar</p>
          <p className="text-sm mt-1">Prueba a cambiar los filtros</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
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
