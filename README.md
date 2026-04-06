# Habit Tracker — Next.js

## Estructura del proyecto

```
src/
├── app/
│   ├── layout.tsx       # Layout raíz
│   ├── page.tsx         # Página principal (composición de pantallas)
│   └── globals.css      # Estilos globales + dark mode
├── components/
│   ├── ThemeButton.tsx  # Botón oscuro/claro (tu función changecolor)
│   ├── HomeScreen.tsx   # Pantalla "Hoy"
│   ├── AddHabitScreen.tsx  # Pantalla "Nuevo hábito"
│   └── ProgressScreen.tsx  # Pantalla "Progreso"
├── hooks/
│   ├── useHabits.ts     # Toda la lógica de hábitos y localStorage
│   └── useTheme.ts      # Lógica de tema oscuro/claro
└── types/
    └── index.ts         # Tipos TypeScript
```

## Cómo correr el proyecto

```bash
# 1. Instalar dependencias
npm install

# 2. Correr en desarrollo
npm run dev

# 3. Abrir en el navegador
# http://localhost:3000
```

## Deploy en Vercel

```bash
# Instalar Vercel CLI
npm i -g vercel

# Deploy
vercel
```

O simplemente sube el proyecto a GitHub y conéctalo en vercel.com.

## Próximos pasos (versión 2)

- Conectar Supabase para sincronización entre dispositivos
- Agregar autenticación con email
- Notificaciones push
- Estadísticas avanzadas
