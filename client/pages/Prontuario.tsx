import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CalendarDays, Stethoscope, FileText, Pill } from "lucide-react";
import { useAppStore } from "@/state/app-store";

export default function Prontuario({
  initialTab = "consultas",
}: {
  initialTab?: "consultas" | "exames" | "prescricoes" | "atendimentos";
}) {
  const { state } = useAppStore();
  const me = state.currentUserId
    ? state.patients[state.currentUserId]
    : undefined;
  const entries = me?.pep ?? [];
  const byType = (t: string) =>
    entries
      .filter((e) => e.type === t)
      .map((e) => ({
        id: e.id,
        data: e.date,
        profissional: e.professional,
        detalhes: e.details,
      }));

  const Section = ({
    title,
    icon: Icon,
    items,
  }: {
    title: string;
    icon: any;
    items: {
      id: string;
      data: string;
      profissional: string;
      detalhes: string;
    }[];
  }) => (
    <div className="space-y-3">
      {items.map((it) => (
        <Card key={it.id} className="border-border/80">
          <CardContent className="p-4 flex items-start gap-4">
            <div className="p-2 rounded-md bg-primary/10 text-primary">
              <Icon className="h-5 w-5" />
            </div>
            <div className="flex-1">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                <div className="font-medium">{title}</div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <span className="inline-flex items-center gap-1">
                    <CalendarDays className="h-4 w-4" />
                    {it.data}
                  </span>
                  <Badge variant="secondary" className="uppercase">
                    {it.profissional}
                  </Badge>
                </div>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">
                {it.detalhes}
              </p>
            </div>
          </CardContent>
        </Card>
      ))}
      {items.length === 0 && (
        <div className="text-sm text-muted-foreground">
          Sem registros nesta seção.
        </div>
      )}
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-2xl md:text-3xl font-bold tracking-tight mb-4">
        Prontuário Eletrônico do Paciente
      </h1>
      <Tabs defaultValue={initialTab} className="w-full">
        <TabsList className="w-full grid grid-cols-2 sm:inline-flex sm:w-auto">
          <TabsTrigger value="consultas">Consultas</TabsTrigger>
          <TabsTrigger value="exames">Exames</TabsTrigger>
          <TabsTrigger value="prescricoes">Prescrições</TabsTrigger>
          <TabsTrigger value="atendimentos">Atendimentos</TabsTrigger>
        </TabsList>
        <TabsContent value="consultas" className="mt-4">
          <Section
            title="Consulta"
            icon={Stethoscope}
            items={byType("consultas")}
          />
        </TabsContent>
        <TabsContent value="exames" className="mt-4">
          <Section title="Exame" icon={FileText} items={byType("exames")} />
        </TabsContent>
        <TabsContent value="prescricoes" className="mt-4">
          <Section
            title="Prescrição"
            icon={Pill}
            items={byType("prescricoes")}
          />
        </TabsContent>
        <TabsContent value="atendimentos" className="mt-4">
          <Section
            title="Atendimento"
            icon={Stethoscope}
            items={byType("procedimentos")}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}
