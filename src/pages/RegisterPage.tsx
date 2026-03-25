// @ts-nocheck
import { useState } from "react";
// Importa Link para navegación sin recarga y useNavigate para redirigir programáticamente
import { Link, useNavigate } from "react-router-dom";
// Importa el cliente API para llamar a POST /auth/register
import { api } from "../data/apiClient";
// Importa iconos de Lucide React para el diseño del formulario
import { BookOpen, User, Mail, Lock, GraduationCap, AlertCircle, CheckCircle, ArrowRight } from "lucide-react";

// Lista de ciclos formativos disponibles con su etiqueta corta y descripción completa
const CICLOS = [
  { value: "DAW",  label: "DAW",  desc: "Desarrollo de Aplicaciones Web" },
  { value: "DAM",  label: "DAM",  desc: "Desarrollo de Aplicaciones Multiplataforma" },
  { value: "ASIR", label: "ASIR", desc: "Administración de Sistemas en Red" },
  { value: "SMR",  label: "SMR",  desc: "Sistemas Microinformáticos y Redes" },
];

// Página de registro. Valida los datos en el frontend antes de llamar a la API.
// Al registrarse correctamente el backend asigna automáticamente los módulos del ciclo.
export default function RegisterPage() {
  const navigate = useNavigate();

  // Estado único que agrupa todos los campos del formulario en un solo objeto
  const [form, setForm] = useState({
    nombre: "",
    email: "",
    password: "",
    confirmPassword: "",
    cicloFormativo: "",
  });

  // Estados para controlar el feedback al usuario
  const [error, setError]     = useState(null);   // Mensaje de error si algo falla
  const [loading, setLoading] = useState(false);  // True mientras se procesa el registro
  const [success, setSuccess] = useState(false);  // True cuando el registro fue exitoso

  // Actualiza el campo correspondiente del formulario cuando el usuario escribe
  // Usa el atributo name del input para saber qué campo actualizar
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Valida todos los campos antes de enviar. Devuelve un mensaje de error o null si todo es correcto.
  const validar = () => {
    if (!form.nombre || !form.email || !form.password || !form.confirmPassword || !form.cicloFormativo)
      return "Todos los campos son obligatorios";
    // Regex básica para validar formato de email
    if (!/\S+@\S+\.\S+/.test(form.email)) return "El formato del email no es válido";
    if (form.password.length < 6) return "La contraseña debe tener al menos 6 caracteres";
    // Comprueba que los dos campos de contraseña coinciden
    if (form.password !== form.confirmPassword) return "Las contraseñas no coinciden";
    return null; // Sin errores
  };

  // Manejador del submit del formulario
  const handleSubmit = async (e) => {
    // Previene la recarga de página por defecto del form HTML
    e.preventDefault();
    setError(null);
    setLoading(true);

    // Valida antes de llamar a la API — si hay error lo muestra y para
    const err = validar();
    if (err) { setError(err); setLoading(false); return; }

    try {
      // Llama a POST /api/auth/register — la API crea el usuario Y le asigna los módulos automáticamente
      await api.post('/auth/register', {
        nombre:          form.nombre,
        email:           form.email,
        password:        form.password,
        // Convierte camelCase a snake_case para la API
        ciclo_formativo: form.cicloFormativo,
        rol:             'estudiante',
      });

      // Muestra el mensaje de éxito y redirige al login tras 1.5 segundos
      setSuccess(true);
      setTimeout(() => navigate("/login"), 1500);
    } catch (err) {
      setError(err.message ?? "Error al registrar. Inténtalo de nuevo.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-start justify-center py-10 px-4">
      {/* Fondo decorativo con círculos difuminados en las esquinas */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-60 -right-60 w-[600px] h-[600px] bg-indigo-600 rounded-full opacity-[0.06] blur-3xl" />
        <div className="absolute -bottom-60 -left-60 w-[600px] h-[600px] bg-violet-600 rounded-full opacity-[0.06] blur-3xl" />
      </div>

      <div className="relative w-full max-w-lg">

        {/* Logo y título de la página */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-3 mb-5">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-950">
              <BookOpen size={19} className="text-white" />
            </div>
            <span className="text-white font-bold text-xl tracking-tight">Tareas Módulos</span>
          </div>
          <h1 className="text-2xl font-bold text-white">Crea tu cuenta</h1>
          <p className="text-slate-400 text-sm mt-1">Empieza a gestionar tus módulos y tareas</p>
        </div>

        {/* Tarjeta principal que contiene el formulario */}
        <div className="bg-slate-800/50 border border-slate-700/60 rounded-2xl shadow-2xl p-8">

          {/* Mensaje de éxito: se muestra tras el registro correcto */}
          {success && (
            <div className="flex items-center gap-2.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-sm rounded-xl px-4 py-3 mb-6">
              <CheckCircle size={15} />
              <span>¡Cuenta creada! Redirigiendo al login...</span>
            </div>
          )}

          {/* Mensaje de error: se muestra si la validación o la API fallan */}
          {error && (
            <div className="flex items-center gap-2.5 bg-red-500/10 border border-red-500/30 text-red-400 text-sm rounded-xl px-4 py-3 mb-6">
              <AlertCircle size={15} className="flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Campo nombre completo */}
            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-slate-300">Nombre completo</label>
              <div className="relative">
                {/* Icono decorativo posicionado absolutamente dentro del input */}
                <User size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
                <input
                  name="nombre"
                  value={form.nombre}
                  onChange={handleChange}
                  placeholder="Tu nombre y apellidos"
                  disabled={loading}
                  className="w-full bg-slate-900/60 border border-slate-700 hover:border-slate-600 focus:border-indigo-500 text-white placeholder-slate-600 rounded-xl pl-10 pr-4 py-3 text-sm outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all disabled:opacity-50"
                />
              </div>
            </div>

            {/* Campo email */}
            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-slate-300">Correo electrónico</label>
              <div className="relative">
                <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="tu@email.com"
                  disabled={loading}
                  className="w-full bg-slate-900/60 border border-slate-700 hover:border-slate-600 focus:border-indigo-500 text-white placeholder-slate-600 rounded-xl pl-10 pr-4 py-3 text-sm outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all disabled:opacity-50"
                />
              </div>
            </div>

            {/* Campos contraseña y confirmación en grid de dos columnas */}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-slate-300">Contraseña</label>
                <div className="relative">
                  <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
                  <input
                    type="password"
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    placeholder="••••••"
                    disabled={loading}
                    className="w-full bg-slate-900/60 border border-slate-700 hover:border-slate-600 focus:border-indigo-500 text-white placeholder-slate-600 rounded-xl pl-10 pr-3 py-3 text-sm outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all disabled:opacity-50"
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-slate-300">Confirmar</label>
                <div className="relative">
                  <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
                  <input
                    type="password"
                    name="confirmPassword"
                    value={form.confirmPassword}
                    onChange={handleChange}
                    placeholder="••••••"
                    disabled={loading}
                    className="w-full bg-slate-900/60 border border-slate-700 hover:border-slate-600 focus:border-indigo-500 text-white placeholder-slate-600 rounded-xl pl-10 pr-3 py-3 text-sm outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all disabled:opacity-50"
                  />
                </div>
              </div>
            </div>

            {/* Selector de ciclo formativo como botones visuales */}
            <div className="space-y-2">
              <label className="flex items-center gap-1.5 text-sm font-medium text-slate-300">
                <GraduationCap size={14} className="text-slate-400" />
                Ciclo formativo
              </label>
              {/* Grid de 2 columnas con un botón por ciclo */}
              <div className="grid grid-cols-2 gap-2">
                {CICLOS.map(ciclo => (
                  <button
                    key={ciclo.value}
                    type="button"
                    // Al clicar actualiza cicloFormativo en el estado del form
                    onClick={() => setForm({ ...form, cicloFormativo: ciclo.value })}
                    disabled={loading}
                    // Aplica estilos diferentes si el ciclo está seleccionado o no
                    className={`relative text-left p-3.5 rounded-xl border text-sm transition-all duration-150 ${
                      form.cicloFormativo === ciclo.value
                        ? "bg-indigo-600/20 border-indigo-500/60 shadow-sm shadow-indigo-900/40"
                        : "bg-slate-900/40 border-slate-700/60 hover:border-slate-600 hover:bg-slate-800/60"
                    }`}
                  >
                    {/* Punto indicador visible solo en el ciclo seleccionado */}
                    {form.cicloFormativo === ciclo.value && (
                      <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-indigo-400 rounded-full" />
                    )}
                    <span className={`font-bold block text-base ${form.cicloFormativo === ciclo.value ? "text-indigo-300" : "text-white"}`}>
                      {ciclo.label}
                    </span>
                    <span className="text-xs text-slate-500 leading-tight mt-0.5 block">{ciclo.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Botón submit: muestra spinner mientras loading es true */}
            <button
              type="submit"
              disabled={loading || success}
              className="w-full flex items-center justify-center gap-2.5 bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-xl transition-all duration-150 shadow-lg shadow-indigo-950/60 mt-1"
            >
              {loading
                ? <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                : <ArrowRight size={16} />
              }
              {loading ? "Creando cuenta..." : "Crear cuenta"}
            </button>
          </form>

          {/* Enlace a login para quien ya tenga cuenta */}
          <p className="text-center text-sm text-slate-500 mt-5">
            ¿Ya tienes cuenta?{" "}
            <Link to="/login" className="text-indigo-400 font-medium hover:text-indigo-300 transition-colors">
              Inicia sesión
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
