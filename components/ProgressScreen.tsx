'use client'
import { useHabits } from '@/hooks/useHabits'
const TODAY = new Date().toISOString().split('T')[0]
const DAY_LABELS = ['D','L','M','X','J','V','S']

function getWeekDates() {
  const now = new Date()
  return Array.from({length:7},(_,i)=>{ const d=new Date(now); d.setDate(d.getDate()-(6-i)); return d })
}

export default function ProgressScreen() {
  const { habits, isCompleted, calcStreak } = useHabits()
  const weekDates = getWeekDates()
  const daily = habits.filter((h:any)=>h.freq==='daily')
  let totalComp=0, totalPoss=0
  weekDates.forEach(d=>{ const ds=d.toISOString().split('T')[0]; daily.forEach((h:any)=>{ totalPoss++; if(isCompleted(h.id,ds)) totalComp++ }) })
  const weekPct = totalPoss ? Math.round(totalComp/totalPoss*100) : 0
  const maxStreak = habits.length ? Math.max(...habits.map((h:any)=>calcStreak(h.id))) : 0

  return (
    <div>
      <div style={{fontSize:22,fontWeight:500,marginBottom:4}}>Progreso</div>
      <div style={{fontSize:14,color:'#888',marginBottom:'1.5rem'}}>últimos 7 días</div>
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr 1fr',gap:10,marginBottom:'1.5rem'}}>
        {[{val:maxStreak,lbl:'racha actual'},{val:weekPct+'%',lbl:'esta semana'},{val:habits.length,lbl:'hábitos activos'}].map(({val,lbl})=>(
          <div key={lbl} style={{background:'#e8e8e4',borderRadius:8,padding:12}}>
            <div style={{fontSize:22,fontWeight:500}}>{val}</div>
            <div style={{fontSize:12,color:'#888',marginTop:2}}>{lbl}</div>
          </div>
        ))}
      </div>
      <div style={{fontSize:12,fontWeight:500,color:'#888',textTransform:'uppercase',letterSpacing:'0.06em',marginBottom:12}}>semana actual</div>
      <div style={{display:'flex',gap:6,marginBottom:'1.5rem'}}>
        {weekDates.map(d=>{ const ds=d.toISOString().split('T')[0]; const allDone=daily.length>0&&daily.every((h:any)=>isCompleted(h.id,ds)); return (
          <div key={ds} style={{flex:1,textAlign:'center'}}>
            <div style={{fontSize:11,color:'#aaa',marginBottom:4}}>{DAY_LABELS[d.getDay()]}</div>
            <div style={{width:'100%',aspectRatio:'1',borderRadius:6,background:allDone?'#1D9E75':'#e8e8e4',border:ds===TODAY?'1.5px solid #1D9E75':'none'}}/>
          </div>
        )})}
      </div>
      <div style={{fontSize:12,fontWeight:500,color:'#888',textTransform:'uppercase',letterSpacing:'0.06em',marginBottom:12,marginTop:'1rem'}}>detalle por hábito</div>
      {habits.length===0 && <div style={{textAlign:'center',padding:'3rem 1rem',color:'#888',fontSize:14}}>Agrega hábitos para ver tu progreso</div>}
      {habits.map((habit:any)=>{ const streak=calcStreak(habit.id); const weekDone=weekDates.filter(d=>isCompleted(habit.id,d.toISOString().split('T')[0])).length; return (
        <div key={habit.id} style={{background:'#fff',border:'0.5px solid rgba(0,0,0,0.1)',borderRadius:12,padding:'14px 16px',marginBottom:8}}>
          <div style={{fontSize:14,fontWeight:500,marginBottom:4}}>{habit.name}</div>
          <div style={{fontSize:13,color:'#353535'}}>Racha: {streak} días · Esta semana: {weekDone}/7 · {habit.freq==='daily'?'Diario':'Semanal'}</div>
        </div>
      )})}
    </div> 
  )
}