<<<<<<< HEAD
import { Button } from "../components/ui/button";
=======
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
>>>>>>> historia5

export default function LoginPage() {
  const navigate = useNavigate();
  const { login, error, user } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    if (user?.role === "estudiante"){
      navigate("/EstudianteDashboard");
    } else if (user?.role === "admin"){
      navigate("/AdminDashboard");
    }
  }, [user]);

<<<<<<< HEAD
                    <Button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 rounded-lg transition duration-200 ease-in-out transform hover:scale-105 cursor-pointer">
                        Iniciar Sesión
                    </Button>
                   
                </form>
=======
  const handleSubmit = async (e: any) => {
    e.preventDefault();
    await login(email, password);
  };
>>>>>>> historia5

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