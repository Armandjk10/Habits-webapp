'use client'
import { useState, useEffect, useCallback } from 'react'

const TODAY = new Date().toISOString().split('T')[0]
const DEFAULT = { habits: [], completions: {} }

function load() {
  try { return JSON.parse(localStorage.getItem('habits_app') || JSON.stringify(DEFAULT)) }
  catch { return DEFAULT }
}

export function useHabits() {
  const [state, setState] = useState(DEFAULT)
  useEffect(() => { setState(load()) }, [])

  const persist = useCallback((next: any) => {
    setState(next)
    localStorage.setItem('habits_app', JSON.stringify(next))
  }, [])

  const addHabit = useCallback((habit: any) => {
    persist({ ...state, habits: [...state.habits, { ...habit, id: 'h'+Date.now(), createdAt: TODAY }] })
  }, [state, persist])

  const deleteHabit = useCallback((id: string) => {
    persist({ ...state, habits: (state.habits as any[]).filter((h:any) => h.id !== id) })
  }, [state, persist])

  const toggleHabit = useCallback((id: string) => {
    const day = (state.completions as any)[TODAY] || {}
    persist({ ...state, completions: { ...state.completions, [TODAY]: { ...day, [id]: !day[id] } } })
  }, [state, persist])

  const isCompleted = useCallback((id: string, date: string) => {
    return !!((state.completions as any)[date]?.[id])
  }, [state])

  const calcStreak = useCallback((id: string) => {
    let streak = 0
    const d = new Date(TODAY)
    while (true) {
      const ds = d.toISOString().split('T')[0]
      if ((state.completions as any)[ds]?.[id]) { streak++; d.setDate(d.getDate()-1) }
      else break
    }
    return streak
  }, [state])

  return { habits: state.habits as any[], toggleHabit, addHabit, deleteHabit, isCompleted, calcStreak }
}