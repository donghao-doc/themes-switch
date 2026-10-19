<script setup lang="ts">
import { watchEffect } from 'vue'
import { RouterView } from 'vue-router'
import { ElConfigProvider } from 'element-plus'
import zhCn from 'element-plus/es/locale/lang/zh-cn'
import { currentBrand } from './features/brand/session'

/** 应用根组件，承载当前路由对应的页面 */
defineOptions({ name: 'App' })

// 在页面渲染前同步品牌主题，未登录时使用组件库默认蓝色主题
watchEffect(() => {
  document.documentElement.dataset.theme = currentBrand.value?.id ?? 'default'
})
</script>

<template>
  <ElConfigProvider :locale="zhCn">
    <RouterView />
  </ElConfigProvider>
</template>
