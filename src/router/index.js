import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '../pages/HomePage.vue'
import SponsorPage from '../pages/SponsorPage.vue'
import AdvertisingPage from '../pages/AdvertisingPage.vue'
import InfoPage from '../pages/InfoPage.vue'
import Game2048Page from '../pages/apps/Game2048Page.vue'
import CalculatorPage from '../pages/apps/CalculatorPage.vue'
import SubsitePage from '../pages/apps/SubsitePage.vue'

const routes = [
  { path: '/', name: 'home', component: HomePage },
  { path: '/sponsor.html', name: 'sponsor', component: SponsorPage },
  { path: '/advertising.html', name: 'advertising', component: AdvertisingPage },
  { path: '/about.html', name: 'about', component: InfoPage, props: { page: 'about' } },
  { path: '/privacy.html', name: 'privacy', component: InfoPage, props: { page: 'privacy' } },
  { path: '/contact.html', name: 'contact', component: InfoPage, props: { page: 'contact' } },
  { path: '/apps/2048', name: 'app-2048', component: Game2048Page },
  { path: '/apps/calculator', name: 'app-calculator', component: CalculatorPage },
  { path: '/apps/tools', name: 'app-tools', component: SubsitePage, props: { title: '算钱工具箱', legacy: '/legacy/tools/index.html' } },
  { path: '/apps/sv', name: 'app-sv', component: SubsitePage, props: { title: '地铁图查看器', legacy: '/legacy/sv/index.html' } },
  { path: '/apps/place', name: 'app-place', component: SubsitePage, props: { title: '地名生成器', legacy: '/legacy/place/index.html' } },
  { path: '/apps/metromap', name: 'app-metromap', component: SubsitePage, props: { title: '下载中心', legacy: '/legacy/metromap/index.html' } },
  { path: '/apps/ningzhou', name: 'app-ningzhou', component: SubsitePage, props: { title: '宁州地铁线路图', legacy: '/legacy/ningzhou/index.html' } },
  { path: '/apps/yifeiqi', name: 'app-yifeiqi', component: SubsitePage, props: { title: '架空地铁站名生成器', legacy: '/legacy/yifeiqi/metro.html' } },
  { path: '/apps/ho', name: 'app-ho', component: SubsitePage, props: { title: '网站开发中', legacy: '/legacy/ho/index.html' } },
  { path: '/:pathMatch(.*)*', redirect: '/' }
]

export default createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to) {
    if (to.hash) return { el: to.hash, behavior: 'smooth' }
    return { top: 0 }
  }
})
