import type { Tarea } from "../../../types";
import { Clock, Loader, CheckCircle2, ChevronDown } from "lucide-react";
import { useState, useRef, useEffect } from "react";

// ─── Configuració central d'estats ────────────────────────────────────────────
/**
 * ESTATS_TASCA és la font de veritat per a tots els estats possibles.
 * Qualsevol component que necessiti colors, icones o etiquetes d'estat
 * ha d'importar aquesta constant en lloc de definir-la localment.
 *
 * Estats definits:
 *   - pendiente  → La tasca s'ha creat però no s'ha iniciat
 *   - en-progreso → La tasca s'està treballant activament
 *   - completada  → La tasca s'ha finalitzat
 */
export const ESTATS_TASCA: Record<
  Tarea["estado"],
  {
    label: string;
    /** Classes Tailwind per al badge */
    badgeClass: string;
    /** Classes Tailwind per al fons de la card quan és aquest estat */
    cardBorderClass: string;
    /** Icona de Lucide React */
    Icon: React.ElementType;
    /** Color de la icona */
    iconClass: string;
  }
> = {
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

// Ordre de transició natural entre estats (per al botó ràpid)
const ORDRE_ESTATS: Tarea["estado"][] = ["pendiente", "en-progreso", "completada"];

// ─── Props ────────────────────────────────────────────────────────────────────
interface EstatSelectorProps {
  /** Estat actual de la tasca */
  estat: Tarea["estado"];
  /** Callback cridat quan l'usuari selecciona un nou estat */
  onCanvi: (nouEstat: Tarea["estado"]) => void;
  /** Si és true, mostra un spinner mentre es guarda (optimistic update) */
  isGuardant?: boolean;
}

/**
 * EstatSelector - Component per canviar l'estat d'una tasca de forma inline.
 *
 * Mostra el badge de l'estat actual i en fer-hi clic desplega un dropdown
 * amb els altres estats disponibles. Tanca el dropdown en clicar fora.
 *
 * Suporta:
 *  - Indicador de càrrega mentre es persisted el canvi
 *  - Tancament automàtic en clicar fora (useEffect + ref)
 *  - Accessibilitat: role="listbox" i aria-selected
 */
export default function EstatSelector({ estat, onCanvi, isGuardant = false }: EstatSelectorProps) {
  const [obert, setObert] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const config = ESTATS_TASCA[estat];
  const { Icon } = config;

  // Tanca el dropdown quan l'usuari clica fora del component
  useEffect(() => {
    const handleClickFora = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setObert(false);
      }
    };
    document.addEventListener("mousedown", handleClickFora);
    return () => document.removeEventListener("mousedown", handleClickFora);
  }, []);

  const handleSeleccio = (nouEstat: Tarea["estado"]) => {
    if (nouEstat === estat) {
      setObert(false);
      return;
    }
    onCanvi(nouEstat);
    setObert(false);
  };

  return (
    <div ref={ref} className="relative">
      {/* Badge / botó que mostra l'estat actual */}
      <button
        onClick={() => setObert((o) => !o)}
        disabled={isGuardant}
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
        {/* Icona: spinner si guarda, icona d'estat si no */}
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

      {/* Dropdown amb la llista d'estats */}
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
