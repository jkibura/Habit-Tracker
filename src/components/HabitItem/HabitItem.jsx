import React from 'react'

const HabitItem = ({ habit, onDelete, onEdit, onToggle }) => {
    const today = new Date().toISOString().split('T')[0]
    const isCompleted = habit.lastCompletedDate === today

  return (
    <div className={`habit-item ${isCompleted ? 'completed' : ''}`}>
        <input 
        type="checkbox" 
        checked={isCompleted}
        onChange={() => onToggle(habit.id)}/>

        <span className='habit-text'>{habit.name}
            <span className='habit-streak'> 🔥  {habit.streak}</span>
        </span>

        {/* <button onClick={() => onEdit(habit.id)}>Edit</button> */}

        <button onClick={() => onDelete(habit.id)}>Delete</button>
    </div>
  )
}

export default HabitItem