// src/services/api.js — Centraliza todas as chamadas à API

const BASE_URL = "http://localhost:3001";

// Busca todas as tarefas
export async function getTasks() {
  const response = await fetch(`${BASE_URL}/tasks`);
  if (!response.ok) throw new Error("Erro ao buscar tarefas.");
  return response.json();
}

// Cria uma nova tarefa
export async function createTask(title) {
  const response = await fetch(`${BASE_URL}/tasks`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title }),
  });
  if (!response.ok) throw new Error("Erro ao criar tarefa.");
  return response.json();
}

// Alterna o status de uma tarefa (concluída ↔ pendente)
export async function toggleTask(id) {
  const response = await fetch(`${BASE_URL}/tasks/${id}`, {
    method: "PATCH",
  });
  if (!response.ok) throw new Error("Erro ao atualizar tarefa.");
  return response.json();
}

// Remove uma tarefa
export async function deleteTask(id) {
  const response = await fetch(`${BASE_URL}/tasks/${id}`, {
    method: "DELETE",
  });
  if (!response.ok) throw new Error("Erro ao deletar tarefa.");
  return response.json();
}
