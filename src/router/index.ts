import { createRouter, createWebHistory } from 'vue-router'
import { routes } from './routes'
import { currentBrand } from '../features/brand/session'

/** 应用路由实例，使用部署基础路径创建浏览器历史记录 */
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

// 演示登录仅在当前标签页记录品牌身份，不承担真实鉴权
router.beforeEach((to) => {
  if (to.name === 'home' && !currentBrand.value) {
    return { name: 'login' }
  }
})

export default router
