import { useState } from "react"; 
// Hook de React para manejar el estado local dentro del componente

import { Input } from "./ui/input"; 
import { Button } from "./ui/button"; 
import { Label } from "./ui/label"; 
// Componentes de UI reutilizables para inputs, botones y etiquetas

import { useNavigate } from "react-router-dom"; 
// Hook de React Router para redirigir a otra página

import type { CicloFormativo } from "../types"; 
// Tipo TypeScript para los ciclos formativos

import { LocalStorageUsuarioRepository } from "../data/repositories/LocalStorageUsuarioRepository";
import { LocalStorageModuloRepository } from "../data/repositories/LocalStorageModuloRepository";
import { LocalStorageModuloEstudianteRepository } from "../data/repositories/LocalStorageModuloEstudianteRepository";
// Repositorios que manejan datos en localStorage (usuarios, módulos y relaciones módulo-estudiante)

import { inicializarTareasMock } from "../data/mockData"; 
// Función para crear tareas de prueba para un nuevo estudiante

// Instancias únicas de los repositorios fuera del componente (evita recrearlas en cada render)
const usuarioRepo = new LocalStorageUsuarioRepository();
const moduloRepo = new LocalStorageModuloRepository();
const moduloEstudianteRepo = new LocalStorageModuloEstudianteRepository();

export function RegisterForm() {
  const navigate = useNavigate(); 
  // Hook para navegar programáticamente a otra ruta (ej: "/login")

  const [form, setForm] = useState({
    nombre: "",
    email: "",
    password: "",
    confirmPassword: "",
    cicloFormativo: "" as CicloFormativo // Inicializa el ciclo como string vacío, tipado como CicloFormativo
  });
  // Estado local que almacena los valores del formulario

  const [error, setError] = useState<string | null>(null);
  // Estado para manejar mensajes de error

  const [loading, setLoading] = useState(false);
  // Estado para manejar la animación de carga / deshabilitar inputs mientras se procesa

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  // Función que actualiza el estado del formulario dinámicamente según el name del input

  const validarFormulario = () => {
    if (!form.nombre || !form.email || !form.password || !form.confirmPassword || !form.cicloFormativo)
      return "Todos los campos son obligatorios";
    // Valida que todos los campos tengan valor

    if (!/\S+@\S+\.\S+/.test(form.email)) return "Email no válido"; 
    // Valida que el email tenga formato correcto

    if (form.password.length < 6) return "La contraseña debe tener al menos 6 caracteres"; 
    // Valida la longitud mínima de la contraseña

    if (form.password !== form.confirmPassword) return "Las contraseñas no coinciden"; 
    // Valida que las contraseñas coincidan

    return null; 
    // Si todo está correcto, no hay error
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault(); 
    // Evita que el formulario recargue la página al enviar

    setError(null); 
    setLoading(true); 
    // Limpia errores previos y activa el estado de carga

    const errorValidacion = validarFormulario(); 
    if (errorValidacion) {
      setError(errorValidacion); 
      setLoading(false); 
      return; 
    }
    // Valida el formulario; si hay error, lo muestra y detiene el envío

    try {
      const existe = await usuarioRepo.getByEmail(form.email); 
      if (existe) {
        setError("El email ya está registrado");
        setLoading(false);
        return;
      }
      // Comprueba si ya existe un usuario con ese email

      const nuevoUsuario = await usuarioRepo.create({
        nombre: form.nombre,
        email: form.email,
        password: form.password,
        cicloFormativo: form.cicloFormativo,
        rol: "estudiante"
      });
      // Crea un nuevo usuario en localStorage

      const modulos = await moduloRepo.getAll();
      const modulosCiclo = modulos.filter(m => m.cicloFormativo === form.cicloFormativo);
      // Obtiene todos los módulos y filtra los que pertenecen al ciclo seleccionado

      for (const modulo of modulosCiclo) {
        await moduloEstudianteRepo.create({
          moduloId: modulo.id,
          estudianteId: nuevoUsuario.id,
          estado: "cursando",
          notas: {}
        });
      }
      // Para cada módulo del ciclo, crea un registro de estudiante cursando ese módulo

      inicializarTareasMock(nuevoUsuario.id);
      // Crea tareas de prueba para el nuevo estudiante

      navigate("/login"); 
      // Redirige a la página de login al finalizar
    } catch {
      setError("Error al registrar"); 
      // Captura cualquier error inesperado y lo muestra
    } finally {
      setLoading(false); 
      // Siempre desactiva la animación de carga al terminar
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md space-y-6 rounded-lg bg-white p-8 shadow-md">
      {/* Formulario principal con estilos de Tailwind */}
      <h1 className="text-2xl font-bold text-center text-gray-800">Registro de Estudiante</h1>

      {error && <p className="text-sm text-red-500">{error}</p>}
      {/* Muestra mensaje de error si existe */}

      <div>
        <Label>Nombre Completo</Label>
        <Input name="nombre" value={form.nombre} onChange={handleChange} disabled={loading} />
      </div>
      {/* Input para el nombre */}

      <div>
        <Label>Correo Electrónico</Label>
        <Input type="email" name="email" value={form.email} onChange={handleChange} disabled={loading} />
      </div>
      {/* Input para email */}

      <div>
        <Label>Contraseña</Label>
        <Input type="password" name="password" value={form.password} onChange={handleChange} disabled={loading} />
      </div>
      {/* Input para contraseña */}

      <div>
        <Label>Confirmar Contraseña</Label>
        <Input type="password" name="confirmPassword" value={form.confirmPassword} onChange={handleChange} disabled={loading} />
      </div>
      {/* Input para confirmar contraseña */}

      <div>
        <Label>Ciclo Formativo</Label>
        <select
          name="cicloFormativo"
          value={form.cicloFormativo}
          onChange={handleChange}
          className="w-full px-4 py-3 border border-gray-300 rounded-md bg-white"
          disabled={loading}
        >
          <option value="">Selecciona un ciclo</option>
          <option value="DAW">DAW</option>
          <option value="DAM">DAM</option>
          <option value="ASIX">ASIX</option>
          <option value="SMR">SMR</option>
        </select>
      </div>
      {/* Selector de ciclo formativo */}

      <Button type="submit" disabled={loading} className="w-full bg-indigo-600 text-white">
        {loading ? "Registrando..." : "Registrarse"}
      </Button>
      {/* Botón de enviar, cambia el texto mientras carga */}

      <p className="text-center text-sm text-gray-500 mt-4">
        ¿Tienes cuenta?{" "} 
        <a href="/login" className="text-indigo-600 font-medium hover:underline">
          Inicia sesión
        </a>
      </p>
      {/* Enlace a la página de login */}
    </form>
  );
}