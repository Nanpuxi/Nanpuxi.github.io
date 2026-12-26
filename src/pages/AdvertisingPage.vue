<script setup>
import { onBeforeUnmount, ref } from 'vue'
import SiteNav from '../components/SiteNav.vue'
import SiteFooter from '../components/SiteFooter.vue'
import BackToTop from '../components/BackToTop.vue'

defineProps({ theme: { type: String, required: true } })
defineEmits(['toggle-theme'])

const copyFeedback = ref('')
let copyFeedbackTimer

async function copyEmail() {
  try {
    await navigator.clipboard.writeText('nanpuxi@qq.com')
    copyFeedback.value = '邮箱已复制'
  } catch {
    copyFeedback.value = '复制失败，请手动复制邮箱'
  }

  clearTimeout(copyFeedbackTimer)
  copyFeedbackTimer = setTimeout(() => { copyFeedback.value = '' }, 2000)
}

onBeforeUnmount(() => clearTimeout(copyFeedbackTimer))

const formats = [
  {
    icon: '🖥️',
    title: '网站展示',
    description: '在个人网站展示品牌、项目或相关链接。',
    detail: '位置与展示周期沟通确定'
  },
  {
    icon: '🎬',
    title: '内容推广',
    description: '结合内容主题，讨论适合的介绍或推广形式。',
    detail: '内容形式与发布时间沟通确定'
  },
  {
    icon: '✨',
    title: '定制合作',
    description: '有其他宣传需求，也欢迎说明目标与想法。',
    detail: '根据合作内容单独评估'
  }
]
</script>

<template>
  <div class="page advertising-page">
    <SiteNav :theme="theme" active="advertising" @toggle-theme="$emit('toggle-theme')" />

    <main class="container advertising-container">
      <header class="advertising-hero fade-in-up">
        <span class="advertising-eyebrow">ADVERTISING & PARTNERSHIPS</span>
        <h1 class="hero-title">广告合作</h1>
        <p class="hero-sub">现在有0元免费套餐，欢迎咨询。</p>
      </header>

      <section class="advertising-price fade-in-up delay-1" aria-labelledby="price-title">
        <div class="advertising-price-mark" aria-hidden="true">￥</div>
        <div>
          <p class="advertising-kicker">合作报价</p>
          <h2 id="price-title">按需求报价</h2>
          <p>目前没有统一价目表。确认展示位置、合作形式与周期后，我会回复具体方案和费用。</p>
        </div>
      </section>

      <section class="advertising-section fade-in-up delay-2" aria-labelledby="formats-title">
        <div class="advertising-section-heading">
          <p class="advertising-kicker">合作形式</p>
          <h2 id="formats-title">可以这样合作</h2>
        </div>
        <div class="advertising-formats">
          <article v-for="format in formats" :key="format.title" class="advertising-card">
            <span class="advertising-card-icon" aria-hidden="true">{{ format.icon }}</span>
            <h3>{{ format.title }}</h3>
            <p>{{ format.description }}</p>
            <div class="advertising-card-price">价格私聊</div>
            <span class="advertising-card-detail">{{ format.detail }}</span>
          </article>
        </div>
      </section>

      <section class="advertising-section advertising-details fade-in-up delay-3" aria-labelledby="details-title">
        <div>
          <p class="advertising-kicker">报价参考</p>
          <h2 id="details-title">费用会根据这些信息确定</h2>
        </div>
        <ul class="advertising-factors">
          <li><span>01</span><div><strong>展示位置</strong><p>希望出现在哪个页面或内容中。</p></div></li>
          <li><span>02</span><div><strong>合作周期</strong><p>展示时长、发布时间或合作次数。</p></div></li>
          <li><span>03</span><div><strong>素材与形式</strong><p>是否需要文案、图片制作或内容定制。</p></div></li>
        </ul>
      </section>

      <section class="advertising-contact fade-in-up delay-4" aria-labelledby="contact-title">
        <div>
          <p class="advertising-kicker">CONTACT</p>
          <h2 id="contact-title">有兴趣？发邮件聊聊</h2>
          <p>简单介绍你的项目、期望的合作方式和时间，我会尽快回复。</p>
        </div>
        <div class="advertising-copy">
          <button class="advertising-contact-button" type="button" aria-label="复制邮箱地址" @click="copyEmail">
            📋 nanpuxi@qq.com
          </button>
          <span class="advertising-copy-status" role="status" aria-live="polite">{{ copyFeedback }}</span>
        </div>
      </section>

      <p class="advertising-note">合作内容需提前沟通确认；具体形式、排期与费用以双方最终约定为准。</p>
    </main>

    <SiteFooter />
    <BackToTop />
  </div>
</template>
