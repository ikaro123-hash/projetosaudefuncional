# 🏥 Saúde Digital 360 - Setup Completo

Este documento contém as instruções para configurar e rodar a aplicação completa com Django (backend) + React/TypeScript (frontend).

## 📋 Requisitos

- Python 3.9+
- Node.js 18+
- pnpm (ou npm/yarn)

## 🚀 Instalação Rápida

### Passo 1: Instalar dependências Node.js

```bash
pnpm install
```

### Passo 2: Instalar dependências Python

```bash
pip install -r requirements.txt
```

### Passo 3: Executar setup Django

O setup vai fazer:

- ✅ Criar/atualizar banco de dados SQLite
- ✅ Criar usuários de teste
- ✅ Popular banco com dados de exemplo

```bash
python setup_dev.py
```

## 🎮 Rodando a Aplicação

### Opção 1: Dois Terminais (Recomendado para desenvolvimento)

**Terminal 1 - Django Backend (porta 8000):**

```bash
python manage.py runserver 0.0.0.0:8000
```

**Terminal 2 - React Frontend (porta 8080):**

```bash
pnpm dev -- --host 0.0.0.0 --port 8080
```

Depois acesse: **http://localhost:8080**

### Opção 2: Comando único (requer concurrently)

```bash
npm install -D concurrently
npm run dev
```

(Você precisa adicionar um script `dev` no package.json que rode ambos)

## 👤 Credenciais de Teste

Após rodar `python setup_dev.py`, use uma das contas de teste:

| Usuário     | Senha      | Role      |
| ----------- | ---------- | --------- |
| `paciente`  | `12345678` | Paciente  |
| `medico`    | `12345678` | Médico    |
| `atendente` | `12345678` | Atendente |

## 📱 Fluxo da Aplicação

### Para Pacientes

- Login com credencial `paciente / 12345678`
- Dashboard com resumo de consultas e exames
- Prontuário eletrônico com histórico médico
- Agendamento de consultas
- Fila de espera em tempo real

### Para Médicos

- Login com credencial `medico / 12345678`
- Dashboard para visualizar pacientes
- Registrar consultas e prescrições
- Atualizar prontuário eletrônico

### Para Atendentes

- Login com credencial `atendente / 12345678`
- Gerenciar fila de espera
- Registrar novos pacientes
- Chamar próximos pacientes

## 🏗️ Arquitetura

```
┌─────────────────────────────────────────┐
│     React + TypeScript Frontend         │
│     (Vite + React Router)               │
│     Porta: 8080                         │
└────────────────┬────────────────────────┘
                 │
                 │ REST API + JWT
                 │
┌────────────────▼────────────────────────┐
│    Express Proxy Server (Node.js)       │
│    Porta: 8080 (proxy to Django)        │
└────────────────┬────────────────────────┘
                 │
                 │ HTTP
                 │
┌────────────────▼────────────────────────┐
│    Django REST API Backend              │
│    (DRF + SimpleJWT + SQLite)           │
│    Porta: 8000                          │
└─────────────────────────────────────────┘
```

## 📝 Endpoints Principais

### Autenticação

- `POST /api/auth/login/` - Login
- `POST /api/auth/refresh/` - Refresh token
- `POST /api/auth/register/register/` - Registrar novo usuário
- `GET /api/users/me/` - Dados do usuário logado

### Pacientes

- `GET /api/patients/` - Listar pacientes
- `GET /api/patients/me/` - Dados do paciente logado
- `POST /api/patients/` - Criar paciente

### Prontuário (PEP)

- `GET /api/pep-entries/` - Listar registros
- `GET /api/pep-entries/by_patient/?patient_id=X` - Registros de um paciente
- `POST /api/pep-entries/` - Criar registro

### Agendamentos

- `GET /api/appointments/` - Listar agendamentos
- `POST /api/appointments/` - Criar agendamento
- `DELETE /api/appointments/{id}/` - Cancelar agendamento

### Fila

- `GET /api/queue/` - Listar fila
- `GET /api/queue/current/` - Fila atual
- `PATCH /api/queue/{id}/update_status/` - Atualizar status

## 🧪 Testando Endpoints

### Com curl:

```bash
# Login
curl -X POST http://localhost:8000/api/auth/login/ \
  -H "Content-Type: application/json" \
  -d '{"username":"paciente","password":"12345678"}'

# Obter dados do paciente
curl -X GET http://localhost:8000/api/patients/me/ \
  -H "Authorization: Bearer <seu_token_aqui>"
```

### Com insomnia/postman:

1. Importe a coleção em `/docs/api-collection.json` (será criada)
2. Configure a variável `{{BASE_URL}}` para `http://localhost:8000`
3. Execute os requests

## 🐛 Troubleshooting

### Erro: "ModuleNotFoundError: No module named 'django'"

```bash
pip install -r requirements.txt
```

### Erro: "Migration 0001 is applied before its dependency"

Resete o banco e reaplique as migrações:

```bash
rm db.sqlite3
python manage.py migrate
python setup_dev.py
```

### Erro: CORS ao fazer requisições do frontend

O CORS já está configurado em `sd360/settings.py`. Se ainda tiver problemas:

```python
# Adicione a origem do frontend em settings.py:
CORS_ALLOWED_ORIGINS = [
    "http://localhost:8080",
    "http://127.0.0.1:8080",
]
```

### Frontend não consegue fazer login

1. Verifique se Django está rodando em `http://localhost:8000`
2. Verifique se o token está sendo salvo em `localStorage`
3. Abra DevTools do navegador e veja os logs de erro

## 📚 Estrutura de Pastas

```
.
├── client/                  # Frontend React/TypeScript
│   ├── pages/              # Páginas/rotas
│   │   ├── Index.tsx       # Login
│   │   ├── AppHome.tsx     # Home (redireciona por role)
│   │   ├── PatientDashboard.tsx  # Dashboard paciente
│   │   ├── Doctor.tsx      # Dashboard médico
│   │   └── Atendente.tsx   # Dashboard atendente
│   ├── components/         # Componentes reutilizáveis
│   │   ├── ProtectedRoute.tsx
│   │   └── layout/
│   ├── lib/                # Utilitários
│   │   └── api.ts          # Cliente Axios
│   └── state/              # State management
│       ├── auth-context.tsx # Autenticação
│       └── app-store.tsx    # AppStore Redux
│
├── server/                 # Backend Express (proxy)
│   ├── index.ts
│   └── routes/
│       └── auth.ts         # Proxy para Django
│
├── accounts/               # Django app - Autenticação
│   ├── models.py          # User model com roles
│   ├��─ serializers.py     # DRF serializers
│   └── api_views.py       # REST views
│
├── records/                # Django app - Prontuário
│   ├── models.py          # Patient, PepEntry, Appointment
│   ├── serializers.py
│   └── api_views.py
│
├── queues/                 # Django app - Fila
│   ├── models.py          # QueueItem
│   ├── serializers.py
│   └── api_views.py
│
├── sd360/                  # Django config
│   ├── settings.py        # Configurações (DRF, JWT, CORS)
│   ├── urls.py
│   └── api_urls.py        # Rotas da API REST
│
├── manage.py              # Django CLI
├── setup_dev.py          # Script de setup
└── requirements.txt      # Dependências Python
```

## 🔐 Autenticação JWT

A aplicação usa **JSON Web Tokens (JWT)** para autenticação:

1. **Login**: POST `/api/auth/login/` com `username` e `password`
2. **Resposta**: Recebe `access` e `refresh` tokens
3. **Requisições**: Inclua `Authorization: Bearer <access_token>` no header
4. **Refresh**: POST `/api/auth/refresh/` com `refresh_token` quando `access` expirar

O cliente Axios (`client/lib/api.ts`) faz isso automaticamente!

## 🚀 Deploy em Produção

### Usando Netlify

1. Conecte seu repositório GitHub
2. Configure build:
   ```
   Build command: pnpm build
   Publish directory: dist/spa
   ```
3. Configure variáveis:
   ```
   VITE_API_URL=https://seu-django-backend.com/api
   ```

### Usando Vercel

Mesmo processo que Netlify.

### Django em produção

Use um servidor WSGI como Gunicorn:

```bash
gunicorn sd360.wsgi --bind 0.0.0.0:8000
```

## 📞 Suporte

Para dúvidas:

- Consulte a documentação do Django: https://docs.djangoproject.com/
- Consulte a documentação do React: https://react.dev/
- Consulte a documentação do DRF: https://www.django-rest-framework.org/

---

**Saúde Digital 360** © 2025 - Plataforma integrada de saúde
