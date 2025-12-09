import { useMemo, useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "@/hooks/use-toast";
import { ptBR } from "date-fns/locale";
import { addAppointment, upsertQueue, useAppStore } from "@/state/app-store";

const unidades = [
  { id: "u1", nome: "UBS Centro" },
  { id: "u2", nome: "UPA Zona Norte" },
  { id: "u3", nome: "Policlínica Sul" },
];

const especialidades = [
  { id: "e1", nome: "Clínico Geral" },
  { id: "e2", nome: "Cardiologia" },
  { id: "e3", nome: "Pediatria" },
  { id: "e4", nome: "Dermatologia" },
];

function generateSlots(date: Date) {
  const base = new Date(date);
  base.setHours(8, 0, 0, 0);
  const slots: string[] = [];
  for (let i = 0; i < 18; i++) {
    const h = 8 + Math.floor(i / 2);
    const m = i % 2 === 0 ? 0 : 30;
    const label = `${String(h).padStart(2, "0")}:${m === 0 ? "00" : "30"}`;
    slots.push(label);
  }
  return slots;
}

function isAvailable(
  unitId: string | null,
  specId: string | null,
  date: Date | undefined,
  time: string | null,
) {
  if (!unitId || !specId || !date || !time) return false;
  // pseudo-random availability by hashing values
  const seed =
    unitId.length +
    specId.length +
    date.getDate() +
    parseInt(time.replace(":", ""));
  return seed % 5 !== 0; // ~80% available
}

export default function Agendar() {
  const [unit, setUnit] = useState<string | null>(null);
  const [spec, setSpec] = useState<string | null>(null);
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [time, setTime] = useState<string | null>(null);
  const [booking, setBooking] = useState<{
    unit: string;
    spec: string;
    date: Date;
    time: string;
  } | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const { state, dispatch } = useAppStore();
  const me = state.currentUserId
    ? state.patients[state.currentUserId]
    : undefined;

  const units = unidades;
  const specs = especialidades;

  const slots = useMemo(() => (date ? generateSlots(date) : []), [date]);

  const onSubmit = async () => {
    if (!unit || !spec || !date || !time) {
      toast({
        title: "Preencha todos os campos",
        description: "Selecione unidade, especialidade, data e horário.",
      });
      return;
    }
    if (!isAvailable(unit, spec, date, time)) {
      toast({
        title: "Horário indisponível",
        description: "Escolha outro horário.",
        variant: "destructive" as any,
      });
      return;
    }
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setBooking({ unit, spec, date, time });
      if (me) {
        addAppointment(dispatch, me.id, {
          unit: units.find((u) => u.id === unit)!.nome,
          spec: specs.find((s) => s.id === spec)!.nome,
          date: date.toLocaleDateString(),
          time,
        });
        upsertQueue(dispatch, {
          patientId: me.id,
          name: me.name,
          unit: units.find((u) => u.id === unit)!.nome,
          spec: specs.find((s) => s.id === spec)!.nome,
          status: "waiting",
        });
      }
    }, 400);
  };

  const cancel = () => {
    setBooking(null);
    toast({
      title: "Agendamento cancelado",
      description: "Você pode escolher um novo horário.",
    });
  };

  return (
    <div className="max-w-5xl mx-auto grid gap-8 lg:grid-cols-[1.2fr_.8fr]">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight">
          Agendar Consulta
        </h1>
        <p className="text-muted-foreground mb-4">
          Selecione unidade, especialidade, data e horário.
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          <Card>
            <CardContent className="p-4 space-y-2">
              <div className="text-sm font-medium">Unidade</div>
              <Select value={unit ?? undefined} onValueChange={setUnit}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecione" />
                </SelectTrigger>
                <SelectContent>
                  {units.map((u) => (
                    <SelectItem key={u.id} value={u.id}>
                      {u.nome}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 space-y-2">
              <div className="text-sm font-medium">Especialidade</div>
              <Select value={spec ?? undefined} onValueChange={setSpec}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecione" />
                </SelectTrigger>
                <SelectContent>
                  {specs.map((s) => (
                    <SelectItem key={s.id} value={s.id}>
                      {s.nome}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </CardContent>
          </Card>
          <Card className="sm:col-span-2">
            <CardContent className="p-4">
              <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                locale={ptBR}
              />
            </CardContent>
          </Card>
        </div>
        <div className="mt-4">
          <div className="text-sm font-medium mb-2">Horários disponíveis</div>
          <div className="flex flex-wrap gap-2">
            {slots.map((s) => {
              const available = isAvailable(unit, spec, date, s);
              return (
                <Button
                  key={s}
                  variant={time === s ? "default" : "outline"}
                  onClick={() => setTime(s)}
                  disabled={!available}
                >
                  {s}
                </Button>
              );
            })}
          </div>
          <div className="mt-4 flex gap-2">
            <Button onClick={onSubmit} disabled={submitting}>
              {submitting ? "Agendando..." : "Confirmar"}
            </Button>
            <Button
              variant="secondary"
              onClick={() => {
                setTime(null);
              }}
              disabled={submitting}
            >
              Limpar horário
            </Button>
          </div>
        </div>
      </div>

      <aside>
        <Card className="sticky top-4">
          <CardContent className="p-4 space-y-2">
            <div className="text-sm font-medium">Resumo</div>
            <div className="text-sm text-muted-foreground">Unidade</div>
            <div className="font-medium">
              {units.find((u) => u.id === unit)?.nome || "—"}
            </div>
            <div className="text-sm text-muted-foreground">Especialidade</div>
            <div className="font-medium">
              {specs.find((s) => s.id === spec)?.nome || "—"}
            </div>
            <div className="text-sm text-muted-foreground">Data</div>
            <div className="font-medium">
              {date ? date.toLocaleDateString() : "—"}
            </div>
            <div className="text-sm text-muted-foreground">Horário</div>
            <div className="font-medium">{time || "—"}</div>
            {booking ? (
              <div className="mt-3 space-x-2">
                <Badge>Agendado</Badge>
                <Button variant="outline" onClick={() => setBooking(null)}>
                  Editar
                </Button>
                <Button
                  variant="destructive"
                  onClick={() => {
                    cancel();
                    if (me) {
                      const ap = me.appointments[0];
                      if (ap) {
                        /* noop remove appt in real app */
                      }
                    }
                  }}
                >
                  Cancelar
                </Button>
              </div>
            ) : (
              <p className="text-xs text-muted-foreground">
                Confirme para finalizar o agendamento.
              </p>
            )}
          </CardContent>
        </Card>
      </aside>
    </div>
  );
}
