<template>
  <div class="typing-wrapper">
    <span>{{ displayedText }}</span>
    <span class="cursor">|</span>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const props = defineProps({
  lines: {
    type: Array,
    default: () => [
      '喵喵喵',
      '勇闯无人区',
      '欢迎来到我的主页',
      '打广告可以找我',
      '什么免费付费套餐都有',
      '详细可以咨询我',
      '邮箱：nanpuxi@qq.com'
    ]
  },
  typeSpeed: { type: Number, default: 100 },
  deleteSpeed: { type: Number, default: 45 },
  pauseTime: { type: Number, default: 1500 }
})

const displayedText = ref('')
let lineIndex = 0
let charIndex = 0
let isDeleting = false
let timer = null

function tick() {
  const current = props.lines[lineIndex] || ''

  if (!isDeleting) {
    charIndex++
    displayedText.value = current.slice(0, charIndex)

    if (charIndex >= current.length) {
      isDeleting = true
      timer = setTimeout(tick, props.pauseTime)
      return
    }
  } else {
    charIndex--
    displayedText.value = current.slice(0, charIndex)

    if (charIndex <= 0) {
      isDeleting = false
      lineIndex = (lineIndex + 1) % props.lines.length
      timer = setTimeout(tick, 300)
      return
    }
  }

  timer = setTimeout(tick, isDeleting ? props.deleteSpeed : props.typeSpeed)
}

onMounted(() => {
  tick()
})

onUnmounted(() => {
  clearTimeout(timer)
})
</script>

<style scoped>
.typing-wrapper {
  display: inline-flex;
  align-items: center;
  min-height: 1.5em;
  font-size: inherit;
  color: inherit;
}

.cursor {
  margin-left: 2px;
  font-weight: 300;
  animation: blink 0.9s steps(1) infinite;
}

@keyframes blink {
  50% {
    opacity: 0;
  }
}
</style>