<template>
  <v-app>
    <v-main>
      <v-container
        class="py-8"
        max-width="900"
      >
        <h1 class="text-h4 text-center font-weight-bold mb-6">
          My articles and actions
        </h1>

        <div class="d-flex justify-space-between align-center mb-4">
          <v-btn
            color="primary"
            variant="flat"
            prepend-icon="mdi-plus"
            @click="createOpen = true"
          >
            Create Article
          </v-btn>
          <v-btn
            variant="outlined"
            prepend-icon="mdi-restore"
            @click="restoreOpen = true"
          >
            Restore to defaults
          </v-btn>
        </div>

        <StatisticsBlock class="mb-6" />

        <v-expansion-panels
          v-if="articles.length > 0"
          multiple
          variant="accordion"
        >
          <ArticleCard
            v-for="a in articles"
            :key="a.id"
            :article="a"
          />
        </v-expansion-panels>
        <v-card
          v-else
          variant="outlined"
          class="pa-6 text-center text-medium-emphasis"
        >
          No articles yet. Click "Create Article" to add one.
        </v-card>

        <TextInputDialog
          v-model="createOpen"
          title="Create article"
          placeholder="New Article"
          ok-label="Create"
          @submit="onCreate"
        />
        <ConfirmDialog
          v-model="restoreOpen"
          message="Restore articles to defaults? Your current changes will be lost."
          confirm-label="Restore"
          confirm-color="primary"
          @confirm="onRestore"
        />
      </v-container>
    </v-main>
  </v-app>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useArticlesStore } from './store/articles'
import StatisticsBlock from './components/StatisticsBlock.vue'
import ArticleCard from './components/ArticleCard.vue'
import TextInputDialog from './components/TextInputDialog.vue'
import ConfirmDialog from './components/ConfirmDialog.vue'

const store = useArticlesStore()
const { articles } = storeToRefs(store)

const createOpen = ref(false)
const restoreOpen = ref(false)

const onCreate = (title: string): void => {
  store.addArticle(title)
}

const onRestore = (): void => {
  store.restoreDefaults()
}
</script>
