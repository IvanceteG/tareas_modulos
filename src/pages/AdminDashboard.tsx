import { useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import GestioModuls from "../components/admin/GestioModuls";

type Seccion = "inicio" | "modulos";

export default function AdminDashboard() {
  const { user } = useAuth();
  const [seccion, setSeccion] = useState<Seccion>("inicio");

  return (
    <div className="min-h-screen bg-slate-900 flex">
      {/* Sidebar escritorio */}
      <aside className="w-64 bg-slate-950 border-r border-slate-800 flex-shrink-0 hidden md:flex flex-col">
        <div className="px-5 py-6 border-b border-slate-800">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-1">Panel</p>
          <p className="text-lg font-bold text-white">Administrador</p>
          <p className="text-sm text-slate-400 truncate">{user?.name}</p>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1">
          <NavItem
            activo={seccion === "inicio"}
            onClick={() => setSeccion("inicio")}
            icon={
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0h6" />
              </svg>
            }
            label="Inicio"
          />
          <NavItem
            activo={seccion === "modulos"}
            onClick={() => setSeccion("modulos")}
            icon={
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            }
            label="Gestión de Módulos"
          />
        </nav>
      </aside>

      {/* Contenido principal */}
      <main className="flex-1 overflow-auto">
        {/* Tabs para móvil */}
        <div className="md:hidden bg-slate-950 border-b border-slate-800 px-4 py-3 flex gap-3 overflow-x-auto">
          <MobileTab activo={seccion === "inicio"} onClick={() => setSeccion("inicio")} label="Inicio" />
          <MobileTab activo={seccion === "modulos"} onClick={() => setSeccion("modulos")} label="Módulos" />
        </div>

        <div className="max-w-5xl mx-auto px-4 md:px-8 py-8">
          {seccion === "inicio" && <SeccionInicio user={user} onNavegar={setSeccion} />}
          {seccion === "modulos" && <GestioModuls />}
        </div>
      </main>
    </div>
  );
}

function NavItem({ activo, onClick, icon, label }: {
  activo: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition ${
        activo
          ? "bg-indigo-600/20 text-indigo-400"
          : "text-slate-400 hover:bg-slate-800 hover:text-slate-100"
      }`}
    >
      {icon}
      {label}
    </button>
  );
}

function MobileTab({ activo, onClick, label }: { activo: boolean; onClick: () => void; label: string }) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition ${
        activo ? "bg-indigo-600 text-white" : "bg-slate-800 text-slate-400 hover:text-slate-100"
      }`}
    >
      {label}
    </button>
  );
}

function SeccionInicio({ user, onNavegar }: { user: any; onNavegar: (s: Seccion) => void }) {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white">Bienvenido, {user?.name} 👋</h1>
        <p className="text-slate-400 mt-1">Panel de administración del sistema de ciclos formativos</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <TarjetaDashboard
          titulo="Gestión de Módulos"
          descripcion="Crea, edita y elimina módulos para cada ciclo formativo. Los cambios se aplican automáticamente a los estudiantes."
          icono="📚"
          color="bg-indigo-600/10 border-indigo-500/20"
          etiquetaBoton="Gestionar módulos →"
          onClick={() => onNavegar("modulos")}
        />
        <TarjetaDashboard
          titulo="Estudiantes"
          descripcion="Gestión de estudiantes y asignación de ciclos formativos. (Próximamente)"
          icono="👥"
          color="bg-emerald-600/10 border-emerald-500/20"
          etiquetaBoton="Próximamente"
          deshabilitado
        />
      </div>
    </div>
  );
}

function TarjetaDashboard({ titulo, descripcion, icono, color, etiquetaBoton, onClick, deshabilitado }: {
  titulo: string;
  descripcion: string;
  icono: string;
  color: string;
  etiquetaBoton: string;
  onClick?: () => void;
  deshabilitado?: boolean;
}) {
  return (
    <div className={`rounded-2xl border p-6 ${color}`}>
      <div className="text-3xl mb-3">{icono}</div>
      <h3 className="text-lg font-semibold text-white mb-2">{titulo}</h3>
      <p className="text-slate-400 text-sm mb-4">{descripcion}</p>
      <button
        onClick={onClick}
        disabled={deshabilitado}
        className={`text-sm font-medium transition ${
          deshabilitado
            ? "text-slate-600 cursor-not-allowed"
            : "text-indigo-400 hover:text-indigo-300 hover:underline"
        }`}
      >
        {etiquetaBoton}
      </button>
    </div>
  );
}