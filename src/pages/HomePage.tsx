
export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="text-center">
        <h1 className="text-5xl font-bold text-gray-800 mb-4">
          Tareas Módulos
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Gestiona tus módulos y tareas
        </p>
        <div className="flex gap-4 justify-center">
          <a
            href="/login"
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-8 py-3 rounded-lg transition"
          >
            Iniciar Sesión
          </a>
          <a
            href="/register"
            className="bg-white hover:bg-gray-50 text-indigo-600 font-semibold px-8 py-3 rounded-lg border-2 border-indigo-600 transition"
          >
            Registrarse
          </a>
        </div>
      </div>
    </div>
  );
}