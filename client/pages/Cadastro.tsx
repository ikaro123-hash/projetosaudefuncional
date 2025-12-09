import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";
import { useAppStore, registerPatient } from "@/state/app-store";

function onlyDigits(v: string) {
  return v.replace(/\D/g, "");
}
function formatCPF(v: string) {
  const d = onlyDigits(v).slice(0, 11);
  const p = [] as string[];
  if (d.length > 0) p.push(d.slice(0, 3));
  if (d.length > 3) p.push(d.slice(3, 6));
  if (d.length > 6) p.push(d.slice(6, 9));
  const rest = d.slice(9, 11);
  return p.join(".") + (rest ? "-" + rest : "");
}
function isValidCPF(raw: string) {
  const s = onlyDigits(raw);
  if (s.length !== 11 || /(\d)\1{10}/.test(s)) return false;
  const calc = (b: string, f: number) => {
    let t = 0;
    for (let i = 0; i < b.length; i++) t += parseInt(b[i]) * f--;
    const m = t % 11;
    return m < 2 ? 0 : 11 - m;
  };
  const d1 = calc(s.slice(0, 9), 10);
  const d2 = calc(s.slice(0, 9) + d1, 11);
  return s.endsWith(`${d1}${d2}`);
}
function isValidSUS(raw: string) {
  return onlyDigits(raw).length === 15;
}

export default function Cadastro() {
  const [nome, setNome] = useState("");
  const [cpf, setCpf] = useState("");
  const [sus, setSus] = useState("");
  const [nasc, setNasc] = useState("");
  const [role, setRole] = useState<"paciente" | "medico" | "atendente">(
    "paciente",
  );
  const [submitted, setSubmitted] = useState(false);
  const { dispatch } = useAppStore();

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: string[] = [];
    if (!nome.trim()) errs.push("Nome é obrigatório");
    if (!isValidCPF(cpf)) errs.push("CPF inválido");
    if (role === "paciente" && !isValidSUS(sus))
      errs.push("Cartão SUS inválido (15 dígitos)");
    if (!nasc) errs.push("Data de nascimento é obrigatória");

    if (errs.length) {
      toast({
        title: "Corrija os campos",
        description: errs.join(" • "),
        variant: "destructive" as any,
      });
      setSubmitted(false);
      return;
    }
    setSubmitted(true);
    if (role === "paciente") {
      registerPatient(dispatch, {
        id: cpf.replace(/\D/g, ""),
        name: nome.trim(),
        sus,
      });
    }
    toast({
      title: "Cadastro realizado",
      description: `Bem-vindo(a), ${nome}!`,
    });
  };

  return (
    <div className="max-w-xl mx-auto">
      <h1 className="text-2xl md:text-3xl font-bold tracking-tight mb-4">
        Cadastro de Usuário
      </h1>
      <Card>
        <CardContent className="p-6">
          <form className="space-y-4" onSubmit={submit}>
            <div>
              <Label>Tipo de usuário</Label>
              <div className="mt-2 grid grid-cols-3 gap-2">
                <label
                  className={`flex items-center gap-2 rounded-md border p-2 cursor-pointer ${role === "paciente" ? "border-primary bg-primary/5" : ""}`}
                >
                  <input
                    type="radio"
                    className="hidden"
                    checked={role === "paciente"}
                    onChange={() => setRole("paciente")}
                  />{" "}
                  Paciente
                </label>
                <label
                  className={`flex items-center gap-2 rounded-md border p-2 cursor-pointer ${role === "medico" ? "border-primary bg-primary/5" : ""}`}
                >
                  <input
                    type="radio"
                    className="hidden"
                    checked={role === "medico"}
                    onChange={() => setRole("medico")}
                  />{" "}
                  Médico
                </label>
                <label
                  className={`flex items-center gap-2 rounded-md border p-2 cursor-pointer ${role === "atendente" ? "border-primary bg-primary/5" : ""}`}
                >
                  <input
                    type="radio"
                    className="hidden"
                    checked={role === "atendente"}
                    onChange={() => setRole("atendente")}
                  />{" "}
                  Atendente
                </label>
              </div>
            </div>
            <div>
              <Label htmlFor="nome">Nome completo</Label>
              <Input
                id="nome"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                placeholder="Seu nome"
              />
            </div>
            <div>
              <Label htmlFor="cpf">CPF</Label>
              <Input
                id="cpf"
                value={cpf}
                onChange={(e) => setCpf(formatCPF(e.target.value))}
                placeholder="000.000.000-00"
                inputMode="numeric"
              />
            </div>
            <div>
              <Label htmlFor="sus">
                Cartão SUS{" "}
                {role !== "paciente" && (
                  <span className="text-xs text-muted-foreground">
                    (opcional para Médico/Atendente)
                  </span>
                )}
              </Label>
              <Input
                id="sus"
                value={sus}
                onChange={(e) =>
                  setSus(onlyDigits(e.target.value).slice(0, 15))
                }
                placeholder="Somente números (15 dígitos)"
                inputMode="numeric"
              />
            </div>
            <div>
              <Label htmlFor="nasc">Data de nascimento</Label>
              <Input
                id="nasc"
                type="date"
                value={nasc}
                onChange={(e) => setNasc(e.target.value)}
              />
            </div>
            <Button type="submit" className="w-full">
              Concluir cadastro
            </Button>
          </form>

          {submitted && (
            <div className="mt-6 rounded-lg border p-4 bg-muted/30 text-sm">
              <div className="font-medium">Cadastro concluído</div>
              <p className="text-muted-foreground">
                Guarde seus dados com segurança. Você já pode agendar consultas
                e acompanhar seu prontuário e fila.
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
