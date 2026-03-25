// Importa los estilos globales de la aplicación
import './App.css'

// Importa los componentes de React Router para gestionar la navegación
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'

// Importa el proveedor de autenticación que envuelve toda la app
import { AuthProvider } from './contexts/AuthProvider'

// Importa el header que aparece en todas las páginas
import { Header } from './components/layout/Header'

// Importa todas las páginas de la aplicación
import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import EstudianteDashboard from './pages/EstudianteDashboard'
import AdminDashboard from './pages/AdminDashboard'

// Importa el componente que protege las rutas privadas
import ProtectedRoute from './components/auth/ProtectedRoute'

// Importa componentes de contenido usados directamente en rutas
import ModulsEstudiant from './components/common/modulos/ModulsEstudiant'
import ModulDetallPage from './pages/ModulDetallPage'

// Importa la página pública del catálogo de módulos (sin login)
import ModulsPublicPage from './pages/ModulsPublicPage'

// Componente principal de la aplicación
function App() {
  return (
    // Router envuelve toda la app para que funcione la navegación
    <Router>
      {/* AuthProvider proporciona la autenticación a toda la app */}
      <AuthProvider>
        {/* Header está fuera de Routes porque aparece en todas las páginas */}
        <Header />

        {/* Routes define todas las rutas de la aplicación */}
        <Routes>
          {/* RUTAS PÚBLICAS */}
          {/* Cualquiera puede acceder sin estar autenticado */}
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* RUTA PÚBLICA - Catálogo de módulos por ciclo */}
          {/* Accesible sin login: cualquier visitante puede explorar los módulos */}
          <Route path="/modulos-publicos" element={<ModulsPublicPage />} />

          {/* RUTAS PROTEGIDAS - ESTUDIANTE */}
          {/* Solo pueden acceder usuarios autenticados con rol "estudiante" */}
          <Route
            path="/estudiante"
            element={
              <ProtectedRoute role="estudiante">
                <EstudianteDashboard />
              </ProtectedRoute>
            }
          />
          {/* Ruta para módulos del estudiante */}
          <Route
            path="/estudiante/modulos"
            element={
              <ProtectedRoute role="estudiante">
                <div className="max-w-6xl mx-auto px-6 py-8">
                  <ModulsEstudiant />
                </div>
              </ProtectedRoute>
            }
          />

          {/* RUTAS PROTEGIDAS - ADMIN */}
          {/* Solo pueden acceder usuarios autenticados con rol "admin" */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute role="admin">
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          {/* Ruta de detalle de módulo - el estudiante ve sus tareas y notas */}
          <Route
            path="/estudiante/modulos/:moduloEstudianteId"
            element={
              <ProtectedRoute role="estudiante">
                <ModulDetallPage />
              </ProtectedRoute>
            }
          />

          {/* Ruta de gestión de módulos para admin - integrada al dashboard */}
          <Route
            path="/admin/modulos"
            element={
              <ProtectedRoute role="admin">
                <AdminDashboard />
              </ProtectedRoute>
            }
          />

          {/* Ruta para cualquier otra URL no definida - redirige a home */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </Router>
  )
}

export default App
