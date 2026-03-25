// Importa Link para navegación sin recarga y useNavigate para redirección programática
import { Link, useNavigate } from "react-router-dom";

// Importa el hook de autenticación para obtener usuario y función logout
import { useAuth } from "../../contexts/AuthContext";

// Importa iconos de Lucide React para el diseño del header
import { BookOpen, LayoutDashboard, Shield, LogOut, User, ChevronDown, GraduationCap } from "lucide-react";

// Importa hooks de React para estado, referencias y efectos
import { useState, useRef, useEffect } from "react";

export function Header() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  // Estado que controla si el menú desplegable del usuario está abierto
  const [menuOpen, setMenuOpen] = useState(false);

  // Referencia al contenedor del menú para detectar clicks fuera de él
  const menuRef = useRef<HTMLDivElement>(null);

  // Cierra sesión, redirige al inicio y cierra el menú desplegable
  const handleLogout = () => {
    logout();
    navigate("/");
    setMenuOpen(false);
  };

  // useEffect que añade un listener global para cerrar el menú al clicar fuera.
  // El return del useEffect limpia el listener al desmontar el componente (cleanup function)
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      // contains() comprueba si el click fue dentro del contenedor del menú
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler); // Limpieza al desmontar
  }, []);

  return (
    // sticky top-0 z-50 hace que el header quede fijo en la parte superior al hacer scroll
    <header className="bg-slate-950/80 backdrop-blur-md border-b border-white/[0.07] sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">

        {/* Logo con enlace a la página de inicio */}
        <Link to="/" className="flex items-center gap-2.5 group flex-shrink-0">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center transition-all duration-150 group-hover:bg-indigo-500 group-hover:shadow-lg group-hover:shadow-indigo-900/50">
            <BookOpen size={15} className="text-white" />
          </div>
          {/* hidden sm:block oculta el texto en móvil para ahorrar espacio */}
          <span className="text-white font-semibold text-[15px] tracking-tight hidden sm:block">
            AulaDigital
          </span>
        </Link>

        {/* Navegación: muestra contenido diferente según si el usuario está autenticado o no */}
        <nav className="flex items-center gap-1">

          {/* Enlace público al catálogo de módulos — visible siempre, con o sin sesión */}
          <Link
            to="/modulos-publicos"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[13px] font-medium text-slate-400 hover:text-white hover:bg-white/[0.07] transition-all duration-150"
          >
            <GraduationCap size={14} />
            <span className="hidden sm:inline">Módulos</span>
          </Link>

          {user ? (
            <>
              {/* Separador visual */}
              <div className="w-px h-4 bg-white/10 mx-1" />

              {/* Enlace principal según el rol del usuario autenticado */}
              {user.role === "estudiante" && (
                <Link
                  to="/estudiante/modulos"
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[13px] font-medium text-slate-400 hover:text-white hover:bg-white/[0.07] transition-all duration-150"
                >
                  <LayoutDashboard size={14} />
                  <span className="hidden sm:inline">Mis módulos</span>
                </Link>
              )}
              {user.role === "admin" && (
                <Link
                  to="/admin"
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[13px] font-medium text-slate-400 hover:text-white hover:bg-white/[0.07] transition-all duration-150"
                >
                  <Shield size={14} />
                  <span className="hidden sm:inline">Panel Admin</span>
                </Link>
              )}

              {/* Separador visual entre navegación y menú de usuario */}
              <div className="w-px h-4 bg-white/10 mx-1" />

              {/* Menú desplegable del usuario con avatar y opciones */}
              <div className="relative" ref={menuRef}>
                <button
                  onClick={() => setMenuOpen(!menuOpen)} // Toggle del dropdown
                  className={`flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-[13px] font-medium transition-all duration-150 ${
                    menuOpen
                      ? "bg-white/[0.08] text-white"
                      : "text-slate-300 hover:text-white hover:bg-white/[0.07]"
                  }`}
                >
                  {/* Avatar circular con inicial del usuario */}
                  <div className="w-6 h-6 bg-indigo-600/80 border border-indigo-500/40 rounded-full flex items-center justify-center flex-shrink-0">
                    <User size={12} className="text-indigo-200" />
                  </div>
                  {/* max-w trunca el nombre si es muy largo */}
                  <span className="max-w-[110px] truncate hidden sm:block">{user.name}</span>
                  {/* ChevronDown rota 180° cuando el menú está abierto */}
                  <ChevronDown size={12} className={`text-slate-500 transition-transform duration-150 hidden sm:block ${menuOpen ? "rotate-180" : ""}`} />
                </button>

                {/* Dropdown: solo se renderiza cuando menuOpen es true */}
                {menuOpen && (
                  <div className="absolute right-0 top-full mt-2 w-48 bg-slate-900 border border-slate-700/60 rounded-xl shadow-xl shadow-black/40 py-1 overflow-hidden">
                    {/* Cabecera del dropdown con nombre y email del usuario */}
                    <div className="px-3 py-2 border-b border-slate-800">
                      <p className="text-xs font-medium text-white truncate">{user.name}</p>
                      <p className="text-xs text-slate-500 truncate">{user.email}</p>
                    </div>
                    {/* Botón de logout dentro del dropdown */}
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-2 px-3 py-2 text-[13px] text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-all duration-150"
                    >
                      <LogOut size={13} />
                      Cerrar sesión
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <>
              {/* Separador */}
              <div className="w-px h-4 bg-white/10 mx-1" />

              <Link
                to="/login"
                className="px-3 py-1.5 text-[13px] font-medium text-slate-400 hover:text-white transition-colors duration-150"
              >
                Iniciar sesión
              </Link>
              <Link
                to="/register"
                className="flex items-center gap-1.5 px-4 py-1.5 text-[13px] font-semibold bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg transition-colors duration-150 shadow-sm shadow-indigo-950"
              >
                Registrarse
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
