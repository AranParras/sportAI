import Dexie, { type Table } from 'dexie'

export type Training = {
  id?: number
  title: string
  sport: string
  date: string
  duration: number
  notes: string
  completed: boolean
  rating?: number
}

export type Profile = {
  name: string
  sport: string
  language: 'ca' | 'en'
  theme: 'dark' | 'light'
}

class SportAIDatabase extends Dexie {
  trainings!: Table<Training, number>

  constructor() {
    super('SportAI')
    this.version(1).stores({
      trainings: '++id, date, sport, completed'
    })
  }
}

export const db = new SportAIDatabase()

const PROFILE_KEY = 'sportai-profile-v1'

export function getProfile(): Profile {
  const fallback: Profile = {
    name: '',
    sport: 'Hoquei patins',
    language: 'ca',
    theme: 'dark'
  }
  try {
    const saved = localStorage.getItem(PROFILE_KEY)
    return saved ? { ...fallback, ...JSON.parse(saved) } : fallback
  } catch {
    return fallback
  }
}

export function saveProfile(profile: Profile) {
  localStorage.setItem(PROFILE_KEY, JSON.stringify(profile))
}