# Como Executar o Projeto Saúde Digital 360

## Resumo

Este documento apresenta as instruções necessárias para executar o projeto **Saúde Digital 360**, um sistema completo de gestão de saúde desenvolvido com **Django** (backend) e **React + Vite** (frontend). O projeto foi configurado e testado com sucesso, estando totalmente funcional.

## Pré-requisitos

O ambiente de desenvolvimento requer as seguintes ferramentas instaladas no sistema:

- **Python 3.11** ou superior
- **Node.js 22.x** ou superior
- **pnpm** (gerenciador de pacotes Node.js)
- **pip3** (gerenciador de pacotes Python)

## Estrutura do Projeto

O projeto está organizado da seguinte forma:

- **Backend Django**: Localizado na raiz do projeto, gerencia autenticação JWT, banco de dados SQLite e APIs REST
- **Frontend React**: Localizado no diretório `client/`, implementa a interface do usuário com componentes Radix UI e Tailwind CSS
- **Servidor Express**: Localizado em `server/`, atua como proxy entre frontend e backend Django

## Instalação das Dependências

### Dependências Python (Backend)

Para instalar as dependências do backend Django, é necessário ativar o ambiente virtual Python e executar o pip install. Execute os seguintes comandos no terminal:

```bash
cd "/caminho/para/projeetosaude-main"
source venv/bin/activate
pip install -r requirements.txt
pip install django-widget-tweaks
```

As principais dependências instaladas incluem Django 5.1, Django REST Framework, djangorestframework-simplejwt para autenticação JWT, django-cors-headers para configuração CORS e django-environ para gerenciamento de variáveis de ambiente.

### Dependências Node.js (Frontend)

Para instalar as dependências do frontend React/Vite, execute o comando pnpm install no diretório do projeto:

```bash
pnpm install
```

Este comando instalará todas as dependências especificadas no arquivo `package.json`, incluindo React, Vite, Radix UI, Tailwind CSS e outras bibliotecas necessárias.

## Configuração do Banco de Dados

O projeto utiliza SQLite como banco de dados padrão. Para criar o banco de dados, executar as migrações e popular com dados de teste, execute o script de setup:

```bash
source venv/bin/activate
python setup_dev.py
```

Este script realiza as seguintes operações:

1. Cria o arquivo `db.sqlite3` na raiz do projeto
2. Executa todas as migrações do Django
3. Cria três usuários de teste com diferentes perfis (paciente, médico e atendente)
4. Popula o banco com dados de demonstração (consultas, exames, prescrições)

### Credenciais de Teste

Após a execução do script de setup, os seguintes usuários estarão disponíveis para teste:

| Perfil | Usuário | Senha | Funcionalidades |
|--------|---------|-------|-----------------|
| Paciente | paciente | 12345678 | Visualizar prontuário, agendar consultas, verificar fila de espera |
| Médico | medico | 12345678 | Registrar consultas, atualizar prontuários, prescrever medicamentos |
| Atendente | atendente | 12345678 | Gerenciar fila de espera, registrar novos pacientes |

## Execução do Projeto

O projeto requer a execução simultânea de dois servidores: o backend Django e o frontend Vite. Recomenda-se utilizar dois terminais separados para facilitar o monitoramento dos logs.

### Terminal 1: Backend Django

No primeiro terminal, ative o ambiente virtual e inicie o servidor Django:

```bash
cd "/caminho/para/projeetosaude-main"
source venv/bin/activate
python manage.py runserver 0.0.0.0:8000
```

O servidor Django estará disponível em **http://localhost:8000**. A API REST estará acessível em **http://localhost:8000/api/**.

### Terminal 2: Frontend Vite

No segundo terminal, inicie o servidor de desenvolvimento Vite:

```bash
cd "/caminho/para/projeetosaude-main"
pnpm dev
```

O servidor Vite estará disponível em **http://localhost:8080**. Esta é a URL que deve ser acessada no navegador para utilizar a aplicação.

## Acesso à Aplicação

Após iniciar ambos os servidores, abra o navegador e acesse **http://localhost:8080**. A tela de login será exibida automaticamente. Utilize uma das credenciais de teste listadas acima para fazer login no sistema.

## Correções Aplicadas

Durante o processo de configuração, as seguintes correções foram aplicadas para garantir o funcionamento adequado do projeto:

### Instalação de Dependências Faltantes

A biblioteca `django-widget-tweaks` foi adicionada manualmente, pois não estava listada no arquivo `requirements.txt` mas era referenciada no arquivo `settings.py`.

### Configuração do Vite para Hosts Externos

O arquivo `vite.config.ts` foi modificado para permitir acesso através de domínios proxy externos, adicionando a configuração `allowedHosts: ['.manusvm.computer']`. Esta mudança foi necessária para permitir acesso ao servidor de desenvolvimento através de URLs de proxy.

### Proxy de API no Servidor Express

O arquivo `server/index.ts` foi modificado para incluir um proxy genérico que encaminha todas as requisições `/api/*` para o backend Django. Esta configuração permite que o frontend se comunique com o backend através do servidor Express, evitando problemas de CORS.

## Estrutura de APIs

O backend Django expõe as seguintes APIs REST:

- **Autenticação**: `/api/auth/login/`, `/api/auth/refresh/`
- **Usuários**: `/api/users/`, `/api/users/me/`
- **Pacientes**: `/api/patients/`, `/api/patients/me/`
- **Prontuário**: `/api/pep-entries/`
- **Agendamentos**: `/api/appointments/`
- **Fila de Espera**: `/api/queue/`

Todas as APIs (exceto login e registro) requerem autenticação JWT através do header `Authorization: Bearer <token>`.

## Funcionalidades Implementadas

O sistema Saúde Digital 360 implementa as seguintes funcionalidades principais:

### Para Pacientes

- Autenticação segura com JWT
- Visualização do prontuário eletrônico (consultas, exames, prescrições)
- Agendamento de consultas médicas
- Acompanhamento da posição na fila de espera
- Acesso a resultados de exames

### Para Médicos

- Registro de consultas no prontuário do paciente
- Prescrição de medicamentos
- Atualização de informações clínicas
- Visualização do histórico completo do paciente

### Para Atendentes

- Gerenciamento da fila de espera
- Registro de novos pacientes no sistema
- Atualização de status de atendimento
- Organização do fluxo de pacientes

## Tecnologias Utilizadas

O projeto foi desenvolvido utilizando as seguintes tecnologias modernas:

**Backend:**
- Django 5.1 (framework web Python)
- Django REST Framework (APIs REST)
- djangorestframework-simplejwt (autenticação JWT)
- SQLite (banco de dados)
- django-cors-headers (configuração CORS)

**Frontend:**
- React 18 (biblioteca de interface)
- TypeScript (tipagem estática)
- Vite 7 (bundler e servidor de desenvolvimento)
- Radix UI (componentes acessíveis)
- Tailwind CSS (estilização)
- React Router (roteamento)
- Axios (cliente HTTP)

## Observações Importantes

- O projeto utiliza SQLite como banco de dados, adequado para desenvolvimento e testes. Para produção, recomenda-se migrar para PostgreSQL ou MySQL.
- As configurações de CORS estão liberadas para `localhost:8080`. Para deploy em produção, ajuste as configurações em `sd360/settings.py`.
- O arquivo `.env` contém configurações sensíveis. Em produção, utilize variáveis de ambiente seguras e não versione este arquivo.
- O Hot Module Replacement (HMR) do Vite pode apresentar avisos sobre WebSocket em ambientes com proxy. Estes avisos não afetam a funcionalidade da aplicação.

## Troubleshooting

### Erro: "ModuleNotFoundError: No module named 'django'"

**Solução**: Certifique-se de que o ambiente virtual está ativado e execute `pip install -r requirements.txt`.

### Erro: "Port 8000 already in use"

**Solução**: Verifique se há outro processo utilizando a porta 8000 com `lsof -ti:8000` e finalize-o com `kill -9 <PID>`.

### Erro: "Port 8080 already in use"

**Solução**: Verifique se há outro processo utilizando a porta 8080 com `lsof -ti:8080` e finalize-o com `kill -9 <PID>`.

### Login não funciona

**Solução**: Verifique se o backend Django está rodando em http://localhost:8000. Abra o console do navegador (F12) e verifique se há erros de rede na aba Network.

### Página fica em "Carregando..."

**Solução**: Verifique se ambos os servidores (Django e Vite) estão rodando. Verifique o console do navegador para identificar erros de requisição à API.

## Conclusão

O projeto Saúde Digital 360 está totalmente funcional e pronto para uso em ambiente de desenvolvimento. Todas as dependências foram instaladas, o banco de dados foi configurado com dados de teste, e os servidores backend e frontend estão operacionais. O sistema de autenticação JWT está funcionando corretamente, permitindo login e acesso às funcionalidades específicas de cada perfil de usuário.
