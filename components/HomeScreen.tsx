'use client'
import { useHabits } from '@/hooks/useHabits'
const TODAY = new Date().toISOString().split('T')[0]
const DAYS = ['domingo','lunes','martes','miércoles','jueves','viernes','sábado']
const MONTHS = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre']

export default function HomeScreen({ onAddClick }: { onAddClick: () => void }) {
  const { habits, toggleHabit, deleteHabit, isCompleted, calcStreak } = useHabits()
  const now = new Date()
  const h = now.getHours()
  const greet = h < 12 ? 'Buenos días' : h < 19 ? 'Buenas tardes' : 'Buenas noches'
  const daily = habits.filter((h:any) => h.freq === 'daily')
  const done = daily.filter((h:any) => isCompleted(h.id, TODAY)).length
  const pct = daily.length ? Math.round(done/daily.length*100) : 0

  return (
    <div>
      <div style={{fontSize:22,fontWeight:500,marginBottom:4}}>{greet}</div>
      <div style={{fontSize:14,color:'#888',marginBottom:'1.5rem'}}>{DAYS[now.getDay()]}, {now.getDate()} de {MONTHS[now.getMonth()]}</div>
      <div style={{fontSize:13,color:'#888',marginBottom:6}}>{done} de {daily.length} completados hoy</div>
      <div style={{background:'#e8e8e4',borderRadius:99,height:6,marginBottom:'1.5rem',overflow:'hidden'}}>
        <div style={{height:'100%',borderRadius:99,background:'#1D9E75',width:`${pct}%`,transition:'width 0.4s'}}/>
      </div>
      <div style={{fontSize:12,fontWeight:500,color:'#888',textTransform:'uppercase',letterSpacing:'0.06em',marginBottom:12}}>hábitos de hoy</div>
      {habits.length === 0 && <div style={{textAlign:'center',padding:'3rem 1rem',color:'#888',fontSize:14}}>No tienes hábitos aún.<br/>¡Agrega tu primero!</div>}
      {habits.map((habit:any) => {
        const comp = isCompleted(habit.id, TODAY)
        const streak = calcStreak(habit.id)
        return (
          <div key={habit.id} onClick={() => toggleHabit(habit.id)} style={{background:'#fff',border:'0.5px solid rgba(0,0,0,0.1)',borderRadius:12,padding:'14px 16px',marginBottom:8,display:'flex',alignItems:'center',gap:12,cursor:'pointer'}}>
            <div style={{width:28,height:28,borderRadius:'50%',flexShrink:0,display:'flex',alignItems:'center',justifyContent:'center',background:comp?'#1D9E75':'transparent',border:comp?'1.5px solid #1D9E75':'1.5px solid #ccc'}}>
              {comp && <svg width={14} height={14} viewBox="0 0 14 14" fill="none" stroke="white" strokeWidth={2.5}><polyline points="2,7 6,11 12,3"/></svg>}
            </div>
            <span style={{fontSize:15,flex:1,textDecoration:comp?'line-through':'none',color:comp?'#aaa':'inherit'}}>{habit.name}</span>
            {streak > 0 && <span style={{fontSize:12,color:'#888',display:'flex',alignItems:'center',gap:3}}><span style={{width:6,height:6,borderRadius:'50%',background:'#EF9F27',display:'inline-block'}}/>{streak}d</span>}
            <button onClick={e=>{e.stopPropagation();deleteHabit(habit.id)}} style={{background:'none',border:'none',cursor:'pointer',color:'#bbb',fontSize:18,padding:'2px 6px',borderRadius:4}}>×</button>
          </div>
        )
      })}
      <button onClick={onAddClick} style={{width:'100%',padding:12,background:'#fff',border:'0.5px dashed #bbb',borderRadius:12,cursor:'pointer',fontSize:14,color:'#888',fontFamily:'inherit'}}>+ agregar nuevo hábito</button>
    </div>
  )
}