import { useMemo, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  useAppStore,
  updateQueueStatus,
  removeFromQueue,
} from "@/state/app-store";

export default function Atendente() {
  const { state, dispatch } = useAppStore();
  const [unit, setUnit] = useState<string | "all">("all");
  const [spec, setSpec] = useState<string | "all">("all");
  const [status, setStatus] = useState<
    "all" | "waiting" | "in_service" | "done"
  >("all");

  const filtered = useMemo(() => {
    return state.queue
      .filter((q) => unit === "all" || q.unit === unit)
      .filter((q) => spec === "all" || q.spec === spec)
      .filter((q) => status === "all" || q.status === status)
      .sort((a, b) => a.createdAt - b.createdAt);
  }, [state.queue, unit, spec, status]);

  const uniqueUnits = Array.from(new Set(state.queue.map((q) => q.unit)));
  const uniqueSpecs = Array.from(new Set(state.queue.map((q) => q.spec)));

  return (
    <div className="max-w-5xl mx-auto space-y-4">
      <h1 className="text-2xl md:text-3xl font-bold tracking-tight">
        Painel do Atendente
      </h1>
      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <div className="text-sm font-medium">Unidade</div>
          <Select value={unit} onValueChange={(v) => setUnit(v as any)}>
            <SelectTrigger>
              <SelectValue placeholder="Todas" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todas</SelectItem>
              {uniqueUnits.map((u) => (
                <SelectItem key={u} value={u}>
                  {u}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div>
          <div className="text-sm font-medium">Especialidade</div>
          <Select value={spec} onValueChange={(v) => setSpec(v as any)}>
            <SelectTrigger>
              <SelectValue placeholder="Todas" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todas</SelectItem>
              {uniqueSpecs.map((s) => (
                <SelectItem key={s} value={s}>
                  {s}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div>
          <div className="text-sm font-medium">Status</div>
          <Select value={status} onValueChange={(v) => setStatus(v as any)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos</SelectItem>
              <SelectItem value="waiting">Aguardando</SelectItem>
              <SelectItem value="in_service">Em atendimento</SelectItem>
              <SelectItem value="done">Concluído</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <Card>
        <CardContent className="p-4 space-y-3">
          {filtered.map((q, idx) => (
            <div
              key={q.id}
              className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b last:border-0 pb-3"
            >
              <div>
                <div className="font-medium">
                  {idx + 1}. {q.name} — {q.spec} / {q.unit}
                </div>
                <div className="text-xs text-muted-foreground">
                  {new Date(q.createdAt).toLocaleTimeString()}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Badge
                  variant={
                    q.status === "waiting"
                      ? "secondary"
                      : q.status === "in_service"
                        ? "default"
                        : "outline"
                  }
                >
                  {q.status === "waiting"
                    ? "Aguardando"
                    : q.status === "in_service"
                      ? "Em atendimento"
                      : "Concluído"}
                </Badge>
                {q.status === "waiting" && (
                  <Button
                    onClick={() =>
                      updateQueueStatus(dispatch, q.id, "in_service")
                    }
                  >
                    Chamar
                  </Button>
                )}
                {q.status === "in_service" && (
                  <Button
                    variant="secondary"
                    onClick={() => updateQueueStatus(dispatch, q.id, "done")}
                  >
                    Concluir
                  </Button>
                )}
                {q.status === "done" && (
                  <Button
                    variant="outline"
                    onClick={() => removeFromQueue(dispatch, q.id)}
                  >
                    Remover
                  </Button>
                )}
              </div>
            </div>
          ))}
          {filtered.length === 0 && (
            <div className="text-sm text-muted-foreground">
              Nenhum paciente na fila com os filtros atuais.
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
