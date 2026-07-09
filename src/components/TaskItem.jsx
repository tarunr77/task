function TaskItem({ task, onToggleCompleted, onDelete }) {
  return (
    <li className="task-item">
      <label className={task.completed ? 'task-label completed' : 'task-label'}>
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggleCompleted(task.id)}
        />
        <span>{task.text}</span>
      </label>
      <button className="delete-button" onClick={() => onDelete(task.id)}>
        Delete
      </button>
    </li>
  )
}

export default TaskItem
