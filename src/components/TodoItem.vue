<template>
  <div class="todo-row d-flex align-center py-1">
    <v-checkbox
      :model-value="todo.done"
      hide-details
      density="compact"
      class="flex-grow-0 mr-2"
      @update:model-value="onToggle"
    />
    <span
      class="todo-text flex-grow-1"
      :class="{ 'todo-done': todo.done }"
    >{{ todo.text }}</span>
    <v-btn
      icon="mdi-pencil"
      size="small"
      variant="text"
      aria-label="Edit todo"
      @click="editOpen = true"
    />
    <v-btn
      icon="mdi-trash-can-outline"
      size="small"
      variant="text"
      color="error"
      aria-label="Delete todo"
      @click="deleteOpen = true"
    />

    <TextInputDialog
      v-model="editOpen"
      title="Edit todo"
      :initial-text="todo.text"
      placeholder="New todo"
      @submit="onEditSubmit"
    />
    <ConfirmDialog
      v-model="deleteOpen"
      :message="`Are you sure want to delete &quot;${ todo.text }&quot;?`"
      @confirm="onDeleteConfirm"
    />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import type { ITodoItem } from '../interface'
import { useArticlesStore } from '../store/articles'
import TextInputDialog from './TextInputDialog.vue'
import ConfirmDialog from './ConfirmDialog.vue'

const props = defineProps<{
  articleId: string
  todo: ITodoItem
}>()

const store = useArticlesStore()

const editOpen = ref(false)
const deleteOpen = ref(false)

const onToggle = (value: boolean | null): void => {
  store.toggleTodo(props.articleId, props.todo.id, !!value)
}

const onEditSubmit = (text: string): void => {
  store.updateTodo(props.articleId, props.todo.id, text)
}

const onDeleteConfirm = (): void => {
  store.removeTodo(props.articleId, props.todo.id)
}
</script>

<style scoped>
.todo-text {
  word-break: break-word;
}
.todo-done {
  text-decoration: line-through;
  opacity: 0.6;
}
</style>
