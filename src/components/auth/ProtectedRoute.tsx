import { Navigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import type { JSX } from "react";


interface Props {
children: JSX.Element;
role?: "estudiante" | "admin";
}


export default function ProtectedRoute({ children, role }: Props) {
const { user } = useAuth();


if (!user) return <Navigate to="/login" replace />;
if (role && user.role !== role) return <Navigate to="/" replace />;


return children;
}