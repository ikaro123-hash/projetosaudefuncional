import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/state/auth-context";

export default function AppHome() {
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    if (user?.role === "paciente") {
      navigate("/paciente");
    } else if (user?.role === "medico") {
      navigate("/medico");
    } else if (user?.role === "atendente") {
      navigate("/atendente");
    }
  }, [user, navigate]);

  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="text-center">
        <div className="mb-4 h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto"></div>
        <p className="text-muted-foreground">Carregando...</p>
      </div>
    </div>
  );
}
