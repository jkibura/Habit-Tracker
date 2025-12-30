import React from 'react'
import HabitItem from '../../components/HabitItem/HabitItem'

const HabitList = ({ habits, onEdit, onDelete, onToggle}) => {
    console.log(habits)
  return (
    <div className='habit-list'>Habit List
        {habits.map((habit) => (
            <HabitItem
                key={habit.id}
                habit={habit}
                onDelete={onDelete}
                onEdit={onEdit}
                onToggle={onToggle}/>
        ))}</div>
  )
}

export default HabitList