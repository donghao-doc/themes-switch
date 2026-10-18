import { createRouter, createWebHistory } from 'vue-router'
import { routes } from './routes'

/** 应用路由实例，使用部署基础路径创建浏览器历史记录 */
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export default router
