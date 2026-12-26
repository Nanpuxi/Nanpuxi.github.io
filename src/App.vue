<script setup>
import { onMounted, ref } from 'vue'

const theme = ref('light')

function applyTheme(nextTheme) {
  theme.value = nextTheme
  document.documentElement.dataset.theme = nextTheme
  document.querySelector('meta[name="theme-color"]')?.setAttribute(
    'content',
    nextTheme === 'dark' ? '#15161a' : '#ffffff'
  )
}

function toggleTheme() {
  const nextTheme = theme.value === 'dark' ? 'light' : 'dark'
  applyTheme(nextTheme)
  localStorage.setItem('theme', nextTheme)
}

onMounted(() => {
  const saved = localStorage.getItem('theme')
  const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches
  applyTheme(saved || (systemDark ? 'dark' : 'light'))
})
</script>

<template>
  <RouterView :theme="theme" @toggle-theme="toggleTheme" />
</template>
