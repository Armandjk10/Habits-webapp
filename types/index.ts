export interface Habit {
  id: string
  name: string
  freq: 'daily' | 'weekly'
  time: string
  createdAt: string
}

export interface AppState {
  habits: Habit[]
  completions: Record<string, Record<string, boolean>>
}
