function TaskFilter({ currentFilter, onChangeFilter }) {
  return (
    <div className="task-filter">
      <button
        type="button"
        className={currentFilter === 'all' ? 'active' : ''}
        onClick={() => onChangeFilter('all')}
      >
        All
      </button>
      <button
        type="button"
        className={currentFilter === 'active' ? 'active' : ''}
        onClick={() => onChangeFilter('active')}
      >
        Active
      </button>
      <button
        type="button"
        className={currentFilter === 'completed' ? 'active' : ''}
        onClick={() => onChangeFilter('completed')}
      >
        Completed
      </button>
    </div>
  )
}

export default TaskFilter
