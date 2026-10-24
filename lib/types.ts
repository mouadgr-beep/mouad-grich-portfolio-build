export type ProjectCategory = 'sports' | 'brand' | 'cultural'

export interface Project {
  id: string
  title: string
  category: ProjectCategory
  year: string
  image: string
  description: string
  challenge: string
  solution: string
  tools: string[]
  sort_order: number
  published: boolean
  created_at: string
}

export interface Experience {
  id: string
  role: string
  org: string
  period: string
  description: string
  sort_order: number
  created_at: string
}

export interface Skill {
  id: string
  name: string
  level: number
  category: string
  sort_order: number
  created_at: string
}

export interface Message {
  id: string
  name: string
  email: string
  message: string
  read: boolean
  created_at: string
}
