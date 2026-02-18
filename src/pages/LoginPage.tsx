import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { LocalStorageUsuarioRepository } from "../data/repositories/LocalStorageUsuarioRepository";

export default function LoginPage() {
  const navigate = useNavigate();
  const usuarioRepo = new LocalStorageUsuarioRepository();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setError(null);

    const usuario = await usuarioRepo.getByEmail(email);

    if (!usuario) {
      setError("El usuario no existe");
      return;
    }

    if (usuario.password !== password) {
      setError("Contraseña incorrecta");
      return;
    }

    localStorage.setItem("sessionUser", JSON.stringify(usuario));

    navigate("/EstudianteDashboard");
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-lg max-w-md w-full p-8">
        <h1 className="text-3xl font-bold text-center mb-8">Iniciar Sesión</h1>

        {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

        <form className="space-y-6" onSubmit={handleSubmit}>
          <div>
            <label className="block mb-2">Correo Electrónico</label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg"
              required
            />
          </div>

          <div>
            <label className="block mb-2">Contraseña</label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg"
              required
            />
          </div>

          <button type="submit" className="w-full bg-indigo-600 text-white py-2 rounded-lg">
            Iniciar Sesión
          </button>
        </form>
      </div>
    </div>
  );
}