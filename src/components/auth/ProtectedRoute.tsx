import { Navigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import type { JSX } from "react";

// Definimos qué props recibe este componente
interface Props {
  children: JSX.Element; // El contenido/página que queremos proteger
  role?: "estudiante" | "admin"; // Rol requerido (opcional)
}

export default function ProtectedRoute({ children, role }: Props) {
  // Obtenemos el usuario actual del contexto de autenticación
  const { user } = useAuth();

  // Si no hay usuario, redirigimos a login
  // (El usuario no está autenticado)
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Si especificamos un rol requerido y el usuario no tiene ese rol,
  // redirigimos a home (el usuario no tiene permisos)
  if (role && user.role !== role) {
    return <Navigate to="/" replace />;
  }

  // Si pasó todas las validaciones, mostramos el contenido protegido
  return children;
}