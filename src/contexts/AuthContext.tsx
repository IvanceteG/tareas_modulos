import { createContext, useContext, useState, ReactNode } from "react";


export type UserRole = "estudiante" | "admin";


interface User {
id: string;
name: string;
role: UserRole;
}


interface AuthContextType {
user: User | null;
login: (role: UserRole) => void;
logout: () => void;
}


const AuthContext = createContext<AuthContextType | undefined>(undefined);


export function AuthProvider({ children }: { children: ReactNode }) {
const [user, setUser] = useState<User | null>(null);


const login = (role: UserRole) => {
setUser({ id: "1", name: "Usuario Demo", role });
};


const logout = () => setUser(null);


return (
<AuthContext.Provider value={{ user, login, logout }}>
{children}
</AuthContext.Provider>
);
}


export function useAuth() {
const context = useContext(AuthContext);
if (!context) throw new Error("useAuth debe usarse dentro de AuthProvider");
return context;
}