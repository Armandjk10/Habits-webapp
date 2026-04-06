'use client'
import { useTheme } from '@/hooks/useTheme'
export default function ThemeButton() {
  const { dark, changecolor } = useTheme()
  return (
    <button onClick={changecolor} className="theme-btn" style={{
      position:'fixed',top:16,right:16,background:'#fff',
      border:'0.5px solid rgba(0,0,0,0.12)',borderRadius:99,
      padding:'8px 14px',cursor:'pointer',fontSize:13,
      fontFamily:'inherit',color:'#1a1a1a',zIndex:99
    }}>
      {dark ? '☀️ Claro' : '🌙 Oscuro'}
    </button>
  )
}