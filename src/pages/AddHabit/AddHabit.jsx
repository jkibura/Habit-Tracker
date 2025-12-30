import React from 'react'
import { useState } from 'react'

const AddHabit = ({ onAdd }) => {
    const [text, setText] = useState('')
    function handleSubmit(e) {
        e.preventDefault()
        if (!text.trim()) return
        onAdd(text)
        setText('')
    }

  return (
    <form className='add-form' onSubmit={handleSubmit} action="" > Add Habit
        <input 
            type="text"
            placeholder='Habit name'
            value={text}
            onChange={(e) => setText(e.target.value)} />
        <button type='submit'>Add</button>
    </form>
  )
}

export default AddHabit