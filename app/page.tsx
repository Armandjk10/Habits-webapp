'use client'
import { useState } from 'react'
import { useAuth } from '@/hooks/useAuth'
import ThemeButton from '@/components/ThemeButton'
import LoginScreen from '@/components/LoginScreen'
import HomeScreen from '@/components/HomeScreen'
import AddHabitScreen from '@/components/AddHabitScreen'
import ProgressScreen from '@/components/ProgressScreen'

type Screen = 'home' | 'add' | 'progress'

export default function Page() {
  const { user, loading, logout } = useAuth()
  const [screen, setScreen] = useState<Screen>('home')
  const [toast, setToast] = useState('')
  const [toastVisible, setToastVisible] = useState(false)

  function showToast(msg: string) {
    setToast(msg); setToastVisible(true)
    setTimeout(() => setToastVisible(false), 2000)
  }

  if (loading) return (
    <div style={{display:'flex', alignItems:'center', justifyContent:'center', height:'100vh', color:'#888', fontSize:14}}>
      Cargando...
    </div>
  )

  if (!user) return (
    <>
      <ThemeButton />
      <LoginScreen />
    </>
  )

  return (
    <>
      <ThemeButton />
      {/* Botón logout */}
      <button onClick={logout} style={{position:'fixed', top:16, right:130, background:'transparent', border:'none', cursor:'pointer', fontSize:13, color:'#888', fontFamily:'inherit'}}>
        Salir
      </button>

      <div style={{maxWidth:480, margin:'0 auto', padding:'1rem'}}>
        <div style={{display:'flex', gap:4, marginBottom:'1.5rem', background:'#e8e8e4', borderRadius:12, padding:4}}>
          {(['home','add','progress'] as Screen[]).map((id, i) => (
            <button key={id} onClick={() => setScreen(id)} style={{flex:1, padding:8, border:'none', background:screen===id?'#fff':'transparent', borderRadius:8, cursor:'pointer', fontSize:13, color:screen===id?'#1a1a1a':'#888', fontWeight:screen===id?500:400, fontFamily:'inherit'}}>
              {['Hoy','+ Hábito','Progreso'][i]}
            </button>
          ))}
        </div>
        {screen==='home' && <HomeScreen onAddClick={() => setScreen('add')}/>}
        {screen==='add' && <AddHabitScreen onDone={() => setScreen('home')} onToast={showToast}/>}
        {screen==='progress' && <ProgressScreen/>}
      </div>

      <div style={{position:'fixed', bottom:20, left:'50%', transform:'translateX(-50%)', background:'#1D9E75', color:'white', padding:'10px 20px', borderRadius:99, fontSize:14, fontWeight:500, pointerEvents:'none', zIndex:100, opacity:toastVisible?1:0, transition:'opacity 0.3s', whiteSpace:'nowrap'}}>
        {toast}
      </div>
    </>
  )
}