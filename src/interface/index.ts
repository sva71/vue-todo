export interface ITodoItem {
  id: string
  text: string
  done: boolean
}

export type TodoList = ITodoItem[]

export interface IArticleItem {
  id: string
  title: string
  list: TodoList
}

export type Articles = IArticleItem[]

export interface IStatistics {
  totalArticles: number
  totalItems: number
  totalDone: number
  donePercent: number
}
