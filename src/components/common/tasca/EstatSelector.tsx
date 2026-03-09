import type { Tarea } from "../../../types"; 
// Tipo TypeScript que define la estructura de una tarea

import { Clock, Loader, CheckCircle2, ChevronDown } from "lucide-react"; 
// Iconos de la librería Lucide React

import { useState, useRef, useEffect } from "react"; 
// Hooks de React para estado, referencias a DOM y efectos

// Configuración de cada estado de tarea
export const ESTATS_TASCA: Record<Tarea["estado"], {
  label: string; // Texto visible
  badgeClass: string; // Clases Tailwind para el badge
  cardBorderClass: string; // Clases Tailwind para el borde de la card
  Icon: React.ElementType; // Icono correspondiente
  iconClass: string; // Clases para el color del icono
}> = {
  pendiente: {
    label: "Pendiente",
    badgeClass: "bg-yellow-50 text-yellow-700 border-yellow-200",
    cardBorderClass: "border-yellow-100 hover:border-yellow-300",
    Icon: Clock,
    iconClass: "text-yellow-500",
  },
  "en-progreso": {
    label: "En progreso",
    badgeClass: "bg-blue-50 text-blue-700 border-blue-200",
    cardBorderClass: "border-blue-100 hover:border-blue-300",
    Icon: Loader,
    iconClass: "text-blue-500",
  },
  completada: {
    label: "Completada",
    badgeClass: "bg-green-50 text-green-700 border-green-200",
    cardBorderClass: "border-green-100 hover:border-green-300",
    Icon: CheckCircle2,
    iconClass: "text-green-500",
  },
};

// Orden natural de los estados (para el dropdown)
const ORDRE_ESTATS: Tarea["estado"][] = ["pendiente", "en-progreso", "completada"];

// Props del componente
interface EstatSelectorProps {
  estat: Tarea["estado"]; // Estado actual
  onCanvi: (nouEstat: Tarea["estado"]) => void; // Callback al cambiar estado
  isGuardant?: boolean; // Si está guardando (optimistic update)
}

// Componente principal
export default function EstatSelector({ estat, onCanvi, isGuardant = false }: EstatSelectorProps) {
  const [obert, setObert] = useState(false); 
  // Estado para abrir/cerrar dropdown
  const ref = useRef<HTMLDivElement>(null); 
  // Referencia al contenedor principal (para clicks fuera)

  const config = ESTATS_TASCA[estat]; 
  const { Icon } = config; 
  // Configuración del estado actual

  // Cierra el dropdown al clicar fuera
  useEffect(() => {
    const handleClickFora = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setObert(false);
      }
    };
    document.addEventListener("mousedown", handleClickFora);
    return () => document.removeEventListener("mousedown", handleClickFora);
  }, []);

  // Maneja la selección de un nuevo estado
  const handleSeleccio = (nouEstat: Tarea["estado"]) => {
    if (nouEstat === estat) {
      setObert(false);
      return;
    }
    onCanvi(nouEstat); // Llama al callback del padre
    setObert(false);    // Cierra dropdown
  };

  return (
    <div ref={ref} className="relative">
      {/* Badge/botón que muestra el estado actual */}
      <button
        onClick={() => setObert((o) => !o)} // Toggle del dropdown
        disabled={isGuardant} // Deshabilitado si está guardando
        className={`
          inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-xs font-semibold
          transition-all duration-150 select-none
          ${config.badgeClass}
          ${isGuardant ? "opacity-60 cursor-wait" : "cursor-pointer hover:opacity-80 active:scale-95"}
        `}
        title="Cambiar estado"
        aria-haspopup="listbox"
        aria-expanded={obert}
      >
        {/* Icono: spinner si está guardando, icono del estado si no */}
        {isGuardant ? (
          <span className="inline-block h-3 w-3 border-2 border-current border-t-transparent rounded-full animate-spin" />
        ) : (
          <Icon size={12} className={config.iconClass} />
        )}
        {config.label}
        <ChevronDown
          size={11}
          className={`transition-transform duration-150 ${obert ? "rotate-180" : ""}`}
        />
      </button>

      {/* Dropdown con los posibles estados */}
      {obert && (
        <div
          role="listbox"
          aria-label="Selecciona un estado"
          className="absolute left-0 top-full mt-1.5 z-20 bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden min-w-[160px]"
        >
          {ORDRE_ESTATS.map((opcio) => {
            const cfg = ESTATS_TASCA[opcio];
            const EsActual = opcio === estat;
            const { Icon: IconOpcio } = cfg;

            return (
              <button
                key={opcio}
                role="option"
                aria-selected={EsActual}
                onClick={() => handleSeleccio(opcio)}
                className={`
                  w-full flex items-center gap-2.5 px-3 py-2.5 text-sm font-medium text-left
                  transition-colors duration-100
                  ${EsActual
                    ? "bg-gray-50 text-gray-400 cursor-default"
                    : "text-gray-700 hover:bg-gray-50 cursor-pointer"
                  }
                `}
              >
                <IconOpcio size={14} className={EsActual ? "text-gray-400" : cfg.iconClass} />
                <span>{cfg.label}</span>
                {EsActual && (
                  <span className="ml-auto text-[10px] text-gray-400 font-normal">actual</span>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}