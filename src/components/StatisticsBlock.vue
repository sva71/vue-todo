<template>
  <div class="stats-block pa-4">
    <div class="stats-row">
      <span>Articles: <strong>{{ statistics.totalArticles }}</strong></span>
      <span>Actions: <strong>{{ statistics.totalItems }}</strong></span>
      <span>Completed: <strong>{{ statistics.totalDone }}</strong> (<strong>{{ statistics.donePercent }}%</strong>)</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useArticlesStore } from '../store/articles'

const store = useArticlesStore()
const { statistics } = storeToRefs(store)
</script>

<style scoped>
.stats-block {
  display: flex;
  justify-content: center;
}
.stats-row {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 1.5rem;
  font-size: 1rem;
  text-align: center;
}
</style>
