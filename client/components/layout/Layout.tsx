import Header from "./Header";
import { ReactNode } from "react";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-8">{children}</main>
      <footer className="border-t">
        <div className="container mx-auto px-4 py-6 text-xs text-muted-foreground flex flex-col sm:flex-row gap-2 sm:gap-0 items-center justify-between">
          <p>
            © {new Date().getFullYear()} Saúde Digital 360 — Plataforma pública
            integrada
          </p>
          <p>
            LGPD: Seus dados são criptografados e usados apenas para fins de
            atendimento em saúde.
          </p>
        </div>
      </footer>
    </div>
  );
}
