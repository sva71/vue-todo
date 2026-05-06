import { defineStore } from 'pinia'
import { computed, ref, watch } from 'vue'
import type { Articles, IStatistics } from '../interface'
import { DEFAULT_ARTICLES } from './defaultData'

const STORAGE_KEY = 'vue-todo:articles'

const genId = (): string => {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID()
  }
  return `id-${ Date.now() }-${ Math.random().toString(36).slice(2, 10) }`
}

const cloneDefaults = (): Articles =>
  DEFAULT_ARTICLES.map((a) => ({
    id: a.id,
    title: a.title,
    list: a.list.map((t) => ({ ...t }))
  }))

const loadFromStorage = (): Articles => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return cloneDefaults()
    const parsed = JSON.parse(raw) as Articles
    if (!Array.isArray(parsed)) return cloneDefaults()
    return parsed
  } catch {
    return cloneDefaults()
  }
}

export const useArticlesStore = defineStore('articles', () => {
  const articles = ref<Articles>(loadFromStorage())

  watch(
    articles,
    (next) => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    },
    { deep: true }
  )

  const statistics = computed<IStatistics>(() => {
    const totalArticles = articles.value.length
    let totalItems = 0
    let totalDone = 0
    for (const a of articles.value) {
      totalItems += a.list.length
      for (const t of a.list) if (t.done) totalDone++
    }
    const donePercent = totalItems === 0 ? 0 : Math.round((totalDone / totalItems) * 100)
    return { totalArticles, totalItems, totalDone, donePercent }
  })

  const addArticle = (title: string): void => {
    const trimmed = title.trim()
    if (!trimmed) return
    articles.value.push({ id: genId(), title: trimmed, list: [] })
  }

  const updateArticle = (id: string, title: string): void => {
    const trimmed = title.trim()
    if (!trimmed) return
    const a = articles.value.find((x) => x.id === id)
    if (a) a.title = trimmed
  }

  const removeArticle = (id: string): void => {
    const idx = articles.value.findIndex((x) => x.id === id)
    if (idx !== -1) articles.value.splice(idx, 1)
  }

  const addTodo = (articleId: string, text: string): void => {
    const trimmed = text.trim()
    if (!trimmed) return
    const a = articles.value.find((x) => x.id === articleId)
    if (a) a.list.push({ id: genId(), text: trimmed, done: false })
  }

  const updateTodo = (articleId: string, todoId: string, text: string): void => {
    const trimmed = text.trim()
    if (!trimmed) return
    const a = articles.value.find((x) => x.id === articleId)
    const t = a?.list.find((x) => x.id === todoId)
    if (t) t.text = trimmed
  }

  const removeTodo = (articleId: string, todoId: string): void => {
    const a = articles.value.find((x) => x.id === articleId)
    if (!a) return
    const idx = a.list.findIndex((x) => x.id === todoId)
    if (idx !== -1) a.list.splice(idx, 1)
  }

  const toggleTodo = (articleId: string, todoId: string, done: boolean): void => {
    const a = articles.value.find((x) => x.id === articleId)
    const t = a?.list.find((x) => x.id === todoId)
    if (t) t.done = done
  }

  const restoreDefaults = (): void => {
    articles.value = cloneDefaults()
  }

  return {
    articles,
    statistics,
    addArticle,
    updateArticle,
    removeArticle,
    addTodo,
    updateTodo,
    removeTodo,
    toggleTodo,
    restoreDefaults
  }
})
