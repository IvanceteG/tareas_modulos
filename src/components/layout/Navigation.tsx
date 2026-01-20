import { useNavigate, useLocation } from 'react-router-dom';

export default function Navigation() {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Inici' },
    { path: '/estudiante-dashboard', label: 'Estudiant' },
    { path: '/admin-dashboard', label: 'Admin' },
    { path: '/register', label: 'Registre' },
    { path: '/login', label: 'Login' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="bg-gray-800 text-white p-4">
      <div className="flex gap-4">
        {navItems.map((item) => (
          <button
            key={item.path}
            onClick={() => navigate(item.path)}
            className={`px-4 py-2 rounded ${
              isActive(item.path)
                ? 'bg-blue-600'
                : 'bg-gray-700 hover:bg-gray-600'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
    </nav>
  );
}