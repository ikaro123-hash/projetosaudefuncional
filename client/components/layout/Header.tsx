import { Link, useLocation, useNavigate } from "react-router-dom";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";
import { useAuth } from "@/state/auth-context";
import { LogOut, Menu, X } from "lucide-react";

export default function Header() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout, isAuthenticated } = useAuth();
  const [contrast, setContrast] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("sd360_contrast");
    const isOn = stored === "1";
    setContrast(isOn);
    document.documentElement.classList.toggle("contrast", isOn);
  }, []);

  const toggleContrast = (value: boolean) => {
    setContrast(value);
    document.documentElement.classList.toggle("contrast", value);
    localStorage.setItem("sd360_contrast", value ? "1" : "0");
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  // role-aware nav
  const navItems = (() => {
    const base = [{ to: "/app", label: "Início" }];
    if (!isAuthenticated) return [];

    if (user?.role === "paciente")
      return [
        ...base,
        { to: "/prontuario", label: "Prontuário" },
        { to: "/agendar", label: "Agendar" },
        { to: "/fila", label: "Minha Fila" },
        { to: "/exames", label: "Exames" },
      ];
    if (user?.role === "medico")
      return [...base, { to: "/medico", label: "Médico" }];
    if (user?.role === "atendente")
      return [...base, { to: "/atendente", label: "Atendente" }];
    return base;
  })();

  return (
    <header className="w-full border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex items-center justify-between py-4">
        <Link
          to={isAuthenticated ? "/app" : "/"}
          className="flex items-center gap-2"
        >
          <div className="h-8 w-8 rounded-md bg-primary/10 ring-1 ring-primary/30 flex items-center justify-center text-primary font-extrabold">
            SD
          </div>
          <span className="font-bold tracking-tight text-lg">
            Saúde Digital <span className="text-primary">360</span>
          </span>
        </Link>

        {isAuthenticated && (
          <nav className="hidden md:flex items-center gap-6 text-sm">
            {navItems.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                className={cn(
                  "hover:text-primary transition-colors",
                  location.pathname === n.to && "text-primary font-semibold",
                )}
              >
                {n.label}
              </Link>
            ))}
          </nav>
        )}

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            {isAuthenticated && (
              <div className="hidden sm:flex items-center gap-2 text-sm">
                <span className="text-muted-foreground">
                  {user?.first_name}
                </span>
                <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">
                  {user?.role}
                </span>
              </div>
            )}
          </div>

          <div className="flex items-center gap-2 text-xs">
            <span className="hidden sm:inline">Alto contraste</span>
            <Switch checked={contrast} onCheckedChange={toggleContrast} />
          </div>

          {isAuthenticated && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleLogout}
              className="gap-1"
            >
              <LogOut className="h-4 w-4" />
              <span className="hidden sm:inline">Sair</span>
            </Button>
          )}

          <button
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && isAuthenticated && (
        <div className="md:hidden border-t">
          <nav className="flex flex-col">
            {navItems.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  "px-4 py-2 hover:bg-muted transition-colors text-sm",
                  location.pathname === n.to && "text-primary font-semibold",
                )}
              >
                {n.label}
              </Link>
            ))}
            <button
              onClick={() => {
                handleLogout();
                setMobileMenuOpen(false);
              }}
              className="px-4 py-2 hover:bg-muted transition-colors text-sm text-left flex items-center gap-2"
            >
              <LogOut className="h-4 w-4" />
              Sair
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
