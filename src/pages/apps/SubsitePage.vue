<script setup>
defineProps({
  title: { type: String, required: true },
  legacy: { type: String, required: true }
})
</script>

<template>
  <main class="subsite-shell">
    <header class="subsite-bar">
      <RouterLink to="/" class="subsite-back">← 返回主站</RouterLink>
      <h1>{{ title }}</h1>
    </header>
    <iframe class="subsite-frame" :src="legacy" :title="title" />
  </main>
</template>
