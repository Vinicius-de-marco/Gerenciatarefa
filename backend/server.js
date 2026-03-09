const express  = require('express');
const cors     = require('cors');
const { readDB, writeDB } = require('./database');

const app  = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// GET /tasks — lista todas as tarefas
app.get('/tasks', (req, res) => {
  const { tasks } = readDB();
  res.json(tasks.slice().reverse()); // mais recentes primeiro
});

// POST /tasks — cria uma nova tarefa
app.post('/tasks', (req, res) => {
  const { title, priority = 'media' } = req.body;

  if (!title || title.trim() === '') {
    return res.status(400).json({ error: 'O título é obrigatório.' });
  }

  const db   = readDB();
  const task = {
    id:         db.nextId++,
    title:      title.trim(),
    priority,
    completed:  0,
    created_at: new Date().toISOString(),
  };

  db.tasks.push(task);
  writeDB(db);
  res.status(201).json(task);
});

// PATCH /tasks/:id — atualiza completed / title / priority
app.patch('/tasks/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const db = readDB();
  const idx = db.tasks.findIndex(t => t.id === id);

  if (idx === -1) return res.status(404).json({ error: 'Tarefa não encontrada.' });

  const { completed, title, priority } = req.body;
  if (completed !== undefined) db.tasks[idx].completed = completed ? 1 : 0;
  if (title     !== undefined) db.tasks[idx].title     = title.trim();
  if (priority  !== undefined) db.tasks[idx].priority  = priority;

  writeDB(db);
  res.json(db.tasks[idx]);
});

// DELETE /tasks/:id — deleta uma tarefa
app.delete('/tasks/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const db = readDB();
  const idx = db.tasks.findIndex(t => t.id === id);

  if (idx === -1) return res.status(404).json({ error: 'Tarefa não encontrada.' });

  db.tasks.splice(idx, 1);
  writeDB(db);
  res.json({ message: 'Tarefa deletada com sucesso.' });
});

app.listen(PORT, () => {
  console.log(`✅ Servidor rodando em http://localhost:${PORT}`);
});
