import { useState, useEffect } from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import FilterBar from './components/FilterBar';
import './styles/global.css';

const API = '/tasks'; // usa o "proxy" do package.json

export default function App() {
  const [tasks,  setTasks]  = useState([]);
  const [filter, setFilter] = useState('todas'); // 'todas' | 'pendentes' | 'concluidas'
  const [loading, setLoading] = useState(true);

  // ── Busca todas as tarefas ao carregar ──────────────────────────────────
  useEffect(() => {
    fetch(API)
      .then(r => r.json())
      .then(data => { setTasks(data); setLoading(false); });
  }, []);

  // ── CRUD ────────────────────────────────────────────────────────────────
  async function addTask(title, priority) {
    const res  = await fetch(API, {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify({ title, priority }),
    });
    const task = await res.json();
    setTasks(prev => [task, ...prev]);
  }

  async function toggleTask(id, completed) {
    const res  = await fetch(`${API}/${id}`, {
      method:  'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify({ completed: !completed }),
    });
    const updated = await res.json();
    setTasks(prev => prev.map(t => t.id === id ? updated : t));
  }

  async function deleteTask(id) {
    await fetch(`${API}/${id}`, { method: 'DELETE' });
    setTasks(prev => prev.filter(t => t.id !== id));
  }

  // ── Filtragem ───────────────────────────────────────────────────────────
  const filtered = tasks.filter(t => {
    if (filter === 'pendentes')  return !t.completed;
    if (filter === 'concluidas') return  t.completed;
    return true;
  });

  const counts = {
    todas:     tasks.length,
    pendentes: tasks.filter(t => !t.completed).length,
    concluidas:tasks.filter(t =>  t.completed).length,
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>📋 Minhas Tarefas</h1>
        <p className="subtitle">{counts.pendentes} pendente{counts.pendentes !== 1 ? 's' : ''}</p>
      </header>

      <main className="app-main">
        <TaskForm onAdd={addTask} />
        <FilterBar filter={filter} onChange={setFilter} counts={counts} />
        {loading
          ? <p className="loading">Carregando...</p>
          : <TaskList tasks={filtered} onToggle={toggleTask} onDelete={deleteTask} />
        }
      </main>
    </div>
  );
}
