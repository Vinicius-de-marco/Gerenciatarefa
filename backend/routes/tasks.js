// routes/tasks.js — Todas as rotas relacionadas às tarefas

const express = require("express");
const router = express.Router();
const db = require("../database");

// ─── GET /tasks ────────────────────────────────────────────
// Retorna todas as tarefas ordenadas da mais recente para a mais antiga
router.get("/", (req, res) => {
  const tasks = db.prepare("SELECT * FROM tasks ORDER BY createdAt DESC").all();
  res.json(tasks);
});

// ─── POST /tasks ───────────────────────────────────────────
// Cria uma nova tarefa
router.post("/", (req, res) => {
  const { title } = req.body;

  if (!title || title.trim() === "") {
    return res.status(400).json({ error: "O título da tarefa é obrigatório." });
  }

  const result = db
    .prepare("INSERT INTO tasks (title) VALUES (?)")
    .run(title.trim());

  // Retorna a tarefa recém-criada
  const newTask = db
    .prepare("SELECT * FROM tasks WHERE id = ?")
    .get(result.lastInsertRowid);

  res.status(201).json(newTask);
});

// ─── PATCH /tasks/:id ──────────────────────────────────────
// Alterna o status da tarefa (pendente ↔ concluída)
router.patch("/:id", (req, res) => {
  const { id } = req.params;

  const task = db.prepare("SELECT * FROM tasks WHERE id = ?").get(id);
  if (!task) {
    return res.status(404).json({ error: "Tarefa não encontrada." });
  }

  // Inverte o valor de "done": 0 vira 1, 1 vira 0
  const newDone = task.done === 0 ? 1 : 0;
  db.prepare("UPDATE tasks SET done = ? WHERE id = ?").run(newDone, id);

  const updatedTask = db.prepare("SELECT * FROM tasks WHERE id = ?").get(id);
  res.json(updatedTask);
});

// ─── DELETE /tasks/:id ─────────────────────────────────────
// Remove uma tarefa pelo ID
router.delete("/:id", (req, res) => {
  const { id } = req.params;

  const task = db.prepare("SELECT * FROM tasks WHERE id = ?").get(id);
  if (!task) {
    return res.status(404).json({ error: "Tarefa não encontrada." });
  }

  db.prepare("DELETE FROM tasks WHERE id = ?").run(id);
  res.json({ message: "Tarefa removida com sucesso." });
});

module.exports = router;
