import { useState, ReactNode } from "react";
import { AuthContext, type UserRole, type User, type AuthContextType } from "./AuthContext";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const login = (email: string, password: string, role: UserRole) => {
    setIsLoading(true);

    setTimeout(() => {
      setUser({
        id: "1",
        name: "Usuario Demo",
        email: email,
        role: role,
      });
      setIsLoading(false);
    }, 500);
  };

  const logout = () => {
    setUser(null);
  };

  const value: AuthContextType = { user, login, logout, isLoading };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}