<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import SiteNav from '../components/SiteNav.vue'
import SiteFooter from '../components/SiteFooter.vue'
import BackToTop from '../components/BackToTop.vue'
import { updateLog } from '../data/updates'

defineProps({ theme: { type: String, required: true } })
defineEmits(['toggle-theme'])

const dialog = ref(null)
const toast = ref('')
const showToast = ref(false)
const expanded = ref(false)

const projects = [
  { icon: '🔗', title: 'AARC', desc: '帮Au宣传', href: 'https://aarc.jowei19.com', external: true },
  { icon: '📁', title: '文件库', desc: '要用VPN不然很卡', disabled: true, badges: ['NEW', '已关闭'] },
  { icon: '🎵', title: '南浦RMP', desc: '暂时没会员', href: 'https://rmp.nanpuxi.top', external: true, badges: ['好用'] }
]

const tools = [
  { icon: '🗺️', title: '地名生成器-原版', desc: '作者：南京精灵的灵芝', href: 'http://static.wiki.jowei19.com/upload/fjjr1ksp.html', external: true, badges: ['好用'] },
  { icon: '🗺️', title: '地名生成器-改编', desc: '作者：南京精灵的灵芝，南浦Xi', href: '/apps/place', badges: ['好用'] },
  { icon: '🧮', title: '算钱工具箱', desc: '房贷月供、个税年终奖、汇率换算、折扣比价、单位换算', href: '/apps/tools', badges: ['6 合 1'] },
  { icon: '🚇', title: '地铁图查看器', desc: '彳亍', href: '/apps/sv', badges: ['只能看'] }
]

const communities = [
  { icon: '👥', title: 'van-豆射手的粉丝交流群', desc: 'QQ群 · 695369973', copy: '695369973', hint: '点击复制群号' },
  { icon: '👥', title: '南浦Xi的粉丝交流群', desc: 'QQ群 · 487819503', copy: '487819503', hint: '点击复制群号' },
  { icon: '📡', title: 'QQ频道', desc: '豌豆的QQ频道，欢迎加入讨论', copy: 'pd60907944', hint: '点击复制频道名' }
]

let toastTimer

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text)
    toast.value = `已复制：${text}`
  } catch {
    toast.value = '复制失败，请手动复制'
  }
  showToast.value = true
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => { showToast.value = false }, 2000)
}

onMounted(() => dialog.value?.showModal())
onBeforeUnmount(() => clearTimeout(toastTimer))
</script>

<template>
  <div class="page">
    <dialog ref="dialog" id="birthdayDialog" aria-labelledby="birthdayDialogTitle">
      <span class="birthday-dialog-icon" aria-hidden="true">🎂</span>
      <h2 id="birthdayDialogTitle">up做网站也很辛苦，赞助一下吧</h2>
      <div class="birthday-dialog-actions">
        <button type="button" @click="dialog.close()">下次一定</button>
        <RouterLink to="/sponsor.html">去赞助</RouterLink>
      </div>
    </dialog>

    <SiteNav :theme="theme" active="home" @toggle-theme="$emit('toggle-theme')" />

    <main class="container">
      <h1 class="hero-title">南浦Xi</h1>
      <p class="hero-sub">欢迎来到我的主页</p>

      <div class="tags">
        <span v-for="tag in ['3C成员', '小up主', '平浪风云成员', '讲题博主']" :key="tag" class="tag">{{ tag }}</span>
      </div>

      <section id="projects" class="section">
        <p class="section-title">项目</p>
        <div class="card-grid">
          <component
            :is="item.disabled ? 'div' : 'a'"
            v-for="item in projects"
            :key="item.title"
            :href="item.disabled ? undefined : item.href"
            :target="item.external ? '_blank' : undefined"
            :rel="item.external ? 'noopener' : undefined"
            class="card"
            :class="{ 'card-disabled': item.disabled }"
            :aria-disabled="item.disabled ? 'true' : undefined"
          >
            <div class="card-header">
              <span class="card-icon">{{ item.icon }}</span>
              <span class="card-title">{{ item.title }}</span>
              <span v-for="badge in item.badges" :key="badge" class="card-badge" :class="{ 'card-badge-new': badge === 'NEW' }">{{ badge }}</span>
            </div>
            <p class="card-desc">{{ item.desc }}</p>
          </component>
        </div>
      </section>

      <section id="tools" class="section">
        <p class="section-title">工具</p>
        <div class="card-grid">
          <component
            :is="item.external ? 'a' : 'a'"
            v-for="item in tools"
            :key="item.title"
            :href="item.href"
            :target="item.external ? '_blank' : undefined"
            :rel="item.external ? 'noopener' : undefined"
            class="card"
          >
            <div class="card-header">
              <span class="card-icon">{{ item.icon }}</span>
              <span class="card-title">{{ item.title }}</span>
              <span v-for="badge in item.badges" :key="badge" class="card-badge">{{ badge }}</span>
            </div>
            <p class="card-desc">{{ item.desc }}</p>
          </component>
        </div>
      </section>

      <section class="section">
        <p class="section-title">小游戏</p>
        <div class="card-grid">
          <a href="/apps/2048" class="card">
            <div class="card-header"><span class="card-icon">🎮</span><span class="card-title">2048</span></div>
            <p class="card-desc">经典的数字拼图游戏</p>
          </a>
        </div>
      </section>

      <section class="section">
        <p class="section-title">我加入的世界观</p>
        <div class="card-grid">
          <a href="http://dontsan.whjmctshb.com/#/u/Nanpuxi" target="_blank" rel="noopener" class="card">
            <div class="card-header"><span class="card-icon">东</span><span class="card-title">我的东璨主页</span><span class="card-badge card-badge-new">啦啦啦</span></div>
            <p class="card-desc">lakuku</p>
          </a>
          <a href="https://www.tharmcthay.com/#/u/%E5%8D%97%E6%B5%A6Xi" target="_blank" rel="noopener" class="card">
            <div class="card-header"><span class="card-icon">3C</span><span class="card-title">我的3C主页</span><span class="card-badge card-badge-new">喵喵喵</span></div>
            <p class="card-desc">latutu</p>
          </a>
        </div>
      </section>

      <section id="updates" class="section">
        <p class="section-title">更新日志</p>
        <div class="update-log">
          <div class="update-header">
            <div class="update-title">🔧 最近更新</div>
            <a href="https://github.com/Nanpuxi/Nanpuxi.github.io/deployments/github-pages" target="_blank" rel="noopener noreferrer" class="view-all-link">查看全部</a>
          </div>
          <div class="update-alert">{{ updateLog.alert }}</div>
          <ul class="update-list">
            <li v-for="(item, index) in updateLog.list" v-show="expanded || index < 3" :key="item.version" class="update-item active">
              <div class="item-head"><span>{{ item.author }}</span><span class="item-version">{{ item.version }}</span><span>·</span><span class="item-date">{{ item.date }}</span></div>
              <div class="item-content">{{ item.content }}</div>
            </li>
          </ul>
          <button v-if="updateLog.list.length > 3" type="button" class="update-footer" @click="expanded = !expanded">
            {{ expanded ? '收起 ▲' : '查看全部 ▼' }}
          </button>
        </div>
      </section>

      <section id="community" class="section">
        <p class="section-title">社群</p>
        <p class="section-tip">点击卡片即可复制群号 / 频道号</p>
        <div class="card-grid">
          <button v-for="item in communities" :key="item.title" type="button" class="card copy-card" @click="copyText(item.copy)">
            <div class="card-header"><span class="card-icon">{{ item.icon }}</span><span class="card-title">{{ item.title }}</span></div>
            <p class="card-desc">{{ item.desc }}</p>
            <p class="copy-hint">{{ item.hint }}</p>
          </button>
        </div>
      </section>

      <section id="about" class="section">
        <p class="section-title">关于我</p>
        <div class="about-text">
          <p>我是南浦Xi喵，一个喜欢轨道交通、架空世界设定的小up主，不定期更新视频喵 🎬</p>
          <p>想破500粉！欢迎关注我~</p>
        </div>
      </section>
    </main>

    <SiteFooter />
    <BackToTop />
    <div class="toast" :class="{ show: showToast }">{{ toast }}</div>
  </div>
</template>
