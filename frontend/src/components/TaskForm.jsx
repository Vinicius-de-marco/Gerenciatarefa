import { useState } from 'react';

export default function TaskForm({ onAdd }) {
  const [title,    setTitle]    = useState('');
  const [priority, setPriority] = useState('media');

  function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim()) return;
    onAdd(title, priority);
    setTitle('');
    setPriority('media');
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        className="task-input"
        type="text"
        placeholder="Digite uma nova tarefa..."
        value={title}
        onChange={e => setTitle(e.target.value)}
      />
      <select
        className="priority-select"
        value={priority}
        onChange={e => setPriority(e.target.value)}
      >
        <option value="baixa">🟢 Baixa</option>
        <option value="media">🟡 Média</option>
        <option value="alta">🔴 Alta</option>
      </select>
      <button className="btn-add" type="submit">Adicionar</button>
    </form>
  );
}
