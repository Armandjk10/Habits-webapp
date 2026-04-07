'use client'
import { useState, useEffect, useCallback } from 'react'
import { supabase } from '@/lib/supabase'

const TODAY = new Date().toISOString().split('T')[0]

export function useHabits() {
  const [habits, setHabits] = useState<any[]>([])
  const [completions, setCompletions] = useState<any[]>([])
  const [userId, setUserId] = useState<string | null>(null)

  useEffect(() => {
    supabase.auth.onAuthStateChange((_event, session) => {
      const uid = session?.user?.id ?? null
      setUserId(uid)
      if (uid) {
        loadData(uid)
      } else {
        setHabits([])
        setCompletions([])
      }
    })
  }, [])

  async function loadData(uid: string) {
    const { data: h } = await supabase
      .from('habits')
      .select('*')
      .eq('user_id', uid)
      .order('created_at', { ascending: true })
    setHabits(h || [])

    const { data: c } = await supabase
      .from('completions')
      .select('*')
      .eq('user_id', uid)
    setCompletions(c || [])
  }

  const addHabit = useCallback(async (habit: { name: string, freq: string, time: string }) => {
    if (!userId) return
    const { data } = await supabase
      .from('habits')
      .insert({ ...habit, user_id: userId })
      .select()
      .single()
    if (data) setHabits(prev => [...prev, data])
  }, [userId])

  const deleteHabit = useCallback(async (id: string) => {
    await supabase.from('habits').delete().eq('id', id)
    setHabits(prev => prev.filter(h => h.id !== id))
  }, [])

  const toggleHabit = useCallback(async (id: string) => {
    if (!userId) return
    const exists = completions.find(c => c.habit_id === id && c.date === TODAY)
    if (exists) {
      await supabase.from('completions').delete().eq('id', exists.id)
      setCompletions(prev => prev.filter(c => c.id !== exists.id))
    } else {
      const { data } = await supabase
        .from('completions')
        .insert({ habit_id: id, user_id: userId, date: TODAY })
        .select()
        .single()
      if (data) setCompletions(prev => [...prev, data])
    }
  }, [userId, completions])

  const isCompleted = useCallback((id: string, date: string) => {
    return completions.some(c => c.habit_id === id && c.date === date)
  }, [completions])

  const calcStreak = useCallback((id: string) => {
    let streak = 0
    const d = new Date(TODAY)
    while (true) {
      const ds = d.toISOString().split('T')[0]
      if (completions.some(c => c.habit_id === id && c.date === ds)) {
        streak++
        d.setDate(d.getDate() - 1)
      } else break
    }
    return streak
  }, [completions])

  return { habits, toggleHabit, addHabit, deleteHabit, isCompleted, calcStreak }
}