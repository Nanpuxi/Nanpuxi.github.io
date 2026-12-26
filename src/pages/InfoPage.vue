<script setup>
import SiteNav from '../components/SiteNav.vue'
import BackToTop from '../components/BackToTop.vue'

defineProps({
  theme: { type: String, required: true },
  page: { type: String, required: true }
})
defineEmits(['toggle-theme'])
</script>

<template>
  <div class="page info-page">
    <SiteNav :theme="theme" @toggle-theme="$emit('toggle-theme')" />
    <main class="container info-container">
      <template v-if="page === 'about'">
        <h1>关于本网站</h1>
        <p class="muted">南浦Xi · 个人项目站</p>
        <p>这个网站是一个个人小工具与资源库，主要放我自己做的东西：文件管理、地铁图、报站音频、小游戏和开发中的工具。</p>
        <h2>网站做什么</h2>
        <p>提供文件库、在线工具、轨道交通相关素材下载，以及我边学边做的各种小实验页面。</p>
        <h2>谁在维护</h2>
        <p>目前由我一个人维护，代码、内容、部署都在这个 GitHub 仓库里自己折腾。</p>
      </template>
      <template v-else-if="page === 'privacy'">
        <h1>隐私政策</h1>
        <p class="muted">最后更新：2026-11-06</p>
        <p>本网站（南浦Xi 文件库）是一个静态托管网站，以下说明我们如何处理你的信息。</p>
        <h2>1. 我们收集的信息</h2>
        <p>访问日志：托管服务（GitHub Pages / Cloudflare）可能记录你的 IP、访问时间、浏览器类型、请求页面。</p>
        <h2>2. 第三方服务</h2>
        <p>GitHub Pages / Cloudflare提供网站托管与访问；不主动出售、转卖你的个人信息。</p>
        <h2>3. Cookie 说明</h2>
        <p>主题偏好保存在浏览器本地存储中。</p>
        <h2>4. 联系</h2>
        <RouterLink to="/contact.html">联系页</RouterLink>
      </template>
      <template v-else>
        <h1>联系我</h1>
        <p class="muted">有问题、合作、删号、隐私相关都可以找我</p>
        <div class="card"><p>📮 邮箱：nanpuxi@qq.com</p><p>💬 也可以直接发邮件反馈问题</p></div>
      </template>
      <RouterLink class="back" to="/">← 返回首页</RouterLink>
    </main>
    <BackToTop />
  </div>
</template>
