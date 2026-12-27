<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'

defineProps({ theme: { type: String, default: 'light' } })
defineEmits(['toggle-theme'])

const images = [
  { src: '/legacy/sv/img/yuegangao.svg', title: '粤港澳大湾区', group: '现实', badge: '2026.7.1' },
  { src: '/legacy/sv/img/ningbo.svg', title: '宁波', group: '现实', badge: '2026.9.22' },
  { src: '/legacy/sv/img/20205.svg', title: '天津', group: '现实', badge: '2026.11.28' },
  { src: '/legacy/sv/img/15252.svg', title: '北京', group: '现实', badge: '2026.5.16' },
  { src: '/legacy/sv/img/15253.svg', title: '芜湖', group: '现实' },
  { src: '/legacy/sv/img/15254.svg', title: '台中', group: '现实' }
]

const currentGroup = ref('__all__')
const groups = computed(() => [...new Set(images.map(item => item.group).filter(Boolean))])
const view = computed(() => images.filter(item => currentGroup.value === '__all__' || item.group === currentGroup.value))

const lightboxOpen = ref(false)
const activeIndex = ref(0)
const activeItem = computed(() => view.value[activeIndex.value])
const scale = ref(1)
const translateX = ref(0)
const translateY = ref(0)
const toast = ref('')
const imageMeta = ref('')
let dragStart = null
let toastTimer = null

function openLightbox(index) {
  activeIndex.value = index
  resetTransform()
  lightboxOpen.value = true
  document.body.style.overflow = 'hidden'
}

function closeLightbox() {
  lightboxOpen.value = false
  document.body.style.overflow = ''
  resetTransform()
}

function step(delta) {
  if (!view.value.length) return
  activeIndex.value = (activeIndex.value + delta + view.value.length) % view.value.length
  resetTransform()
}

function resetTransform() {
  scale.value = 1
  translateX.value = 0
  translateY.value = 0
}

function zoom(factor) {
  scale.value = Math.min(8, Math.max(.1, scale.value * factor))
}

function onWheel(event) {
  event.preventEventDefault?.()
  event.preventDefault()
  zoom(event.deltaY < 0 ? 1.12 : .89)
}

function onPointerDown(event) {
  dragStart = { x: event.clientX - translateX.value, y: event.clientY - translateY.value }
  event.currentTarget.setPointerCapture?.(event.pointerId)
}

function onPointerMove(event) {
  if (!dragStart) return
  translateX.value = event.clientX - dragStart.x
  translateY.value = event.clientY - dragStart.y
}

function onPointerUp() {
  dragStart = null
}

function showToast(message) {
  toast.value = message
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => { toast.value = '' }, 2000)
}

async function copyLink() {
  if (!activeItem.value) return
  try {
    await navigator.clipboard.writeText(new URL(activeItem.value.src, location.href).href)
    showToast('已复制图片链接')
  } catch {
    showToast('复制失败，请手动复制')
  }
}

function onImageLoad(event) {
  imageMeta.value = `${event.target.naturalWidth} × ${event.target.naturalHeight} · ${activeIndex.value + 1} / ${view.value.length}`
}

function windowOpen(url) {
  if (url) window.open(url, '_blank', 'noopener')
}

function onKeydown(event) {
  if (!lightboxOpen.value) return
  if (event.key === 'Escape') closeLightbox()
  else if (event.key === 'ArrowLeft') step(-1)
  else if (event.key === 'ArrowRight') step(1)
  else if (event.key === '+' || event.key === '=') zoom(1.25)
  else if (event.key === '-' || event.key === '_') zoom(.8)
  else if (event.key.toLowerCase() === 'r') resetTransform()
}

onMounted(() => document.addEventListener('keydown', onKeydown))
onUnmounted(() => {
  document.removeEventListener('keydown', onKeydown)
  document.body.style.overflow = ''
})
</script>

<template>
  <main class="metro-gallery">
    <nav class="gallery-nav">
      <RouterLink to="/" class="gallery-brand">返回首页</RouterLink>
      <div class="gallery-nav-links">
        <a href="#about">关于</a>
        <button class="theme-toggle" type="button" title="切换主题" @click="$emit('toggle-theme')">
          {{ theme === 'dark' ? '☀️' : '🌙' }}
        </button>
      </div>
    </nav>

    <div class="gallery-container">
      <h1 class="gallery-title">地铁图查看器</h1>
      <p class="gallery-sub">点击查看大图</p>
      <div class="gallery-tags">
        <button class="gallery-tag" :class="{ active: currentGroup === '__all__' }" @click="currentGroup = '__all__'">全部</button>
        <button v-for="group in groups" :key="group" class="gallery-tag" :class="{ active: currentGroup === group }" @click="currentGroup = group">{{ group }}</button>
      </div>

      <section id="gallery">
        <p class="gallery-section-title">图库</p>
        <div class="gallery-grid">
          <button v-for="(item, index) in view" :key="item.src" class="gallery-card" type="button" @click="openLightbox(index)">
            <img class="gallery-thumb" :src="item.src" :alt="item.title" loading="lazy">
            <span class="gallery-card-header">
              <span>🖼️</span>
              <span class="gallery-card-title">{{ item.title }}</span>
              <span v-if="item.badge" class="gallery-badge">{{ item.badge }}</span>
            </span>
            <span class="gallery-card-desc">{{ item.src.split('/').pop() }}</span>
          </button>
        </div>
      </section>

      <section id="about">
        <p class="gallery-section-title">关于</p>
        <div class="gallery-about">
          <p>少管我</p>
          <p>如遇地铁图加载不出来，请尝试 Ctrl+F5 刷新页面</p>
        </div>
      </section>
    </div>

    <button v-show="lightboxOpen" class="gallery-back-top" type="button" @click="closeLightbox">×</button>
    <div v-if="lightboxOpen" class="gallery-lightbox" role="dialog" aria-modal="true">
      <div class="lb-bar">
        <span>{{ activeItem?.title }}</span>
        <span class="lb-meta">{{ imageMeta }}</span>
        <div class="lb-actions">
          <button type="button" title="复制图片链接" @click="copyLink">🔗</button>
          <button type="button" title="新标签打开原图" @click="windowOpen(activeItem?.src)">↗</button>
          <button type="button" @click="zoom(1.25)">+</button>
          <button type="button" @click="zoom(.8)">−</button>
          <button type="button" @click="resetTransform">R</button>
          <button type="button" @click="step(-1)">←</button>
          <button type="button" @click="step(1)">→</button>
          <button type="button" @click="closeLightbox">✕</button>
        </div>
      </div>
      <div class="lb-stage" @wheel="onWheel" @pointerdown="onPointerDown" @pointermove="onPointerMove" @pointerup="onPointerUp" @pointerleave="onPointerUp" @click.self="closeLightbox">
        <img :src="activeItem?.src" :alt="activeItem?.title" :style="{ transform: `translate(${translateX}px, ${translateY}px) scale(${scale})` }" draggable="false" @load="onImageLoad">
      </div>
      <div class="lb-tip">滚轮缩放 · 拖拽平移 · Esc 关闭</div>
    </div>
    <div class="gallery-toast" :class="{ show: toast }">{{ toast }}</div>
  </main>
</template>

<style scoped>
.metro-gallery { min-height: 100vh; color: var(--text); }
.gallery-nav { max-width: 960px; margin: 0 auto; padding: 20px 48px; display: flex; justify-content: space-between; align-items: center; }
.gallery-brand { color: var(--text); font-size: 18px; font-weight: 800; text-decoration: none; }
.gallery-nav-links { display: flex; align-items: center; gap: 16px; }
.gallery-nav-links a { color: var(--text); font-size: 14px; font-weight: 700; text-decoration: none; }
.gallery-container { max-width: 960px; margin: 0 auto; padding: 80px 24px 60px; text-align: center; }
.gallery-title { margin-bottom: 12px; font-size: 42px; }
.gallery-sub { margin-bottom: 28px; color: var(--text-mute); font-size: 16px; }
.gallery-tags { display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; margin-bottom: 64px; }
.gallery-tag { padding: 6px 16px; border: 0; border-radius: 20px; background: var(--tag-bg); color: var(--text-soft); cursor: pointer; }
.gallery-tag.active { background: var(--text); color: var(--bg); }
.gallery-section-title { margin-bottom: 20px; color: var(--text-faint); font-size: 13px; font-weight: 700; letter-spacing: 2px; text-align: left; text-transform: uppercase; }
.gallery-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 14px; margin-bottom: 56px; }
.gallery-card { width: 100%; padding: 12px; border: 1px solid var(--card-border); border-radius: 12px; background: var(--card-bg); color: inherit; font-family: inherit; text-align: left; cursor: pointer; transition: .25s ease; }
.gallery-card:hover { transform: translateY(-4px); border-color: var(--card-border-hover); box-shadow: 0 10px 30px rgba(0,0,0,.12); }
.gallery-thumb { width: 100%; aspect-ratio: 4/3; display: block; object-fit: cover; border-radius: 8px; background: var(--tag-bg); }
.gallery-card-header { display: flex; align-items: center; gap: 8px; margin: 10px 2px 2px; }
.gallery-card-title { font-size: 14px; font-weight: 700; }
.gallery-badge { margin-left: auto; color: var(--text-faint); font-size: 11px; }
.gallery-card-desc { display: block; margin: 2px 2px 0; color: var(--text-mute); font-size: 12px; }
.gallery-about { color: var(--text-soft); text-align: left; }
.gallery-lightbox { position: fixed; inset: 0; z-index: 1000; display: flex; flex-direction: column; background: rgba(0,0,0,.92); color: #fff; }
.lb-bar { min-height: 44px; display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 12px; padding: 6px 12px; background: #111; font-size: 13px; }
.lb-meta { color: #aaa; }
.lb-actions { justify-self: end; display: flex; gap: 4px; }
.lb-actions button { min-width: 34px; height: 34px; border: 1px solid #333; border-radius: 6px; background: #222; color: #fff; cursor: pointer; }
.lb-stage { position: relative; flex: 1; display: flex; align-items: center; justify-content: center; overflow: hidden; touch-action: none; cursor: grab; }
.lb-stage img { max-width: 92%; max-height: 92%; object-fit: contain; transform-origin: 0 0; transition: transform .1s ease; user-select: none; }
.lb-tip { position: absolute; right: 12px; bottom: 12px; padding: 4px 8px; border-radius: 6px; background: rgba(0,0,0,.55); color: #aaa; font-size: 11px; }
.gallery-toast { position: fixed; left: 50%; bottom: 40px; z-index: 1001; padding: 10px 22px; border-radius: 8px; background: #333; color: #fff; opacity: 0; transform: translate(-50%,20px); transition: .25s; }
.gallery-toast.show { opacity: 1; transform: translate(-50%,0); }
.gallery-back-top { display: none; }
@media (max-width: 700px) { .gallery-nav { padding-inline: 20px; } .gallery-container { padding-inline: 16px; } .lb-bar { grid-template-columns: 1fr; } .lb-meta { display: none; } .lb-actions { justify-self: start; flex-wrap: wrap; } }
</style>
