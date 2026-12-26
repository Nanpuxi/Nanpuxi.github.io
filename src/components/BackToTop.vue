<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'

const visible = ref(false)

function update() {
  visible.value = window.scrollY > 30
}

function scrollTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

onMounted(() => {
  window.addEventListener('scroll', update, { passive: true })
  update()
})

onBeforeUnmount(() => window.removeEventListener('scroll', update))
</script>

<template>
  <button id="backToTop" :class="{ visible }" title="回到顶部" type="button" @click="scrollTop">
    ↑
  </button>
</template>
