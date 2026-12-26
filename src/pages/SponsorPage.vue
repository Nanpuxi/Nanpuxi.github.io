<script setup>
import SiteNav from '../components/SiteNav.vue'
import BackToTop from '../components/BackToTop.vue'

defineProps({ theme: { type: String, required: true } })
defineEmits(['toggle-theme'])
</script>

<template>
  <div class="page sponsor-page">
    <SiteNav :theme="theme" active="sponsor" @toggle-theme="$emit('toggle-theme')" />
    <main class="container sponsor-container">
      <h1 class="hero-title fade-in-up">☕ 请我喝杯奶茶</h1>
      <p class="hero-sub fade-in-up delay-1">你的支持是我更新的最大动力~</p>

      <div class="sponsor-grid fade-in-up delay-2">
        <div class="sponsor-card">
          <div class="sponsor-icon">💚</div>
          <div class="sponsor-card-title">微信支付</div>
          <div class="sponsor-card-desc">扫码用微信向我打赏</div>
          <div class="qrcode-placeholder"><img src="/wechat_qr.png" alt="微信收款码" /></div>
          <div class="sponsor-hint">长按/扫码即可转账</div>
        </div>
        <div class="sponsor-card">
          <div class="sponsor-icon">💙</div>
          <div class="sponsor-card-title">支付宝</div>
          <div class="sponsor-card-desc">扫码用支付宝向我打赏</div>
          <div class="qrcode-placeholder"><img src="/alipay_qr.png" alt="支付宝收款码" /></div>
          <div class="sponsor-hint">长按/扫码即可转账</div>
        </div>
      </div>

      <div class="afdian-section fade-in-up delay-3">
        <div class="afdian-icon">⚡</div>
        <div class="afdian-title">爱发电 · 月度赞助</div>
        <div class="afdian-desc">支持我持续产出内容，还能解锁专属福利~</div>
        <a href="https://www.ifdian.net/a/nanpuxi" target="_blank" rel="noopener" class="afdian-btn">⚡ 去爱发电赞助</a>
      </div>

      <div class="thanks-text fade-in-up delay-4">
        <p>你的支持是我创作最大的动力 <span class="heart">❤️</span></p>
      </div>
    </main>
    <footer class="footer">感谢支持</footer>
    <BackToTop />
  </div>
</template>
