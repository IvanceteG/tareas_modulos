export function Header() {
  return (
    <header>
      <div className="flex row-auto bg-gray-200 p-4 space-x-4">
        <h1 className="font-semibold ">Gestor de Tareas y Módulos</h1>
        <nav className="ml-auto">
          <ul className="flex m-2 gap-12">
            <li className="hover:transition-transform hover:scale-110">
              <a href="../App.tsx">Página Principal</a>
            </li>
            <li className="hover:transition-transform hover:scale-110">
              <a href="./pages/LoginPage.tsx">Iniciar Sesión</a>
            </li>
            <li className="hover:transition-transform hover:scale-110">
              <a href="./pages/RegisterPage.tsx">Regístrate</a>
            </li>
            <li className="hover:transition-transform hover:scale-110">
              <a href="./pages/EstudianteDashboard.tsx">Menú Estudiantes</a>
            </li>
            <li className="hover:transition-transform hover:scale-110">
              <a href="./pages/AdminDashboard.tsx">Menú Administradores/Profesores</a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
