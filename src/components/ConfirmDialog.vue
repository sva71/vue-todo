<template>
  <v-dialog
    :model-value="modelValue"
    max-width="440"
    @update:model-value="emit('update:modelValue', $event)"
  >
    <v-card>
      <v-card-text class="text-body-1 pt-6">
        {{ message }}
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
          :color="confirmColor"
          variant="flat"
          @click="confirm"
        >
          {{ confirmLabel }}
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script setup lang="ts">
interface Props {
  modelValue: boolean
  message: string
  confirmLabel?: string
  confirmColor?: string
}

withDefaults(defineProps<Props>(), {
  confirmLabel: 'Delete',
  confirmColor: 'error'
})

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  confirm: []
}>()

const close = (): void => emit('update:modelValue', false)

const confirm = (): void => {
  emit('confirm')
  close()
}
</script>
