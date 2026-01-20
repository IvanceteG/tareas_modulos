import { useState } from 'react';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { Label } from '../components/ui/label';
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

    const errorValidacion = validarFormulario();
    if (errorValidacion) {
      setError(errorValidacion);
      return;
    }

    const existe = await usuarioRepo.getByEmail(form.email);
    if (existe) {
      setError('El email ya está registrado');
      return;
    }

    const nuevoUsuario = await usuarioRepo.create({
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
        estudianteId: nuevoUsuario.id,
        estado: 'cursando',
        notas: {}
      });
    }

    navigate('/login');
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md space-y-4 rounded-xl bg-white p-6 shadow">
      <h1 className="text-xl font-bold">Registro de Estudiante</h1>

      {error && <p className="text-sm text-red-500">{error}</p>}

      <div>
        <Label>Nombre</Label>
        <Input name="nombre" value={form.nombre} onChange={handleChange} />
      </div>

      <div>
        <Label>Email</Label>
        <Input type="email" name="email" value={form.email} onChange={handleChange} />
      </div>

      <div>
        <Label>Contraseña</Label>
        <Input type="password" name="password" value={form.password} onChange={handleChange} />
      </div>

      <div>
        <Label>Confirmar contraseña</Label>
        <Input type="password" name="confirmPassword" value={form.confirmPassword} onChange={handleChange} />
      </div>

      <div>
        <Label>Ciclo formativo</Label>
        <select
          name="cicloFormativo"
          value={form.cicloFormativo}
          onChange={handleChange}
          className="w-full rounded-md border p-2"
        >
          <option value="">Selecciona un ciclo</option>
          <option value="DAW">DAW</option>
          <option value="DAM">DAM</option>
          <option value="ASIX">ASIX</option>
          <option value="SMR">SMR</option>
        </select>
      </div>

      <Button type="submit" className="w-full">
        Registrarse
      </Button>
    </form>
  );
}