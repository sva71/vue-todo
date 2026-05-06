<template>
  <v-dialog
    :model-value="modelValue"
    max-width="420"
    @update:model-value="emit('update:modelValue', $event)"
  >
    <v-card>
      <v-card-title>{{ title }}</v-card-title>
      <v-card-text>
        <v-text-field
          v-model="text"
          :placeholder="placeholder"
          autofocus
          variant="outlined"
          density="comfortable"
          hide-details
          @keydown.enter="submit"
        />
      </v-card-text>
      <v-card-actions>
        <v-spacer />
        <v-btn
          variant="text"
          @click="close"
        >
          Cancel
        </v-btn>
        <v-btn
          color="primary"
          variant="flat"
          :disabled="!text.trim()"
          @click="submit"
        >
          {{ okLabel }}
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'

interface Props {
  modelValue: boolean
  title: string
  initialText?: string
  placeholder?: string
  okLabel?: string
}

const props = withDefaults(defineProps<Props>(), {
  initialText: '',
  placeholder: '',
  okLabel: 'Ok'
})

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  submit: [text: string]
}>()

const text = ref(props.initialText)

watch(
  () => props.modelValue,
  (open) => {
    if (open) text.value = props.initialText
  }
)

const close = (): void => emit('update:modelValue', false)

const submit = (): void => {
  const trimmed = text.value.trim()
  if (!trimmed) return
  emit('submit', trimmed)
  close()
}
</script>
