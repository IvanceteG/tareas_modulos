import { useState } from 'react';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { useNavigate } from 'react-router-dom';
import type { CicloFormativo } from '../types';
import { LocalStorageUsuarioRepository } from '../data/repositories/LocalStorageUsuarioRepository';
import { LocalStorageModuloRepository } from '../data/repositories/LocalStorageModuloRepository';
import { LocalStorageModuloEstudianteRepository } from '../data/repositories/LocalStorageModuloEstudianteRepository';

export function RegisterForm() {
  const navigate = useNavigate();

  const usuarioRepo = new LocalStorageUsuarioRepository();
  const moduloRepo = new LocalStorageModuloRepository();
  const moduloEstudianteRepo = new LocalStorageModuloEstudianteRepository();

  const [form, setForm] = useState({
    nombre: '',
    email: '',
    password: '',
    confirmPassword: '',
    cicloFormativo: '' as CicloFormativo
  });

  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validarFormulario = () => {
    if (!form.nombre || !form.email || !form.password || !form.confirmPassword || !form.cicloFormativo) {
      return 'Todos los campos son obligatorios';
    }
    if (!/\S+@\S+\.\S+/.test(form.email)) {
      return 'Email no válido';
    }
    if (form.password.length < 6) {
      return 'La contraseña debe tener al menos 6 caracteres';
    }
    if (form.password !== form.confirmPassword) {
      return 'Las contraseñas no coinciden';
    }
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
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
        setError('El email ya está registrado');
        setLoading(false);
        return;
      }

      await usuarioRepo.create({
        nombre: form.nombre,
        email: form.email,
        cicloFormativo: form.cicloFormativo,
        rol: 'estudiante'
      });

      const modulos = await moduloRepo.getAll();
      const modulosCiclo = modulos.filter(
        m => m.cicloFormativo === form.cicloFormativo
      );

      for (const modulo of modulosCiclo) {
        await moduloEstudianteRepo.create({
          moduloId: modulo.id,
          estudianteId: 'temp-id',
          estado: 'cursando',
          notas: {}
        });
      }

      navigate('/login');
    } catch (err) {
      setError('Error al registrar. Intenta de nuevo.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md space-y-4 rounded-xl bg-white p-6 shadow">
      <h1 className="text-xl font-bold">Registro de Estudiante</h1>

      {error && <p className="text-sm text-red-500 mb-4">{error}</p>}

      <div>
        <Label>Nombre Completo</Label>
        <Input 
          name="nombre" 
          value={form.nombre} 
          onChange={handleChange}
          placeholder="Tu nombre completo"
          disabled={loading}
        />
      </div>

      <div>
        <Label>Correo Electrónico</Label>
        <Input 
          type="email" 
          name="email" 
          value={form.email} 
          onChange={handleChange}
          placeholder="tu@email.com"
          disabled={loading}
        />
      </div>

      <div>
        <Label>Contraseña</Label>
        <Input 
          type="password" 
          name="password" 
          value={form.password} 
          onChange={handleChange}
          placeholder="Contraseña"
          disabled={loading}
        />
      </div>

      <div>
        <Label>Confirmar Contraseña</Label>
        <Input 
          type="password" 
          name="confirmPassword" 
          value={form.confirmPassword} 
          onChange={handleChange}
          placeholder="Confirma tu contraseña"
          disabled={loading}
        />
      </div>

      <div>
        <Label>Ciclo Formativo</Label>
        <select
          name="cicloFormativo"
          value={form.cicloFormativo}
          onChange={handleChange}
          className="w-full rounded-md border border-gray-300 p-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          disabled={loading}
        >
          <option value="">Selecciona un ciclo</option>
          <option value="DAW">DAW - Desarrollo Aplicaciones Web</option>
          <option value="DAM">DAM - Desarrollo Aplicaciones Móviles</option>
          <option value="ASIX">ASIX - Administración Sistemas</option>
          <option value="SMR">SMR - Sistemas Microinformáticos</option>
        </select>
      </div>

      <Button 
        type="submit" 
        className="w-full"
        disabled={loading}
      >
        {loading ? 'Registrando...' : 'Registrarse'}
      </Button>

      <p className="text-center text-sm text-gray-600">
        ¿Ya tienes cuenta?{' '}
        <a href="/login" className="text-indigo-600 hover:text-indigo-700 font-semibold">
          Inicia sesión
        </a>
      </p>
    </form>
  );
}