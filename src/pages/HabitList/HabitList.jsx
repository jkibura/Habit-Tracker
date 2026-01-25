import React from 'react'
import { useNavigate } from 'react-router'
import HabitItem from '../../components/HabitItem/HabitItem'
import './HabitList.css'

const HabitList = ({ habits, onEdit, onDelete, onToggle}) => {

  console.log(habits)

  const navigate = useNavigate()

  return (
    <div className='habit-list'>
      <span className='motivation'>Become the dream you</span>
        {habits.map((habit) => (
            <HabitItem
                key={habit.id}
                habit={habit}
                onDelete={onDelete}
                onEdit={onEdit}
                onToggle={onToggle}/>
        ))}
      <button className='add-btn' onClick={() => navigate('/add')}>Add Habit</button>
    </div>
  )
}

export default HabitList