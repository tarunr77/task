import { useState } from 'react'

function TaskForm({ onAddTask }) {
  const [text, setText] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    const trimmedText = text.trim()
    if (!trimmedText) {
      return
    }
    onAddTask(trimmedText)
    setText('')
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <label htmlFor="task-input">Add a new task</label>
      <div className="task-form-row">
        <input
          id="task-input"
          type="text"
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="Enter a task description"
          aria-label="Task description"
        />
        <button type="submit">Add</button>
      </div>
    </form>
  )
}

export default TaskForm
