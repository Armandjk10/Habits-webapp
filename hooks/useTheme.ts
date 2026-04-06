'use client'
import { useState, useEffect } from 'react'
export function useTheme() {
  const [dark, setDark] = useState(false)
  useEffect(() => {
    if (localStorage.getItem('theme') === 'dark') {
      setDark(true)
      document.body.classList.add('dark')
    }
  }, [])
  function changecolor() {
    const isDark = document.body.classList.toggle('dark')
    setDark(isDark)
    localStorage.setItem('theme', isDark ? 'dark' : 'light')
  }
  return { dark, changecolor }
}