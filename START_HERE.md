# 🚀 COMECE AQUI - Saúde Digital 360

## O que foi implementado? ✅

Implementei um **sistema de saúde completo** com:

### Backend (Django + PostgreSQL)

- ✅ **Autenticação JWT** com diferentes roles (Paciente, Médico, Atendente)
- ✅ **Modelos Django**: User, Patient, PepEntry (Prontuário), Appointment, QueueItem
- ✅ **APIs REST** com Django REST Framework
- ✅ **SQLite** como banco de dados
- ✅ **CORS** configurado para comunicação com frontend

### Frontend (React + TypeScript)

- ✅ **Login funcional** com JWT
- ✅ **Auth Context** para gerenciar autenticação
- ✅ **Protected Routes** - páginas que requerem login
- ✅ **Axios Client** para comunicação com Django
- ✅ **Role-based Navigation** - menus diferentes por tipo de usuário
- ✅ **Componentes de UI** usando Radix + Tailwind

## 📋 Instruções de Setup

### 1️⃣ Instalar dependências Node.js

```bash
pnpm install
```

### 2️⃣ Instalar dependências Python

```bash
pip install -r requirements.txt
```

### 3️⃣ Setup do Django (criar banco, usuários de teste, dados)

```bash
python setup_dev.py
```

Este comando vai:

- Criar o banco SQLite
- Executar todas as migrações
- Criar 3 usuários de teste:
  - **paciente** / 12345678
  - **medico** / 12345678
  - **atendente** / 12345678
- Popular o banco com dados de exemplo

## 🎮 Rodando a Aplicação

### Opção A: Dois terminais (Recomendado)

**Terminal 1 - Django (Backend):**

```bash
python manage.py runserver 0.0.0.0:8000
```

Você verá:

```
Starting development server at http://127.0.0.1:8000/
```

**Terminal 2 - React/Vite (Frontend):**

```bash
pnpm dev
```

Você verá:

```
VITE v7.1.2 ready in XXX ms
➜ Local:   http://localhost:8080/
```

### Opção B: Um terminal

Execute este script (Linux/macOS):

```bash
bash dev-server-startup.sh
```

Depois acesse: **http://localhost:8080**

## 🔐 Login para Testar

A página de login aparece automaticamente quando você acessa a aplicação.

Escolha uma das contas de teste:

| Usuário       | Senha    | O que pode fazer                    |
| ------------- | -------- | ----------------------------------- |
| **paciente**  | 12345678 | Ver prontuário, agendar, fila       |
| **medico**    | 12345678 | Registrar consultas, prescrições    |
| **atendente** | 12345678 | Gerenciar fila, registrar pacientes |

## 🌐 Endereços Importantes

- **Frontend**: http://localhost:8080
- **Backend API**: http://localhost:8000/api/
- **Admin Django**: http://localhost:8000/admin/
  - User: `admin`
  - Senha: (você define ao fazer setup)

## 📁 Arquivos Principais

### Backend (Django)

```
accounts/              → Autenticação, User model
├── models.py         → User com roles (paciente, medico, atendente)
├── serializers.py    → Validação/serialização
└── api_views.py      → REST endpoints

records/              → Prontuário eletrônico
├── models.py         → Patient, PepEntry, Appointment
└── api_views.py      → APIs de consultas, exames, receitas

queues/               → Fila de espera
├── models.py         → QueueItem
└── api_views.py      → APIs de fila

sd360/                → Configuração Django
├── settings.py       → DRF, JWT, CORS
└── api_urls.py       → Rotas da API
```

### Frontend (React)

```
client/
├── pages/
│   ├── Index.tsx              → Login
│   ├── AppHome.tsx            → Redireciona por role
│   ├── PatientDashboard.tsx   → Dashboard paciente
│   ├── Doctor.tsx             → Dashboard médico
│   └── Atendente.tsx          → Dashboard atendente
├── components/
│   ├── ProtectedRoute.tsx     → Proteção de rotas
│   └── layout/
│       └── Header.tsx         → Menu com logout
├── lib/
│   └── api.ts                 → Cliente Axios com JWT
└── state/
    └── auth-context.tsx       → Context de autenticação
```

## 🔧 Troubleshooting

### Django: "ModuleNotFoundError: No module named 'django'"

Execute:

```bash
pip install -r requirements.txt
```

### Django: "db.sqlite3 not found"

Execute:

```bash
python setup_dev.py
```

### Frontend: Login não funciona

1. Verifique se Django está rodando em http://localhost:8000
2. Abra DevTools (F12) e veja a aba Network
3. Procure por requisição `auth/login/` e veja a resposta

### CORS error

O CORS já está configurado. Se ainda tiver erro:

- Verifique se o frontend está em http://localhost:8080
- Verifique se o backend está em http://localhost:8000

## 📚 Documentação Completa

Para detalhes adicionais, veja:

- [`SETUP.md`](./SETUP.md) - Guia técnico completo
- [`AGENTS.md`](./AGENTS.md) - Estrutura do projeto

## ✨ Funcionalidades Implementadas

### Paciente (Role: paciente)

- ✅ Login e logout
- ✅ Dashboard com resumo
- ✅ Prontuário eletrônico (Consultas, Exames, Prescrições)
- ✅ Agendamento de consultas
- ✅ Fila de espera
- ✅ Visualizar exames

### Médico (Role: medico)

- ✅ Login e logout
- ✅ Dashboard
- ✅ Registrar consultas no prontuário
- ✅ Atualizar informações do paciente

### Atendente (Role: atendente)

- ✅ Login e logout
- ✅ Dashboard com fila
- ✅ Gerenciar pacientes na fila
- ✅ Registrar novos pacientes

## 🎯 Próximos Passos (Opcional)

1. **Personalizar cores**: Edite `client/global.css`
2. **Adicionar mais campos**: Modifique os models em `accounts/models.py`, `records/models.py`
3. **Deploy**: Use [Netlify](#) ou [Vercel](#) para deploy
4. **Real-time**: Use Django Channels para atualizações em tempo real da fila

## 🆘 Precisa de Ajuda?

- Consulte [SETUP.md](./SETUP.md) para detalhes técnicos
- Consulte [AGENTS.md](./AGENTS.md) para arquitetura do projeto
- Abra uma issue no repositório

---

**Pronto para começar?**

1. Execute: `pip install -r requirements.txt`
2. Execute: `python setup_dev.py`
3. Em dois terminais:
   - Terminal 1: `python manage.py runserver 0.0.0.0:8000`
   - Terminal 2: `pnpm dev`
4. Acesse: http://localhost:8080
5. Faça login com: `paciente` / `12345678`

Boa sorte! 🚀
