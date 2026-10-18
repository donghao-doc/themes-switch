<script setup lang="ts">
import { RouterView } from 'vue-router'

/** 应用根组件，承载当前路由对应的页面 */
defineOptions({ name: 'App' })
</script>

<template>
  <RouterView />
</template>
