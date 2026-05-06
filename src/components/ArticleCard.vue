<template>
  <v-expansion-panel>
    <v-expansion-panel-title>
      <template #default>
        <div class="d-flex align-center w-100">
          <span class="article-title flex-grow-1 text-body-1 font-weight-medium">{{ article.title }}</span>
          <v-btn
            icon="mdi-pencil"
            size="small"
            variant="text"
            aria-label="Edit article"
            @click.stop="editOpen = true"
            @mousedown.stop
            @keydown.stop
          />
          <v-btn
            icon="mdi-trash-can-outline"
            size="small"
            variant="text"
            color="error"
            class="mr-2"
            aria-label="Delete article"
            @click.stop="deleteOpen = true"
            @mousedown.stop
            @keydown.stop
          />
        </div>
      </template>
    </v-expansion-panel-title>
    <v-expansion-panel-text>
      <div
        class="d-flex align-center mb-3"
        @click="stop"
      >
        <v-text-field
          v-model="newTodo"
          placeholder="New todo"
          variant="outlined"
          density="compact"
          hide-details
          class="flex-grow-1 mr-2"
          @keydown.enter="addTodo"
        />
        <v-btn
          icon="mdi-plus"
          color="primary"
          variant="flat"
          aria-label="Add todo"
          :disabled="!newTodo.trim()"
          @click="addTodo"
        />
      </div>
      <div
        v-if="article.list.length === 0"
        class="text-medium-emphasis text-body-2"
      >
        No actions yet.
      </div>
      <TodoItem
        v-for="todo in article.list"
        :key="todo.id"
        :article-id="article.id"
        :todo="todo"
      />
    </v-expansion-panel-text>

    <TextInputDialog
      v-model="editOpen"
      title="Edit article"
      :initial-text="article.title"
      placeholder="Article title"
      @submit="onEditSubmit"
    />
    <ConfirmDialog
      v-model="deleteOpen"
      :message="`Are you sure want to delete &quot;${ article.title }&quot;?`"
      @confirm="onDeleteConfirm"
    />
  </v-expansion-panel>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import type { IArticleItem } from '../interface'
import { useArticlesStore } from '../store/articles'
import TodoItem from './TodoItem.vue'
import TextInputDialog from './TextInputDialog.vue'
import ConfirmDialog from './ConfirmDialog.vue'

const props = defineProps<{
  article: IArticleItem
}>()

const store = useArticlesStore()

const newTodo = ref('')
const editOpen = ref(false)
const deleteOpen = ref(false)

const addTodo = (): void => {
  const text = newTodo.value.trim()
  if (!text) return
  store.addTodo(props.article.id, text)
  newTodo.value = ''
}

const onEditSubmit = (title: string): void => {
  store.updateArticle(props.article.id, title)
}

const onDeleteConfirm = (): void => {
  store.removeArticle(props.article.id)
}

const stop = (e: Event): void => {
  e.stopPropagation()
}
</script>

<style scoped>
.article-title {
  text-align: left;
}
</style>
