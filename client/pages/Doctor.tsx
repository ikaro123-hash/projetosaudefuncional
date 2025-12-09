import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { addPep, useAppStore, PepEntryType } from "@/state/app-store";

export default function Doctor() {
  const { state, dispatch } = useAppStore();
  const [patientId, setPatientId] = useState<string>(
    Object.keys(state.patients)[0] || "",
  );
  const [type, setType] = useState<PepEntryType>("consultas");
  const [date, setDate] = useState<string>(new Date().toLocaleDateString());
  const [professional, setProfessional] = useState<string>("");
  const [details, setDetails] = useState<string>("");

  const patients = Object.values(state.patients);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientId || !professional || !details) return;
    addPep(dispatch, patientId, { type, date, professional, details });
    setDetails("");
  };

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-2xl md:text-3xl font-bold tracking-tight mb-4">
        Painel do Médico
      </h1>
      <Card>
        <CardContent className="p-6">
          <form className="grid gap-4" onSubmit={submit}>
            <div>
              <Label>Paciente</Label>
              <Select value={patientId} onValueChange={setPatientId}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecione" />
                </SelectTrigger>
                <SelectContent>
                  {patients.map((p) => (
                    <SelectItem key={p.id} value={p.id}>
                      {p.name} — {p.id}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid sm:grid-cols-3 gap-4">
              <div>
                <Label>Tipo</Label>
                <Select
                  value={type}
                  onValueChange={(v) => setType(v as PepEntryType)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="consultas">Consulta</SelectItem>
                    <SelectItem value="exames">Exame</SelectItem>
                    <SelectItem value="prescricoes">Prescrição</SelectItem>
                    <SelectItem value="procedimentos">Procedimento</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Data</Label>
                <Input value={date} onChange={(e) => setDate(e.target.value)} />
              </div>
              <div>
                <Label>Profissional</Label>
                <Input
                  value={professional}
                  onChange={(e) => setProfessional(e.target.value)}
                  placeholder="Dr(a). Nome"
                />
              </div>
            </div>
            <div>
              <Label>Detalhes</Label>
              <Input
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="Descrição do atendimento"
              />
            </div>
            <Button type="submit">Adicionar ao PEP</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
