import React, { createContext, useContext, useState, useEffect, type ReactNode } from "react";

interface AuthState {
  token: string | null;
  fullName: string | null;
  role: string | null;
  login: (token: string, fullName: string, role: string) => void;
  logout: () => void;
  loading: boolean;
}

const AuthContext = createContext<AuthState | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(null);
  const [fullName, setFullName] = useState<string | null>(null);
  const [role, setRole] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setToken(localStorage.getItem("token"));
    setFullName(localStorage.getItem("fullName"));
    setRole(localStorage.getItem("role"));
    setLoading(false);
  }, []);

  const login = (token: string, fullName: string, role: string) => {
    setToken(token);
    setFullName(fullName);
    setRole(role);
    localStorage.setItem("token", token);
    localStorage.setItem("fullName", fullName);
    localStorage.setItem("role", role);
  };

  const logout = () => {
    setToken(null);
    setFullName(null);
    setRole(null);
    localStorage.clear();
  };

  return (
    <AuthContext.Provider value={{ token, fullName, role, login, logout, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  );
}

// Hook للاستخدام في أي مكون بسهولة
export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) throw new Error("useAuth must be used within AuthProvider");
  return context;
}
