import { createContext, useContext, useMemo, useReducer } from "react";
import { toast } from "@/hooks/use-toast";

export type Role = "paciente" | "medico" | "atendente" | null;

export type PepEntryType =
  | "consultas"
  | "exames"
  | "prescricoes"
  | "procedimentos";
export interface PepEntry {
  id: string;
  type: PepEntryType;
  date: string; // dd/mm/yyyy
  professional: string;
  details: string;
}

export interface Patient {
  id: string; // use CPF for simplicity
  name: string;
  sus?: string;
  pep: PepEntry[];
  appointments: {
    id: string;
    unit: string;
    spec: string;
    date: string;
    time: string;
  }[];
}

export type QueueStatus = "waiting" | "in_service" | "done";
export interface QueueItem {
  id: string;
  patientId: string;
  name: string;
  unit: string;
  spec: string;
  status: QueueStatus;
  createdAt: number;
}

export interface AppState {
  role: Role;
  currentUserId: string | null; // cpf for paciente; crm/id for medico/atendente (mock)
  patients: Record<string, Patient>;
  queue: QueueItem[];
}

type Action =
  | { type: "LOGIN"; role: Role; userId: string; name?: string; sus?: string }
  | { type: "LOGOUT" }
  | { type: "ADD_PATIENT"; patient: Patient }
  | { type: "ADD_PEP"; patientId: string; entry: PepEntry }
  | {
      type: "ADD_APPOINTMENT";
      patientId: string;
      appt: {
        id: string;
        unit: string;
        spec: string;
        date: string;
        time: string;
      };
    }
  | { type: "CANCEL_APPOINTMENT"; patientId: string; apptId: string }
  | { type: "QUEUE_UPSERT"; item: QueueItem }
  | { type: "QUEUE_REMOVE"; id: string }
  | { type: "QUEUE_UPDATE_STATUS"; id: string; status: QueueStatus };

function genId(prefix = "id") {
  return `${prefix}_${Math.random().toString(36).slice(2, 9)}`;
}

const initialPatients: Record<string, Patient> = {
  "11144477735": {
    id: "11144477735",
    name: "João Silva",
    sus: "898001160978000",
    pep: [
      {
        id: genId("pep"),
        type: "consultas",
        date: "12/03/2025",
        professional: "Dra. Ana Souza (Clínica)",
        details:
          "Consulta por dor torácica leve. Eletro normal. Recomendado repouso.",
      },
      {
        id: genId("pep"),
        type: "exames",
        date: "05/02/2025",
        professional: "Lab Central",
        details: "Hemograma completo normal. Colesterol total 190 mg/dL.",
      },
      {
        id: genId("pep"),
        type: "prescricoes",
        date: "22/01/2025",
        professional: "Dr. Paulo Lima",
        details: "Losartana 50mg 1x/dia por 90 dias.",
      },
      {
        id: genId("pep"),
        type: "procedimentos",
        date: "18/07/2024",
        professional: "UPA Centro",
        details: "Curativo em ferimento superficial. Orientações de higiene.",
      },
    ],
    appointments: [],
  },
};

const initialState: AppState = {
  role: null,
  currentUserId: null,
  patients: initialPatients,
  queue: [
    {
      id: genId("q"),
      patientId: "11144477735",
      name: "João Silva",
      unit: "UBS Centro",
      spec: "Clínico Geral",
      status: "waiting",
      createdAt: Date.now() - 600000,
    },
    {
      id: genId("q"),
      patientId: "p2",
      name: "Maria Souza",
      unit: "UPA Zona Norte",
      spec: "Pediatria",
      status: "waiting",
      createdAt: Date.now() - 300000,
    },
  ],
};

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case "LOGIN": {
      const { role, userId, name, sus } = action;
      const next = { ...state, role, currentUserId: userId };
      if (role === "paciente") {
        if (!next.patients[userId]) {
          next.patients = {
            ...next.patients,
            [userId]: {
              id: userId,
              name: name || "Paciente",
              sus,
              pep: [],
              appointments: [],
            },
          };
        }
      }
      return next;
    }
    case "LOGOUT":
      return { ...state, role: null, currentUserId: null };

    case "ADD_PATIENT": {
      const p = action.patient;
      return { ...state, patients: { ...state.patients, [p.id]: p } };
    }

    case "ADD_PEP": {
      const p = state.patients[action.patientId];
      if (!p) return state;
      return {
        ...state,
        patients: {
          ...state.patients,
          [p.id]: { ...p, pep: [action.entry, ...p.pep] },
        },
      };
    }

    case "ADD_APPOINTMENT": {
      const p = state.patients[action.patientId];
      if (!p) return state;
      return {
        ...state,
        patients: {
          ...state.patients,
          [p.id]: { ...p, appointments: [action.appt, ...p.appointments] },
        },
      };
    }

    case "CANCEL_APPOINTMENT": {
      const p = state.patients[action.patientId];
      if (!p) return state;
      return {
        ...state,
        patients: {
          ...state.patients,
          [p.id]: {
            ...p,
            appointments: p.appointments.filter((a) => a.id !== action.apptId),
          },
        },
      };
    }

    case "QUEUE_UPSERT": {
      const exists = state.queue.find((q) => q.id === action.item.id);
      const queue = exists
        ? state.queue.map((q) => (q.id === action.item.id ? action.item : q))
        : [...state.queue, action.item];
      return { ...state, queue };
    }

    case "QUEUE_REMOVE": {
      return { ...state, queue: state.queue.filter((q) => q.id !== action.id) };
    }

    case "QUEUE_UPDATE_STATUS": {
      return {
        ...state,
        queue: state.queue.map((q) =>
          q.id === action.id ? { ...q, status: action.status } : q,
        ),
      };
    }

    default:
      return state;
  }
}

const AppStoreContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<Action>;
} | null>(null);

export function AppStoreProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const value = useMemo(() => ({ state, dispatch }), [state]);
  return (
    <AppStoreContext.Provider value={value}>
      {children}
    </AppStoreContext.Provider>
  );
}

export function useAppStore() {
  const ctx = useContext(AppStoreContext);
  if (!ctx) throw new Error("useAppStore must be used within AppStoreProvider");
  return ctx;
}

export function loginPatient(
  dispatch: React.Dispatch<Action>,
  { cpf, name, sus }: { cpf: string; name: string; sus: string },
) {
  dispatch({ type: "LOGIN", role: "paciente", userId: cpf, name, sus });
}
export function loginMedico(
  dispatch: React.Dispatch<Action>,
  { id, name }: { id: string; name: string },
) {
  dispatch({ type: "LOGIN", role: "medico", userId: id, name });
}
export function loginAtendente(
  dispatch: React.Dispatch<Action>,
  { id, name }: { id: string; name: string },
) {
  dispatch({ type: "LOGIN", role: "atendente", userId: id, name });
}

export function addPep(
  dispatch: React.Dispatch<Action>,
  patientId: string,
  entry: Omit<PepEntry, "id">,
) {
  const full: PepEntry = { id: genId("pep"), ...entry };
  dispatch({ type: "ADD_PEP", patientId, entry: full });
  toast({
    title: "Registro adicionado",
    description: `${entry.type} em ${entry.date}`,
  });
}

export function addAppointment(
  dispatch: React.Dispatch<Action>,
  patientId: string,
  appt: { unit: string; spec: string; date: string; time: string },
) {
  const full = { id: genId("apt"), ...appt };
  dispatch({ type: "ADD_APPOINTMENT", patientId, appt: full });
  toast({
    title: "Consulta agendada",
    description: `${appt.time} em ${appt.date} — ${appt.spec} / ${appt.unit}`,
  });
}

export function upsertQueue(
  dispatch: React.Dispatch<Action>,
  item: Omit<QueueItem, "id" | "createdAt"> & { id?: string },
) {
  const full: QueueItem = {
    id: item.id ?? genId("q"),
    createdAt: Date.now(),
    ...item,
  } as QueueItem;
  dispatch({ type: "QUEUE_UPSERT", item: full });
}

export function updateQueueStatus(
  dispatch: React.Dispatch<Action>,
  id: string,
  status: QueueStatus,
) {
  dispatch({ type: "QUEUE_UPDATE_STATUS", id, status });
}

export function removeFromQueue(dispatch: React.Dispatch<Action>, id: string) {
  dispatch({ type: "QUEUE_REMOVE", id });
}

export function registerPatient(
  dispatch: React.Dispatch<Action>,
  data: { id: string; name: string; sus?: string },
) {
  const patient: Patient = {
    id: data.id,
    name: data.name,
    sus: data.sus,
    pep: [],
    appointments: [],
  };
  dispatch({ type: "ADD_PATIENT", patient });
  toast({
    title: "Paciente cadastrado",
    description: `${data.name} (${data.id})`,
  });
}
