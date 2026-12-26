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
        <p>这个网站是一个个人小工具与资源展示站，主要提供在线工具、地铁图与报站音频等素材、小游戏和开发中的小实验。</p>
        <h2>网站做什么</h2>
        <p>提供在线工具、轨道交通相关素材展示与下载，以及我边学边做的各种小实验页面。</p>
        <h2>谁在维护</h2>
        <p>目前由我一个人维护。代码托管在 GitHub，网站通过 GitHub Pages 和/或 Netlify 等静态托管服务发布，页面功能由浏览器端运行。</p>
      </template>
      <template v-else-if="page === 'privacy'">
        <h1>隐私政策</h1>
        <p class="muted">最后更新：2026-12-26</p>
        <p>本站是由我个人维护的纯前端静态网站，没有自建后端、账号系统或用户数据库。页面功能主要在你的浏览器中运行。</p>
        <h2>1. 你输入的信息</h2>
        <p>本站不会主动收集或上传你在计算器、小游戏及其他页面输入的内容。需要联网获取汇率时，浏览器会向公开汇率服务发送请求；该服务可能按其自身政策处理请求信息。</p>
        <h2>2. 托管与访问日志</h2>
        <p>网站代码托管在 GitHub，并通过 GitHub Pages 和/或 Netlify 等静态托管服务发布。托管服务可能为提供服务和保障安全而处理 IP 地址、访问时间、浏览器信息及请求的页面地址等日志；具体处理方式以相应服务商的隐私政策为准，我无法控制其日志处理。</p>
        <h2>3. 浏览器本地存储与更新检查</h2>
        <p>本站会在你的浏览器本地保存少量偏好或游戏数据，例如主题设置、2048 最高分和工具箱主题，不会因此上传到本站服务器。网站还会定期请求本站的版本文件，以检查是否有更新。</p>
        <h2>4. 第三方链接与 Cookie</h2>
        <p>本站包含指向第三方网站和服务的链接；打开后，其数据处理受各自隐私政策约束。本站自身不主动设置用于广告或跨站追踪的 Cookie；托管服务或第三方服务可能使用其自身的 Cookie 或类似技术。</p>
        <p>你可以通过浏览器设置清除本站的本地存储数据。清除后，已保存的主题偏好和游戏最高分也会一并移除。</p>
        <h2>5. 联系</h2>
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
