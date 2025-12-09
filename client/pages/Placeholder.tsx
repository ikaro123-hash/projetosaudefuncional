import { useLocation } from "react-router-dom";

const titles: Record<string, { title: string; description: string }> = {
  "/prontuario": {
    title: "Prontuário Eletrônico do Paciente",
    description:
      "Aqui você visualizará histórico médico, prescrições e atendimentos.",
  },
  "/agendar": {
    title: "Agendar Consulta",
    description:
      "Escolha local, especialidade e horário disponível para sua consulta.",
  },
  "/fila": {
    title: "Minha Fila",
    description:
      "Acompanhe sua posição e tempo estimado de espera em tempo real.",
  },
  "/exames": {
    title: "Exames",
    description: "Resultados e solicitações de exames em um só lugar.",
  },
};

export default function Placeholder() {
  const { pathname } = useLocation();
  const meta = titles[pathname] ?? {
    title: "Seção",
    description: "Conteúdo em breve.",
  };

  return (
    <div className="max-w-2xl mx-auto text-center py-20">
      <h1 className="text-2xl md:text-3xl font-bold tracking-tight">
        {meta.title}
      </h1>
      <p className="mt-2 text-muted-foreground">{meta.description}</p>
      <div className="mt-8 rounded-lg border p-6 bg-muted/30 text-sm text-muted-foreground">
        Esta é uma tela placeholder. Peça para preencher esta seção com as
        funcionalidades desejadas quando estiver pronto.
      </div>
    </div>
  );
}
