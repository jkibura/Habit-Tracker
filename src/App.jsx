import React from 'react'
import { useState, useEffect } from 'react'

import AddHabit from './pages/AddHabit/AddHabit'
import HabitList from './pages/habitList/habitList'
import { Route, Routes } from 'react-router'

const App = () => {
  //LOAD HABITS ON APP START OR INITIATE TO BLANK ARRAY IF DON'T EXIST
  const [habits, setHabits] = useState(() => {
    const savedHabits = localStorage.getItem('habits')

    return savedHabits ? JSON.parse(savedHabits) : []
    console.log(savedHabits)
  })
  

  //SAVE HABITS TO LOCAL STORAGE ON EVERY CHANGE
  useEffect(() => {
    localStorage.setItem('habits', JSON.stringify(habits))
  }, [habits])

  //ADD HABITS
  function addHabit( text ) {
    const newHabit = {
      id: Date.now(),
      name: text,
      lastCompletedDate: null,
      streak: 0
    }
    setHabits([...habits, newHabit])
  }

  //EDIT HABIT
  function editHabit (id, text) {
    const updatedHabits = habits.map(habit => {
      if (habit.id === id) {
        return {...habit, name: text}
      } else {
        return habit
      }
    })
    setHabits(updatedHabits)
  }

  //DELETE HABIT 
  function deleteHabit (id) {
    setHabits(habits.filter((habit) => habit.id !== id))
  }

  //TOGGLE HABIT
  function toggleHabit (id) {
    setHabits(habits.map((habit) => {
      if(habit.id === id) {
        const today = new Date().toISOString().split('T')[0]
        const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0]

        //UNCHECK HABIT
        if (habit.lastCompletedDate === today) {
          const newStreak = habit.streak - 1
          
          return {
            ...habit,
            streak: newStreak,
            lastCompletedDate: newStreak > 0 ? yesterday : null
          }
        } 

        //CONTINUE STREAK FROM YESTERDAY
        if (habit.lastCompletedDate === yesterday) {
          return {
            ...habit,
            streak: habit.streak + 1,
            lastCompletedDate: today
          }
        }

        //START NEW STREAK
        else {
          return {
            ...habit,
            streak: 1,
            lastCompletedDate: today
          }
        }
      }
    return habit
  })
  )
  }

  return (
    <div className='app-container'>
      <Routes>
        <Route path='/add' element={<AddHabit onAdd={addHabit}/>}/>
        <Route path='/' element={<HabitList habits={habits} onEdit={editHabit} onDelete={deleteHabit} onToggle={toggleHabit}/>}/>
      </Routes>
    </div>
  )
}

export default App