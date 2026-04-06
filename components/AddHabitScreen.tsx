'use client'
import { useState } from 'react'
import { useHabits } from '@/hooks/useHabits'

export default function AddHabitScreen({ onDone, onToast }: { onDone:()=>void, onToast:(m:string)=>void }) {
  const { addHabit } = useHabits()
  const [name, setName] = useState('')
  const [freq, setFreq] = useState<'daily'|'weekly'>('daily')
  const [time, setTime] = useState('')

  function handleSubmit() {
    if (!name.trim()) { onToast('Escribe el nombre del hábito'); return }
    addHabit({ name: name.trim(), freq, time })
    setName(''); setTime('')
    onToast('¡Hábito agregado!')
    onDone()
  }

  return (
    <div>
      <div style={{fontSize:22,fontWeight:500,marginBottom:4}}>Nuevo hábito</div>
      <div style={{fontSize:14,color:'#888',marginBottom:'1.5rem'}}>define qué quieres hacer cada día</div>
      <div style={{marginBottom:'1rem'}}>
        <label style={{fontSize:13,color:'#888',marginBottom:6,display:'block'}}>nombre del hábito</label>
        <input value={name} onChange={e=>setName(e.target.value)} placeholder="ej: Leer 10 minutos" style={{width:'100%',padding:'10px 12px',border:'0.5px solid #ccc',borderRadius:8,fontSize:15,fontFamily:'inherit'}}/>
      </div>
      <div style={{marginBottom:'1rem'}}>
        <label style={{fontSize:13,color:'#888',marginBottom:6,display:'block'}}>frecuencia</label>
        <div style={{display:'flex',gap:8}}>
          {(['daily','weekly'] as const).map(f => (
            <button key={f} onClick={()=>setFreq(f)} style={{flex:1,padding:10,border:freq===f?'0.5px solid #1D9E75':'0.5px solid #ccc',background:freq===f?'#E1F5EE':'#fff',borderRadius:8,cursor:'pointer',fontSize:14,color:freq===f?'#0F6E56':'#888',fontFamily:'inherit'}}>
              {f==='daily'?'Diario':'Semanal'}
            </button>
          ))}
        </div>
      </div>
      <div style={{marginBottom:'1rem'}}>
        <label style={{fontSize:13,color:'#888',marginBottom:6,display:'block'}}>hora recordatorio (opcional)</label>
        <input type="time" value={time} onChange={e=>setTime(e.target.value)} style={{width:'100%',padding:'10px 12px',border:'0.5px solid #ccc',borderRadius:8,fontSize:15,fontFamily:'inherit'}}/>
      </div>
      <button onClick={handleSubmit} style={{width:'100%',padding:12,background:'#1D9E75',border:'none',borderRadius:12,cursor:'pointer',fontSize:15,fontWeight:500,color:'white',fontFamily:'inherit'}}>agregar hábito</button>
    </div>
  )
}