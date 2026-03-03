import { useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import GestioModuls from "../components/admin/GestioModuls";

// Seccions disponibles al panell d'administració
type Seccio = "inici" | "moduls";

export default function AdminDashboard() {
  const { user } = useAuth();
  const [seccio, setSeccio] = useState<Seccio>("inici");

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* ── Sidebar ── */}
      <aside className="w-64 bg-white border-r border-gray-200 flex-shrink-0 hidden md:flex flex-col">
        <div className="px-5 py-6 border-b border-gray-100">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-1">Panell</p>
          <p className="text-lg font-bold text-gray-800">Administrador</p>
          <p className="text-sm text-gray-500 truncate">{user?.name}</p>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1">
          <NavItem
            actiu={seccio === "inici"}
            onClick={() => setSeccio("inici")}
            icon={
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0h6" />
              </svg>
            }
            label="Inici"
          />
          <NavItem
            actiu={seccio === "moduls"}
            onClick={() => setSeccio("moduls")}
            icon={
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            }
            label="Gestió de Mòduls"
          />
        </nav>
      </aside>

      {/* ── Contingut principal ── */}
      <main className="flex-1 overflow-auto">
        {/* Topbar per mòbil */}
        <div className="md:hidden bg-white border-b border-gray-200 px-4 py-3 flex gap-3 overflow-x-auto">
          <MobileTabButton actiu={seccio === "inici"} onClick={() => setSeccio("inici")} label="Inici" />
          <MobileTabButton actiu={seccio === "moduls"} onClick={() => setSeccio("moduls")} label="Mòduls" />
        </div>

        <div className="max-w-5xl mx-auto px-4 md:px-8 py-8">
          {seccio === "inici" && <SeccioInici user={user} onNavegar={setSeccio} />}
          {seccio === "moduls" && <GestioModuls />}
        </div>
      </main>
    </div>
  );
}

// ── Components auxiliars ─────────────────────────────────────────────────

function NavItem({ actiu, onClick, icon, label }: {
  actiu: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition ${
        actiu
          ? "bg-indigo-50 text-indigo-700"
          : "text-gray-600 hover:bg-gray-50 hover:text-gray-800"
      }`}
    >
      {icon}
      {label}
    </button>
  );
}

function MobileTabButton({ actiu, onClick, label }: { actiu: boolean; onClick: () => void; label: string }) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition ${
        actiu ? "bg-indigo-600 text-white" : "bg-gray-100 text-gray-600"
      }`}
    >
      {label}
    </button>
  );
}

function SeccioInici({ user, onNavegar }: { user: any; onNavegar: (s: Seccio) => void }) {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Benvingut, {user?.name} 👋</h1>
        <p className="text-gray-500 mt-1">Panell d'administració del sistema de cicles formatius</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <DashboardCard
          title="Gestió de Mòduls"
          description="Crea, edita i elimina mòduls per a cada cicle formatiu. Els canvis s'apliquen automàticament als estudiants."
          icon="📚"
          color="bg-indigo-50 border-indigo-100"
          buttonLabel="Gestionar mòduls →"
          onClick={() => onNavegar("moduls")}
        />
        <DashboardCard
          title="Estudiants"
          description="Gestió d'estudiants i assignació de cicles formatius. (Pròximament)"
          icon="👥"
          color="bg-emerald-50 border-emerald-100"
          buttonLabel="Pròximament"
          disabled
        />
      </div>
    </div>
  );
}

function DashboardCard({ title, description, icon, color, buttonLabel, onClick, disabled }: {
  title: string;
  description: string;
  icon: string;
  color: string;
  buttonLabel: string;
  onClick?: () => void;
  disabled?: boolean;
}) {
  return (
    <div className={`rounded-2xl border p-6 ${color}`}>
      <div className="text-3xl mb-3">{icon}</div>
      <h3 className="text-lg font-semibold text-gray-800 mb-2">{title}</h3>
      <p className="text-gray-500 text-sm mb-4">{description}</p>
      <button
        onClick={onClick}
        disabled={disabled}
        className={`text-sm font-medium transition ${
          disabled
            ? "text-gray-400 cursor-not-allowed"
            : "text-indigo-600 hover:text-indigo-800 hover:underline"
        }`}
      >
        {buttonLabel}
      </button>
    </div>
  );
}
