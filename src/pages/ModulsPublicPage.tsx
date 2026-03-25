// Página pública: cualquier visitante (sin login) puede ver los módulos de cada ciclo.
// Usa publicApiClient que hace login automático con una cuenta demo para obtener el token.
import { useState, useEffect } from "react";
import { publicGet } from "../data/publicApiClient";
import type { Modulo, CicloFormativo } from "../types";
import { BookOpen, GraduationCap, Search } from "lucide-react";

// Ciclos disponibles con su nombre completo y color identificativo
const CICLOS: { id: CicloFormativo; nombre: string; color: string; dot: string }[] = [
  { id: "DAW",  nombre: "Desarrollo de Aplicaciones Web",                 color: "bg-indigo-600",  dot: "bg-indigo-500"  },
  { id: "DAM",  nombre: "Desarrollo de Aplicaciones Multiplataforma",     color: "bg-violet-600",  dot: "bg-violet-500"  },
  { id: "ASIR", nombre: "Administración de Sistemas Informáticos en Red", color: "bg-sky-600",     dot: "bg-sky-500"     },
  { id: "SMR",  nombre: "Sistemas Microinformáticos y Redes",             color: "bg-emerald-600", dot: "bg-emerald-500" },
];

// Mapea la respuesta de la API al tipo Modulo interno
function mapearModulo(m: any): Modulo {
  return {
    id:             m.id,
    nombre:         m.nombre,
    curso:          m.curso,
    cicloFormativo: m.ciclo_formativo,
  };
}

// Elimina módulos duplicados comparando nombre + curso (la BBDD puede tener registros repetidos).
// Conserva solo la primera aparición de cada combinación nombre+curso.
function deduplicar(moduls: Modulo[]): Modulo[] {
  const vistos = new Set<string>();
  return moduls.filter((m) => {
    const clave = `${m.nombre.toLowerCase().trim()}__${m.curso}`;
    if (vistos.has(clave)) return false;
    vistos.add(clave);
    return true;
  });
}

export default function ModulsPublicPage() {
  const [cicloSeleccionat, setCicloSeleccionat] = useState<CicloFormativo>("DAW");
  const [moduls, setModuls]                     = useState<Modulo[]>([]);
  const [isLoading, setIsLoading]               = useState(true);
  const [error, setError]                       = useState<string | null>(null);
  const [cerca, setCerca]                       = useState("");

  // Recarga módulos cada vez que cambia el ciclo seleccionado
  useEffect(() => {
    carregarModuls();
  }, [cicloSeleccionat]);

  const carregarModuls = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await publicGet(`/modulos?ciclo=${cicloSeleccionat}`);
      // Mapeamos y eliminamos duplicados antes de guardar en el estado
      setModuls(deduplicar(data.map(mapearModulo)));
    } catch {
      setError("No se han podido cargar los módulos. Inténtalo de nuevo.");
    } finally {
      setIsLoading(false);
    }
  };

  // Filtra por el texto del buscador (insensible a mayúsculas)
  const modulsFiltrats = moduls.filter((m) =>
    m.nombre.toLowerCase().includes(cerca.toLowerCase())
  );

  const modulsCurs1 = modulsFiltrats.filter((m) => m.curso === 1);
  const modulsCurs2 = modulsFiltrats.filter((m) => m.curso === 2);

  const cicloInfo = CICLOS.find((c) => c.id === cicloSeleccionat)!;

  return (
    <div className="min-h-screen bg-slate-950">

      {/* Cabecera de la página */}
      <div className="border-b border-white/[0.07] bg-slate-900/60 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-6 py-10">
          <div className="flex items-center gap-3 mb-2">
            <GraduationCap size={28} className="text-indigo-400" />
            <h1 className="text-3xl font-bold text-white">Módulos por ciclo formativo</h1>
          </div>
          <p className="text-slate-400 text-base">
            Consulta todas las asignaturas disponibles en cada ciclo. No necesitas cuenta para verlas.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-8">

        {/* Selector de ciclo */}
        <div className="flex flex-wrap gap-3 mb-6">
          {CICLOS.map((c) => (
            <button
              key={c.id}
              onClick={() => { setCicloSeleccionat(c.id); setCerca(""); }}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold border transition-all duration-150 ${
                cicloSeleccionat === c.id
                  ? `${c.color} text-white border-transparent shadow-lg`
                  : "bg-slate-800/60 text-slate-400 border-slate-700/60 hover:border-indigo-500/50 hover:text-slate-200"
              }`}
            >
              {c.id}
            </button>
          ))}
        </div>

        {/* Nombre completo del ciclo seleccionado */}
        <div className="mb-6">
          <h2 className="text-white font-semibold text-xl">{cicloInfo.nombre}</h2>
          <p className="text-slate-500 text-sm mt-0.5">
            Ciclo Formativo de Grado Superior · {cicloSeleccionat}
          </p>
        </div>

        {/* Buscador de módulos */}
        <div className="relative mb-8 max-w-sm">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            value={cerca}
            onChange={(e) => setCerca(e.target.value)}
            placeholder="Buscar módulo..."
            className="w-full pl-9 pr-4 py-2.5 bg-slate-800/60 border border-slate-700/60 rounded-xl text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition"
          />
        </div>

        {/* Estado: cargando */}
        {isLoading && (
          <div className="flex items-center justify-center py-24">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-indigo-500" />
          </div>
        )}

        {/* Estado: error */}
        {error && !isLoading && (
          <div className="text-center py-16">
            <p className="text-red-400 font-medium">{error}</p>
            <button
              onClick={carregarModuls}
              className="mt-3 text-indigo-400 text-sm hover:underline"
            >
              Reintentar
            </button>
          </div>
        )}

        {/* Estado: resultados */}
        {!isLoading && !error && (
          <>
            {modulsFiltrats.length === 0 ? (
              <div className="text-center py-20 text-slate-500">
                <BookOpen size={40} className="mx-auto mb-3 opacity-30" />
                <p className="font-medium">No se encontraron módulos</p>
                {cerca && (
                  <button
                    onClick={() => setCerca("")}
                    className="mt-2 text-indigo-400 text-sm hover:underline"
                  >
                    Limpiar búsqueda
                  </button>
                )}
              </div>
            ) : (
              <div className="space-y-10">

                {/* 1º Curso */}
                {modulsCurs1.length > 0 && (
                  <section>
                    <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4 flex items-center gap-2">
                      <span className="w-5 h-5 bg-slate-800 border border-slate-700 rounded-md flex items-center justify-center text-slate-400 text-[10px] font-bold">1</span>
                      Primer curso
                      <span className="text-slate-600 font-normal normal-case tracking-normal">
                        · {modulsCurs1.length} módulos
                      </span>
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {modulsCurs1.map((m) => (
                        <ModulPublicCard key={m.id} modulo={m} dotClass={cicloInfo.dot} />
                      ))}
                    </div>
                  </section>
                )}

                {/* 2º Curso */}
                {modulsCurs2.length > 0 && (
                  <section>
                    <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4 flex items-center gap-2">
                      <span className="w-5 h-5 bg-slate-800 border border-slate-700 rounded-md flex items-center justify-center text-slate-400 text-[10px] font-bold">2</span>
                      Segundo curso
                      <span className="text-slate-600 font-normal normal-case tracking-normal">
                        · {modulsCurs2.length} módulos
                      </span>
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {modulsCurs2.map((m) => (
                        <ModulPublicCard key={m.id} modulo={m} dotClass={cicloInfo.dot} />
                      ))}
                    </div>
                  </section>
                )}

                <p className="text-xs text-slate-600 pt-2">
                  {modulsFiltrats.length} módulo{modulsFiltrats.length !== 1 ? "s" : ""} en total para {cicloSeleccionat}
                </p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

// Tarjeta individual de módulo — solo muestra información, sin interacción
function ModulPublicCard({ modulo, dotClass }: { modulo: Modulo; dotClass: string }) {
  return (
    <div className="bg-slate-900/60 border border-white/[0.07] rounded-xl p-5 hover:border-indigo-500/30 hover:bg-slate-800/60 transition-all duration-200">

      {/* Ciclo y curso */}
      <div className="flex items-center gap-2 mb-3">
        <span className={`w-2 h-2 rounded-full flex-shrink-0 ${dotClass}`} />
        <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
          {modulo.cicloFormativo} · {modulo.curso}º curso
        </span>
      </div>

      {/* Icono y nombre */}
      <div className="flex items-start gap-3">
        <div className="w-9 h-9 bg-slate-800 border border-slate-700/60 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
          <BookOpen size={16} className="text-slate-400" />
        </div>
        <h3 className="text-slate-200 font-semibold text-sm leading-snug">
          {modulo.nombre}
        </h3>
      </div>
    </div>
  );
}
