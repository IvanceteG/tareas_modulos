import "../App.css";

export function Header() {
  return (
    <header>
      <h1 className="font-bold">Gestión de Módulos y Tareas</h1>
      <nav>
        <ul>
          <li>
            <a href="#">Módulos</a>
          </li>

          <li>
            <a href="#">Tareas</a>
          </li>

          <li>
            <a href="#">Menú Estudiante</a>
          </li>

          <li>
            <a href="#">Menú Administrador</a>
          </li>

          <li>
            <a href="#">Iniciar Sesión</a>
          </li>

          <li>
            <a href="#">Regístrate</a>
          </li>

          <li>
            <a href="#">Cerrar Sesión</a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
