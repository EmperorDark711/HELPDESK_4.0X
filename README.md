# 🛠️ API HelpDesk — Sistema de Gestão de Chamados

API HelpDesk desenvolvida como Projeto Integrador do curso de **Desenvolvedor Back-End** (Programa de Residência Tecnológica em Desenvolvimento de Software — Bolsa Futuro Digital / IFRS Campus Bento Gonçalves).

O sistema permite o registro, acompanhamento, atribuição de técnicos, filtragem e emissão de relatórios resumidos de chamados de suporte técnico.

## 🚀 Tecnologias Utilizadas

* **Node.js** — Ambiente de execução JavaScript
* **Express.js** — Framework para criação das rotas e API REST
* **MySQL** — Banco de dados relacional
* **mysql2/promise** — Driver de comunicação assíncrona com o banco de dados
* **dotenv** — Gerenciamento de variáveis de ambiente
* **cors** & **helmet** — Segurança e controle de acesso HTTP
* **REST Client** — Testes de requisições HTTP via arquivos `.rest`

## 📁 Estrutura do Projeto

HelpDesk_4.0
├── helpdesk-api/
│   ├── src/
│   |   ├── config/          # Configuração de conexão com o MySQL
│   |   ├── controllers/     # Controladores das requisições e respostas HTTP
│   |   ├── database/        # Scripts SQL de criação de tabelas e carga inicial
│   |   ├── middlewares/     # Tratamento global de erros
│   |   ├── models/          # Consultas SQL e acesso aos dados
│   |   ├── routes/          # Definição dos endpoints da API
│   |   ├── services/        # Regras de negócio e validações
│   |   ├── tests/           # Arquivos .rest para testes dos endpoints
│   |   ├── utils/           # Funções auxiliares (ex: validação de e-mail)
│   |   └── app.js           # Configuração principal do Express
├── node_modules             # Biblioteca e dependências instaladas pelo npm
├── .env                     # Modelo de variáveis de ambiente
├── .gitignore               # Arquivos ignorados pelo Git
├── package-lock.json        # Registro exato das versões das dependências instaladas
├── package.json             # Dependências e scripts do projeto
├── README.md                # Documento de instruções do uso da API
└── server.js                # Inicialização do servidor

## ⚙️ Pré-requisitos e Instalação

1. **Clone o repositório:**
   Pressione (Ctrl+")
   git clone <https://github.com/EmperorDark711/HELPDESK_4.0X>
   cd HelpDesk_4.0
   Pressione (Ctrl+")
   npm install

2. **Configure o Banco de Dados MySQL:**
   * Acesse seu cliente MySQL (Workbench, DBeaver ou terminal).
   * Execute os scripts localizados na pasta `src/database/` para criar o banco `helpdesk_db`, as tabelas (`categorias`, `tecnicos`, `solicitantes`, `chamados`) e inserir os dados iniciais.

3. **Configure as variáveis de ambiente:**
   * Crie um arquivo `.env` na raiz do projeto (baseado no `.env_exemplo`) e preencha com suas credenciais:

   .env_exemplo

   PORT=3000
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=sua_senha_aqui
   DB_DATABASE=helpdesk_db
   DB_PORT=3306

4. **Inicie o servidor:**
   Pressione (Ctrl+")
   digite (npm run dev)
   Pressione (ENTER)

   A API estará disponível em: `http://localhost:3000`

## 📌 Endpoints da API

### Categorias (`/categorias`)
* `GET /categorias` — Lista todas as categorias
* `GET /categorias/:id` — Busca uma categoria específico pelo ID
* `POST /categorias` — Cadastra uma nova categoria
* `PUT /categorias/:id` — Atualiza uma categoria pelo ID
* `DELETE /categorias/:id` — Remove uma categoria pelo ID

### Técnicos (`/tecnicos`)
* `GET /tecnicos` — Lista todos os técnicos
* `GET /tecnicos/:id` — Busca um técnico específico pelo ID
* `POST /tecnicos` — Cadastra um novo técnico
* `PUT /tecnicos/:id` — Atualiza um técnico pelo ID
* `DELETE /tecnicos/:id` — Remove um técnico pelo ID

### Solicitantes (`/solicitantes`)
* `GET /solicitantes` — Lista todos os solicitantes
* `GET /solicitantes/:id` — Busca um solicitantes específico pelo ID
* `GET /solicitantes/:id` — Busca um solicitante específico pelo ID
* `POST /solicitantes` — Cadastra um novo solicitante
* `PUT /solicitantes/:id` — Atualiza um solicitante pelo ID
* `DELETE /solicitantes/:id` — Remove um solicitante pelo ID

### Chamados (`/chamados`)
* `GET /chamados` — Lista todos os chamados (aceita query params `?status=` e `?prioridade=`)
* `GET /chamados/:id` — Busca um chamado específico pelo ID
* `POST /chamados` — Abre um novo chamado (status inicial automático: `ABERTO`)
* `PUT /chamados/:id` — Atualiza dados, atribui técnico, altera status ou registra solução
* `DELETE /chamados/:id` — Remove um chamado pelo ID

### Filtros e Relatórios
* `GET /relatorios/chamados-por-status` — Retorna a contagem agrupada de chamados por status (`COUNT` / `GROUP BY`)
* `GET /filtro/ABERTOS` — Quantifica e lista os chamados em aberto
* `GET /filtro/EM_ATENDIMENTO` — Quantifica e lista os chamados em atendimento
* `GET /filtro/CONCLUIDOS` — Quantifica e lista os chamados em conclídos
* `GET /filtro/BAIXAS` — Quantifica e lista os chamados com prioridade baixa
* `GET /filtro/MEDIAS` — Quantifica e lista os chamados com prioridade média
* `GET /filtro/ALTAS` — Quantifica e lista os chamados com prioridade alta

## 📋 Regras de Negócio Implementadas

* Todo chamado criado inicia automaticamente com o status **`ABERTO`**.
* Prioridades aceitas: **`BAIXA`**, **`MEDIA`** e **`ALTA`**.
* Status aceitos: **`ABERTO`**, **`EM_ATENDIMENTO`** e **`CONCLUIDO`**.
* Não é permitido alterar um chamado para **`EM_ATENDIMENTO`** sem informar um `tecnico_id` válido.
* Não é permitido alterar um chamado para **`CONCLUIDO`** sem preencher o campo `solucao`.
* Validação prévia de existência de solicitante, categoria e técnico no banco de dados antes de vincular ao chamado.

## 🧪 Como Testar

Os testes estão organizados na pasta `src/tests/` em arquivos `.rest`. Para executá-los diretamente no VS Code, instale a extensão **REST Client** e clique em `Send Request` acima de cada requisição.
