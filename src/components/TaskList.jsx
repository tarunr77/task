import TaskItem from './TaskItem'

function TaskList({ tasks, onToggleCompleted, onDelete }) {
  if (tasks.length === 0) {
    return <p className="empty-state">No tasks found. Add a task to get started.</p>
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggleCompleted={onToggleCompleted}
          onDelete={onDelete}
        />
      ))}
    </ul>
  )
}

export default TaskList
