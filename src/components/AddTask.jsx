import { useState } from 'react'

function AddTask({ onAdd, type }) {
  const [text, setText] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!text.trim()) return
    onAdd(text.trim())
    setText('')
  }

  return (
    <form className={`add-task-form type-${type}`} onSubmit={handleSubmit}>
      <div className="input-row">
        <input
          type="text"
          className="task-input"
          placeholder={
            type === 'imp'
              ? 'Add an important task...'
              : 'Add something to just do...'
          }
          value={text}
          onChange={e => setText(e.target.value)}
        />
        <button type="submit" className={`add-btn btn-${type}`} disabled={!text.trim()}>
          + Add
        </button>
      </div>
    </form>
  )
}

export default AddTask
