<script setup>
import { updateLog } from '../data/updates'

const latestVersion = updateLog.list[0]?.version || ''

defineProps({
  theme: { type: String, required: true },
  active: { type: String, default: '' }
})

defineEmits(['toggle-theme'])
</script>

<template>
  <nav class="nav">
    <RouterLink to="/" class="nav-brand">{{ latestVersion }}</RouterLink>
    <div class="nav-links">
      <RouterLink v-if="active !== 'home'" to="/" class="nav-anchor">首页</RouterLink>
      <RouterLink v-else to="/#about" class="nav-anchor">关于我</RouterLink>
      <RouterLink to="/sponsor.html" class="nav-anchor" :class="{ active: active === 'sponsor' }">赞助</RouterLink>
      <button class="theme-toggle" type="button" title="切换深色/浅色模式" aria-label="切换主题" @click="$emit('toggle-theme')">
        <span v-if="theme === 'dark'" class="icon-sun">☀️</span>
        <span v-else class="icon-moon">🌙</span>
      </button>
    </div>
  </nav>
</template>
