export interface Column {
  id: string
  title: string
  order: number
  color?: string
}

export interface Board {
  id: string
  name: string
  columns: Column[]
  createdAt: Date
}
