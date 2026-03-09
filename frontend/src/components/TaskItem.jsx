const PRIORITY_LABELS = { baixa: '🟢', media: '🟡', alta: '🔴' };

export default function TaskItem({ task, onToggle, onDelete }) {
  return (
    <li className={`task-item ${task.completed ? 'completed' : ''} priority-${task.priority}`}>
      <button
        className="checkbox"
        onClick={() => onToggle(task.id, task.completed)}
        aria-label="Marcar como concluída"
      >
        {task.completed ? '✅' : '⬜'}
      </button>

      <span className="task-title">{task.title}</span>

      <span className="priority-badge" title={`Prioridade ${task.priority}`}>
        {PRIORITY_LABELS[task.priority]}
      </span>

      <button
        className="btn-delete"
        onClick={() => onDelete(task.id)}
        aria-label="Deletar tarefa"
      >
        🗑️
      </button>
    </li>
  );
}
