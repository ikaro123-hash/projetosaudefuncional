import React, { createContext, useContext, useEffect, useState } from "react";
import { authAPI } from "@/lib/api";
import { toast } from "@/hooks/use-toast";

export type UserRole = "paciente" | "medico" | "atendente" | "admin" | null;

export interface User {
  id: number;
  username: string;
  email: string;
  first_name: string;
  last_name: string;
  role: UserRole;
  cpf?: string;
  crm?: string;
}

export interface AuthContextType {
  user: User | null;
  loading: boolean;
  isAuthenticated: boolean;
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
  register: (data: any) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // Check if user is logged in on mount
  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem("access_token");
      if (token) {
        try {
          const response = await authAPI.getMe();
          setUser(response.data);
        } catch (error) {
          localStorage.removeItem("access_token");
          localStorage.removeItem("refresh_token");
          setUser(null);
        }
      }
      setLoading(false);
    };

    checkAuth();
  }, []);

  const login = async (username: string, password: string) => {
    try {
      const response = await authAPI.login(username, password);
      const { access, refresh } = response.data;

      localStorage.setItem("access_token", access);
      localStorage.setItem("refresh_token", refresh);

      const userResponse = await authAPI.getMe();
      setUser(userResponse.data);

      toast({
        title: "Login realizado",
        description: `Bem-vindo, ${userResponse.data.first_name}!`,
      });
    } catch (error: any) {
      toast({
        title: "Erro no login",
        description: error.response?.data?.detail || "Credenciais inválidas",
        variant: "destructive",
      });
      throw error;
    }
  };

  const logout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    setUser(null);
    toast({
      title: "Logout realizado",
      description: "Até logo!",
    });
  };

  const register = async (data: any) => {
    try {
      const response = await authAPI.register(data);
      toast({
        title: "Cadastro realizado",
        description: "Faça login para continuar",
      });
      return response.data;
    } catch (error: any) {
      toast({
        title: "Erro no cadastro",
        description: error.response?.data?.detail || "Erro ao registrar",
        variant: "destructive",
      });
      throw error;
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated: !!user,
        login,
        logout,
        register,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
