// Importa hooks de React para estado y efectos secundarios
import { useState, useEffect } from "react";

// Importa useNavigate para redirigir y Link para navegación sin recarga
import { useNavigate, Link } from "react-router-dom";

// Importa el hook de autenticación para acceder a login, error, user e isLoading
import { useAuth } from "../contexts/AuthContext";

// Importa iconos de la librería Lucide React para el diseño del formulario
import { BookOpen, Mail, Lock, LogIn, AlertCircle } from "lucide-react";

// Página de login con diseño de dos paneles: branding (izquierda) y formulario (derecha).
// Usa useEffect para redirigir automáticamente si el usuario ya está autenticado
export default function LoginPage() {
  const navigate = useNavigate();
  // Desestructura las funciones y estados necesarios del contexto de auth
  const { login, error, user, isLoading } = useAuth();

  // Estado local para los campos del formulario
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // useEffect observa el estado 'user': si cambia a un usuario autenticado, redirige según su rol.
  // El array [user] hace que solo se ejecute cuando 'user' cambia
  useEffect(() => {
    if (user?.role === "estudiante") navigate("/estudiante/modulos");
    else if (user?.role === "admin") navigate("/admin");
  }, [user]);

  // Previene el comportamiento por defecto del form (recarga de página)
  // y llama al login del contexto con los valores actuales del formulario
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await login(email, password);
  };

  return (
    <div className="min-h-screen flex">
      {/* Panel izquierdo — branding (solo visible en pantallas grandes lg:flex) */}
      <div className="hidden lg:flex lg:w-1/2 bg-slate-950 flex-col justify-between p-12 relative overflow-hidden">
        {/* Fondo decorativo con gradientes radiales y grid sutil */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top_left,_rgba(99,102,241,0.18)_0%,_transparent_60%)]" />
          <div className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(ellipse_at_bottom_right,_rgba(139,92,246,0.12)_0%,_transparent_60%)]" />
          {/* Grid sutil */}
          <div className="absolute inset-0 opacity-[0.04]" style={{backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)', backgroundSize: '40px 40px'}} />
        </div>

        {/* Logo */}
        <div className="relative z-10 flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-900/50">
            <BookOpen size={20} className="text-white" />
          </div>
          <span className="text-white font-bold text-xl tracking-tight">Tareas Módulos</span>
        </div>

        {/* Texto central con descripción de la app */}
        <div className="relative z-10 space-y-6">

          <h2 className="text-4xl font-bold text-white leading-tight">
            Gestiona tus módulos<br />
            <span className="text-indigo-400">y tareas</span> en un<br />
            solo lugar.
          </h2>
          <p className="text-slate-400 text-base leading-relaxed max-w-xs">
            Haz seguimiento de tu progreso académico, organiza tus tareas y controla tus notas por trimestre.
          </p>
        </div>

        {/* Stats decorativas renderizadas con .map() para evitar repetición de código */}
        <div className="relative z-10 flex gap-6">
          {[
            { label: "Ciclos formativos", value: "4" },
            { label: "Módulos disponibles", value: "18+" },
            { label: "Estudiantes activos", value: "∞" },
          ].map((s) => (
            <div key={s.label}>
              <p className="text-2xl font-bold text-white">{s.value}</p>
              <p className="text-xs text-slate-500 mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Panel derecho — formulario de login */}
      <div className="flex-1 bg-slate-900 flex items-center justify-center p-6 lg:p-12">
        <div className="w-full max-w-md">

          {/* Logo móvil: solo visible cuando el panel izquierdo está oculto (lg:hidden) */}
          <div className="flex lg:hidden items-center gap-3 mb-10">
            <div className="w-9 h-9 bg-indigo-600 rounded-xl flex items-center justify-center">
              <BookOpen size={17} className="text-white" />
            </div>
            <span className="text-white font-bold text-lg">Tareas Módulos</span>
          </div>

          <div className="mb-8">
            <h1 className="text-2xl font-bold text-white">Bienvenido de nuevo</h1>
            <p className="text-slate-400 text-sm mt-1">Introduce tus credenciales para continuar</p>
          </div>

          {/* Mensaje de error: solo se renderiza si 'error' no es null */}
          {error && (
            <div className="flex items-center gap-2.5 bg-red-500/10 border border-red-500/30 text-red-400 text-sm rounded-xl px-4 py-3 mb-6">
              <AlertCircle size={15} className="flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Campo de email con icóno decorativo posicionado absolutamente */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-300">
                Correo electrónico
              </label>
              <div className="relative">
                <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="tu@email.com"
                  required
                  className="w-full bg-slate-800/60 border border-slate-700 hover:border-slate-600 focus:border-indigo-500 text-white placeholder-slate-600 rounded-xl pl-10 pr-4 py-3 text-sm outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all"
                />
              </div>
            </div>

            {/* Campo de contraseña con icóno decorativo */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-300">
                Contraseña
              </label>
              <div className="relative">
                <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
                <input
                  type="password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full bg-slate-800/60 border border-slate-700 hover:border-slate-600 focus:border-indigo-500 text-white placeholder-slate-600 rounded-xl pl-10 pr-4 py-3 text-sm outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all"
                />
              </div>
            </div>

            {/* Botón submit: muestra spinner mientras isLoading es true, botón normal si no */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full flex items-center justify-center gap-2.5 bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-xl transition-all duration-150 shadow-lg shadow-indigo-950/60 mt-1"
            >
              {isLoading
                ? <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                : <LogIn size={16} />
              }
              {isLoading ? "Iniciando sesión..." : "Iniciar sesión"}
            </button>
          </form>

          {/* Caja con credenciales de demo para pruebas rápidas */}
          <div className="mt-6 p-4 bg-slate-800/50 border border-slate-700/60 rounded-xl">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Cuenta de demo</p>
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-500">admin@admin.com</span>
              <span className="text-xs font-mono bg-slate-700/60 text-slate-300 px-2 py-0.5 rounded-md">admin123</span>
            </div>
          </div>

          {/* Enlace a la página de registro para usuarios nuevos */}
          <p className="text-center text-sm text-slate-500 mt-6">
            ¿No tienes cuenta?{" "}
            <Link to="/register" className="text-indigo-400 font-medium hover:text-indigo-300 transition-colors">
              Crear cuenta
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
