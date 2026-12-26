<script setup>
defineProps({
  title: { type: String, required: true },
  legacy: { type: String, required: true }
})
</script>

<template>
  <main class="subsite-shell">
    <iframe class="subsite-frame" :src="legacy" :title="title" />
  </main>
</template>
