import { useState } from "react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Label } from "./ui/label";
import { useNavigate } from "react-router-dom";
import type { CicloFormativo } from "../types";
import { LocalStorageUsuarioRepository } from "../data/repositories/LocalStorageUsuarioRepository";
import { LocalStorageModuloRepository } from "../data/repositories/LocalStorageModuloRepository";
import { LocalStorageModuloEstudianteRepository } from "../data/repositories/LocalStorageModuloEstudianteRepository";
import { inicializarTareasMock } from "../data/mockData";

// Instancias únicas fuera del componente
const usuarioRepo = new LocalStorageUsuarioRepository();
const moduloRepo = new LocalStorageModuloRepository();
const moduloEstudianteRepo = new LocalStorageModuloEstudianteRepository();

export function RegisterForm() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    nombre: "",
    email: "",
    password: "",
    confirmPassword: "",
    cicloFormativo: "" as CicloFormativo
  });

  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validarFormulario = () => {
    if (!form.nombre || !form.email || !form.password || !form.confirmPassword || !form.cicloFormativo)
      return "Todos los campos son obligatorios";
    if (!/\S+@\S+\.\S+/.test(form.email)) return "Email no válido";
    if (form.password.length < 6) return "La contraseña debe tener al menos 6 caracteres";
    if (form.password !== form.confirmPassword) return "Las contraseñas no coinciden";
    return null;
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const errorValidacion = validarFormulario();
    if (errorValidacion) {
      setError(errorValidacion);
      setLoading(false);
      return;
    }

    try {
      const existe = await usuarioRepo.getByEmail(form.email);
      if (existe) {
        setError("El email ya está registrado");
        setLoading(false);
        return;
      }

      const nuevoUsuario = await usuarioRepo.create({
        nombre: form.nombre,
        email: form.email,
        password: form.password,
        cicloFormativo: form.cicloFormativo,
        rol: "estudiante"
      });

      const modulos = await moduloRepo.getAll();
      const modulosCiclo = modulos.filter(m => m.cicloFormativo === form.cicloFormativo);

      for (const modulo of modulosCiclo) {
        await moduloEstudianteRepo.create({
          moduloId: modulo.id,
          estudianteId: nuevoUsuario.id,
          estado: "cursando",
          notas: {}
        });
      }

      // Inyectar tareas mock para el nuevo estudiante
      inicializarTareasMock(nuevoUsuario.id);

      navigate("/login");
    } catch {
      setError("Error al registrar");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md space-y-6 rounded-lg bg-white p-8 shadow-md">
      <h1 className="text-2xl font-bold text-center text-gray-800">Registro de Estudiante</h1>

      {error && <p className="text-sm text-red-500">{error}</p>}

      <div>
        <Label>Nombre Completo</Label>
        <Input name="nombre" value={form.nombre} onChange={handleChange} disabled={loading} />
      </div>

      <div>
        <Label>Correo Electrónico</Label>
        <Input type="email" name="email" value={form.email} onChange={handleChange} disabled={loading} />
      </div>

      <div>
        <Label>Contraseña</Label>
        <Input type="password" name="password" value={form.password} onChange={handleChange} disabled={loading} />
      </div>

      <div>
        <Label>Confirmar Contraseña</Label>
        <Input type="password" name="confirmPassword" value={form.confirmPassword} onChange={handleChange} disabled={loading} />
      </div>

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

      <Button type="submit" disabled={loading} className="w-full bg-indigo-600 text-white">
        {loading ? "Registrando..." : "Registrarse"}
      </Button>
      <p className="text-center text-sm text-gray-500 mt-4">
        {/* el entrecomillado de aqui sirve para hacer un espacio */}
        ¿Tienes cuenta?{" "} 
        <a href="/login" className="text-indigo-600 font-medium hover:underline">
          Inicia sesión
        </a>
      </p>

    </form>
  );
}