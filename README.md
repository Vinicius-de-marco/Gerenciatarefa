# 📋 Gerenciador de Tarefas — Full Stack

> React + Node.js + Express + SQLite

## Estrutura do projeto
```
todo-app/
├── backend/
│   ├── server.js       ← API REST (Express)
│   ├── database.js     ← Conexão e setup do SQLite
│   └── package.json
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── App.jsx
    │   ├── index.js
    │   ├── components/
    │   │   ├── TaskForm.jsx   ← Formulário de nova tarefa
    │   │   ├── TaskList.jsx   ← Lista de tarefas
    │   │   ├── TaskItem.jsx   ← Item individual
    │   │   └── FilterBar.jsx  ← Filtros (todas/pendentes/concluídas)
    │   └── styles/
    │       └── global.css
    └── package.json
```

## Como rodar

### 1. Backend
```bash
cd backend
npm install
npm run dev     # roda na porta 3001
```

### 2. Frontend (em outro terminal)
```bash
cd frontend
npm install
npm start       # roda na porta 3000
```

## Rotas da API
| Método | Rota          | Descrição                  |
|--------|---------------|----------------------------|
| GET    | /tasks        | Lista todas as tarefas     |
| POST   | /tasks        | Cria uma nova tarefa       |
| PATCH  | /tasks/:id    | Atualiza título/completed  |
| DELETE | /tasks/:id    | Deleta uma tarefa          |
