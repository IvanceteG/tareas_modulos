// Importamos hooks de React Router
import { useNavigate, useLocation } from 'react-router-dom';

// Componente de navegación principal
export default function Navigation() {
  // Hook para navegar a otra ruta programáticamente
  const navigate = useNavigate();
  
  // Hook para obtener información de la ruta actual
  const location = useLocation();

  // Definimos los elementos de navegación: path y etiqueta
  const navItems = [
    { path: '/', label: 'Inici' },                // Página principal
    { path: '/estudiante-dashboard', label: 'Estudiant' }, // Dashboard estudiante
    { path: '/admin-dashboard', label: 'Admin' },          // Dashboard administrador
    { path: '/register', label: 'Registre' },     // Registro
    { path: '/login', label: 'Login' },           // Login
  ];

  // Función que devuelve true si la ruta actual coincide con el path
  const isActive = (path: string) => location.pathname === path;

  return (
    // Contenedor del nav con fondo gris oscuro y texto blanco
    <nav className="bg-gray-800 text-white p-4">
      <div className="flex gap-4">
        {/* Iteramos sobre cada elemento de navegación */}
        {navItems.map((item) => (
          <button
            key={item.path}                   // Key única por ruta
            onClick={() => navigate(item.path)} // Navegación al hacer click
            className={`px-4 py-2 rounded ${
              isActive(item.path)              // Si la ruta está activa, azul
                ? 'bg-blue-600'
                : 'bg-gray-700 hover:bg-gray-600' // Sino gris con hover
            }`}
          >
            {item.label}                      {/* Texto del botón */}
          </button>
        ))}
      </div>
    </nav>
  );
}