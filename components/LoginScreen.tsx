'use client'
import { useState } from 'react'
import { supabase } from '@/lib/supabase'

export default function LoginScreen() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isRegister, setIsRegister] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState('')

  async function handleSubmit() {
    setError(''); setLoading(true)
    try {
      if (isRegister) {
        await supabase.auth.signUp({ email, password })
        setSuccess('Revisa tu email para confirmar tu cuenta')
      } else {
        await supabase.auth.signInWithPassword({ email, password })
      }
    } catch (e: any) {
      setError(e.message)
    }
    setLoading(false)
  }

  async function handleGoogle() {
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: window.location.origin }
    })
  }

  return (
    <div style={{maxWidth:400, margin:'0 auto', padding:'2rem 1rem'}}>
      <div style={{fontSize:28, fontWeight:500, marginBottom:4}}>
        {isRegister ? 'Crear cuenta' : 'Iniciar sesión'}
      </div>
      <div style={{fontSize:14, color:'#888', marginBottom:'2rem'}}>
        {isRegister ? 'Empieza a trackear tus hábitos' : 'Bienvenido de vuelta'}
      </div>

      <button onClick={handleGoogle} style={{width:'100%', padding:'11px 12px', border:'0.5px solid #ccc', borderRadius:10, cursor:'pointer', fontSize:15, fontFamily:'inherit', background:'#fff', display:'flex', alignItems:'center', justifyContent:'center', gap:10, marginBottom:16}}>
        <svg width={18} height={18} viewBox="0 0 48 48">
          <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
          <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
          <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
          <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
        </svg>
        Continuar con Google
      </button>

      <div style={{display:'flex', alignItems:'center', gap:12, marginBottom:16}}>
        <div style={{flex:1, height:'0.5px', background:'#e0e0e0'}}/>
        <span style={{fontSize:13, color:'#aaa'}}>o</span>
        <div style={{flex:1, height:'0.5px', background:'#e0e0e0'}}/>
      </div>

      <div style={{marginBottom:12}}>
        <label style={{fontSize:13, color:'#888', marginBottom:6, display:'block'}}>email</label>
        <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="tu@email.com"
          style={{width:'100%', padding:'10px 12px', border:'0.5px solid #ccc', borderRadius:8, fontSize:15, fontFamily:'inherit'}}/>
      </div>
      <div style={{marginBottom:16}}>
        <label style={{fontSize:13, color:'#888', marginBottom:6, display:'block'}}>contraseña</label>
        <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="mínimo 6 caracteres"
          style={{width:'100%', padding:'10px 12px', border:'0.5px solid #ccc', borderRadius:8, fontSize:15, fontFamily:'inherit'}}/>
      </div>

      {error && <div style={{fontSize:13, color:'#E24B4A', marginBottom:12}}>{error}</div>}
      {success && <div style={{fontSize:13, color:'#1D9E75', marginBottom:12}}>{success}</div>}

      <button onClick={handleSubmit} disabled={loading} style={{width:'100%', padding:12, background:'#1D9E75', border:'none', borderRadius:12, cursor:'pointer', fontSize:15, fontWeight:500, color:'white', fontFamily:'inherit', opacity:loading?0.7:1}}>
        {loading ? 'Cargando...' : isRegister ? 'Crear cuenta' : 'Entrar'}
      </button>

      <div style={{textAlign:'center', marginTop:16, fontSize:14, color:'#888'}}>
        {isRegister ? '¿Ya tienes cuenta?' : '¿No tienes cuenta?'}{' '}
        <span onClick={() => { setIsRegister(!isRegister); setError(''); setSuccess('') }}
          style={{color:'#1D9E75', cursor:'pointer', fontWeight:500}}>
          {isRegister ? 'Inicia sesión' : 'Regístrate'}
        </span>
      </div>
    </div>
  )
}