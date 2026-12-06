<script setup>
import { onMounted, ref } from 'vue';
import InvocationForm from '../components/InvocationForm.vue'
import { useRouter } from 'vue-router'
import { useBestiaryStore } from '../components/UseBestiary.vue'

const router = useRouter()
const bestiary = useBestiaryStore()

const submitting = ref(false)

async function invokeCreature(creature) {
  if (submitting.value) return
    submitting.value = true

  try {
    if (bestiary.add(creature) !== null) {
      await router.push({ name: 'bestiary' })
    }
  } finally {
    submitting.value = false
  }
}

onMounted(() => {
  document.title = 'Invocation - Le Bestiaire du Lac Noir'
})
</script>

<template>
  <section id="invocation" class="mx-auto max-w-xl">
    <h1 class="poster-title mb-8 font-title text-4xl text-ocre">Invoquer une créature</h1>
    <InvocationForm
    :submitting="submitting"
    @invoke="invokeCreature"
    />
  </section>
</template>
