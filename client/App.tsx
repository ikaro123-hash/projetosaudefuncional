import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Layout from "./components/layout/Layout";
import AppHome from "./pages/AppHome";
import Prontuario from "./pages/Prontuario";
import Agendar from "./pages/Agendar";
import Fila from "./pages/Fila";
import Cadastro from "./pages/Cadastro";
import PatientDashboard from "./pages/PatientDashboard";
import Doctor from "./pages/Doctor";
import Atendente from "./pages/Atendente";
import { AppStoreProvider } from "./state/app-store";
import { AuthProvider } from "./state/auth-context";
import ProtectedRoute from "./components/ProtectedRoute";

const App = () => (
  <TooltipProvider>
    <Toaster />
    <Sonner />
    <AuthProvider>
      <AppStoreProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />

            <Route
              path="/app"
              element={
                <ProtectedRoute>
                  <Layout>
                    <AppHome />
                  </Layout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/paciente"
              element={
                <ProtectedRoute requiredRole={["paciente"]}>
                  <Layout>
                    <PatientDashboard />
                  </Layout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/medico"
              element={
                <ProtectedRoute requiredRole={["medico"]}>
                  <Layout>
                    <Doctor />
                  </Layout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/atendente"
              element={
                <ProtectedRoute requiredRole={["atendente"]}>
                  <Layout>
                    <Atendente />
                  </Layout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/prontuario"
              element={
                <ProtectedRoute requiredRole={["paciente"]}>
                  <Layout>
                    <Prontuario />
                  </Layout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/agendar"
              element={
                <ProtectedRoute requiredRole={["paciente"]}>
                  <Layout>
                    <Agendar />
                  </Layout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/fila"
              element={
                <ProtectedRoute requiredRole={["paciente"]}>
                  <Layout>
                    <Fila />
                  </Layout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/exames"
              element={
                <ProtectedRoute requiredRole={["paciente"]}>
                  <Layout>
                    <Prontuario initialTab="exames" />
                  </Layout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/cadastro"
              element={
                <ProtectedRoute>
                  <Layout>
                    <Cadastro />
                  </Layout>
                </ProtectedRoute>
              }
            />

            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </AppStoreProvider>
    </AuthProvider>
  </TooltipProvider>
);

createRoot(document.getElementById("root")!).render(<App />);
