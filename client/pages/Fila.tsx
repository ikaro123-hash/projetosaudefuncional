import { useMemo } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { useAppStore } from "@/state/app-store";

function estimateMinutes(position: number) {
  const avgPerPerson = 4; // minutos médios por atendimento
  return Math.max(0, position * avgPerPerson);
}

export default function Fila() {
  const { state } = useAppStore();
  const meId = state.currentUserId;
  const waiting = state.queue.filter((q) => q.status !== "done");
  const myIndex = waiting.findIndex((q) => q.patientId === meId);
  const position = myIndex >= 0 ? myIndex + 1 : 0;
  const queueSize = waiting.length;

  const progress = useMemo(() => {
    const done = queueSize - position;
    const pct =
      queueSize === 0
        ? 100
        : Math.min(100, Math.max(0, (done / queueSize) * 100));
    return pct;
  }, [queueSize, position]);

  const eta = estimateMinutes(position);
  const statusLabel =
    position <= 3 && position > 0
      ? "Em breve"
      : position <= 8 && position > 0
        ? "Aproximando"
        : position > 0
          ? "Aguardando"
          : "Sem fila";

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <h1 className="text-2xl md:text-3xl font-bold tracking-tight">
        Minha Fila
      </h1>
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <div className="text-sm text-muted-foreground">Sua posição</div>
              <div className="text-4xl font-extrabold tracking-tight">
                {position}
              </div>
            </div>
            <div>
              <div className="text-sm text-muted-foreground">
                Tempo estimado
              </div>
              <div className="text-xl font-semibold">
                {position ? `${eta} min` : "—"}
              </div>
            </div>
            <div>
              <Badge
                className={
                  position <= 3 && position > 0
                    ? "bg-green-600"
                    : position <= 8 && position > 0
                      ? "bg-yellow-500"
                      : ""
                }
              >
                {statusLabel}
              </Badge>
            </div>
          </div>
          <div className="mt-6">
            <Progress value={100 - progress} />
            <div className="mt-2 text-xs text-muted-foreground">
              {Math.round(progress)}% da fila concluída
            </div>
          </div>
          <div className="mt-4 text-xs text-muted-foreground">
            A posição é atualizada pelo atendente quando seu atendimento é
            concluído.
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
