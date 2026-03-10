// Importa useState para manejar el estado del formulario
import { useState } from "react";

// Link para navegación sin recarga, useNavigate para redirección programática tras el registro
import { Link, useNavigate } from "react-router-dom";

// Importa el tipo para restringir los ciclos formativos posibles
import type { CicloFormativo } from "../types";

// Repositorios necesarios para crear el usuario, sus módulos y sus tareas iniciales
import { LocalStorageUsuarioRepository } from "../data/repositories/LocalStorageUsuarioRepository";
import { LocalStorageModuloRepository } from "../data/repositories/LocalStorageModuloRepository";
import { LocalStorageModuloEstudianteRepository } from "../data/repositories/LocalStorageModuloEstudianteRepository";

// Función que inyecta las tareas de demo para el nuevo estudiante
import { inicializarTareasMock } from "../data/mockData";

// Iconos de Lucide React para el diseño del formulario
import { BookOpen, User, Mail, Lock, GraduationCap, AlertCircle, CheckCircle, ArrowRight } from "lucide-react";

// Instancias únicas fuera del componente para evitar recreación en cada render
const usuarioRepo = new LocalStorageUsuarioRepository();
const moduloRepo = new LocalStorageModuloRepository();
const moduloEstudianteRepo = new LocalStorageModuloEstudianteRepository();

// Array de opciones de ciclo formativo para renderizar los botones de selección
const CICLOS: { value: CicloFormativo; label: string; desc: string; color: string }[] = [
  { value: "DAW",  label: "DAW",  desc: "Desarrollo de Aplicaciones Web",           color: "indigo"  },
  { value: "DAM",  label: "DAM",  desc: "Desarrollo de Aplicaciones Multiplataforma", color: "violet"  },
  { value: "ASIR", label: "ASIR", desc: "Administración de Sistemas en Red",        color: "blue"    },
  { value: "SMR",  label: "SMR",  desc: "Sistemas Microinformáticos y Redes",       color: "cyan"    },
];

// Página de registro de nuevos estudiantes.
// Al registrarse: crea el usuario, asigna los módulos de su ciclo y genera las tareas de demo
export default function RegisterPage() {
  const navigate = useNavigate();

  // Estado del formulario con todos los campos controlados
  const [form, setForm] = useState({
    nombre: "",
    email: "",
    password: "",
    confirmPassword: "",
    cicloFormativo: "" as CicloFormativo | "",
  });

  const [error, setError] = useState<string | null>(null);   // Mensaje de error a mostrar al usuario
  const [loading, setLoading] = useState(false);             // Desactiva el formulario durante el registro
  const [success, setSuccess] = useState(false);             // Muestra el mensaje de éxito y redirige

  // Actualiza el campo correspondiente en el estado del formulario usando el atributo name del input
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Valida todos los campos del formulario antes de enviar.
  // Devuelve un string con el error si hay alguno, o null si todo es correcto
  const validar = (): string | null => {
    if (!form.nombre || !form.email || !form.password || !form.confirmPassword || !form.cicloFormativo)
      return "Todos los campos son obligatorios";
    if (!/\S+@\S+\.\S+/.test(form.email)) return "El formato del email no es válido"; // Regex básica de email
    if (form.password.length < 6) return "La contraseña debe tener al menos 6 caracteres";
    if (form.password !== form.confirmPassword) return "Las contraseñas no coinciden";
    return null; // null significa que la validación fue exitosa
  };

  // Manejador del submit: valida, crea el usuario, asigna módulos y genera tareas mock
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); // Evita la recarga por defecto del formulario HTML
    setError(null);
    setLoading(true);

    // Valida antes de hacer llamadas asíncronas para dar feedback inmediato
    const err = validar();
    if (err) { setError(err); setLoading(false); return; }

    try {
      // Comprueba si ya existe un usuario con ese email para evitar duplicados
      const existe = await usuarioRepo.getByEmail(form.email);
      if (existe) { setError("Este email ya está registrado"); setLoading(false); return; }

      // Crea el usuario con rol fijo "estudiante" (el admin se crea manualmente)
      const nuevoUsuario = await usuarioRepo.create({
        nombre: form.nombre,
        email: form.email,
        password: form.password,
        cicloFormativo: form.cicloFormativo as CicloFormativo,
        rol: "estudiante",
      });

      // Asigna todos los módulos del ciclo seleccionado al nuevo estudiante
      const modulos = await moduloRepo.getAll();
      for (const modulo of modulos.filter(m => m.cicloFormativo === form.cicloFormativo)) {
        await moduloEstudianteRepo.create({
          moduloId: modulo.id,
          estudianteId: nuevoUsuario.id,
          estado: "cursando", // Estado inicial por defecto
          notas: {},           // Sin notas al inicio
        });
      }

      // Inyecta las tareas de demo personalizadas con el ID del nuevo usuario
      inicializarTareasMock(nuevoUsuario.id);
      setSuccess(true);
      setTimeout(() => navigate("/login"), 1500); // Redirige al login tras 1.5 segundos
    } catch {
      setError("Error al registrar. Inténtalo de nuevo.");
    } finally {
      setLoading(false); // Siempre reactiva el formulario al terminar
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

        {/* Logo y título centrado de la página */}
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

        {/* Tarjeta */}
        <div className="bg-slate-800/50 border border-slate-700/60 rounded-2xl shadow-2xl p-8">

          {/* Mensaje de éxito: aparece tras crear la cuenta correctamente */}
          {success && (
            <div className="flex items-center gap-2.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-sm rounded-xl px-4 py-3 mb-6">
              <CheckCircle size={15} />
              <span>¡Cuenta creada! Redirigiendo al login...</span>
            </div>
          )}

          {/* Mensaje de error: muestra el primer error encontrado */}
          {error && (
            <div className="flex items-center gap-2.5 bg-red-500/10 border border-red-500/30 text-red-400 text-sm rounded-xl px-4 py-3 mb-6">
              <AlertCircle size={15} className="flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Campo nombre: usa name="nombre" para que handleChange lo identifique */}
            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-slate-300">Nombre completo</label>
              <div className="relative">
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

            {/* Campo email con validación de tipo HTML nativa (type="email") */}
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

            {/* Campos de contraseña en dos columnas: password y confirmación */}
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

            {/* Selector de ciclo formativo con botones visuales en lugar de <select> */}
            <div className="space-y-2">
              <label className="flex items-center gap-1.5 text-sm font-medium text-slate-300">
                <GraduationCap size={14} className="text-slate-400" />
                Ciclo formativo
              </label>
              <div className="grid grid-cols-2 gap-2">
                {/* Renderiza un botón por cada ciclo. type="button" evita que envíe el form */}
                {CICLOS.map(ciclo => (
                  <button
                    key={ciclo.value}
                    type="button"
                    onClick={() => setForm({ ...form, cicloFormativo: ciclo.value })}
                    disabled={loading}
                    className={`relative text-left p-3.5 rounded-xl border text-sm transition-all duration-150 ${
                      form.cicloFormativo === ciclo.value
                        ? "bg-indigo-600/20 border-indigo-500/60 shadow-sm shadow-indigo-900/40"
                        : "bg-slate-900/40 border-slate-700/60 hover:border-slate-600 hover:bg-slate-800/60"
                    }`}
                  >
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

            {/* Botón de envío: deshabilitado si está cargando o si ya se creó la cuenta */}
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

          {/* Enlace al login para usuarios que ya tienen cuenta */}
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
