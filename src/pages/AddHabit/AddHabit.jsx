import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router'

import './AddHabit.css'


const AddHabit = ({ onAdd }) => {

    const navigate = useNavigate()
    const [text, setText] = useState('')

    function handleSubmit(e) {
        e.preventDefault()
        if (!text.trim()) return
        onAdd(text)
        setText('')
        navigate('/')
    }

  return (
    <div className='add-page'>
      <form className='add-form' onSubmit={handleSubmit} action="" > Add Habit
          <input 
              type="text"
              placeholder='Habit name'
              value={text}
              onChange={(e) => setText(e.target.value)} />
          <button type='submit'>Add</button>
      </form>
    </div>
  )
}

export default AddHabit