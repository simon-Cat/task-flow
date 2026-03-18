export interface Task {
  id: string
  title: string
  description?: string
  columnId: string
  order: number
  tags: string[]
  priority: 'low' | 'medium' | 'high'
  dueDate?: Date
  createdAt: Date
  updatedAt: Date
}

export type TaskCreateDTO = Omit<Task, 'id' | 'createdAt' | 'updatedAt'>
export type TaskUpdateDTO = Partial<Omit<Task, 'id' | 'createdAt'>>
