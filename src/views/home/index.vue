<script setup lang="ts">
import { computed, shallowRef, watch } from 'vue'
import { useRouter } from 'vue-router'
import {
  ElButton,
  ElInput,
  ElOption,
  ElPagination,
  ElProgress,
  ElSelect,
  ElTable,
  ElTableColumn,
  ElTag,
} from 'element-plus'
import { currentBrand, logoutBrand } from '../../features/brand/session'
import { projects } from './data'
import type { Project } from './data'

/** 展示当前品牌、普通文案与少量 Element Plus 组件 */
defineOptions({ name: 'HomePage' })

const router = useRouter()
const keyword = shallowRef('')
const selectedStatus = shallowRef<'all' | 'active' | 'completed'>('all')
const currentPage = shallowRef(1)
const pageSize = 5
const filteredProjects = computed(() => {
  const search = keyword.value.trim()
  return projects.filter((project) => {
    const matchesKeyword = project.name.includes(search)
    const matchesStatus = selectedStatus.value === 'all'
      || (selectedStatus.value === 'completed' ? project.progress === 100 : project.progress < 100)
    return matchesKeyword && matchesStatus
  })
})
const paginatedProjects = computed(() => {
  const start = (currentPage.value - 1) * pageSize
  return filteredProjects.value.slice(start, start + pageSize)
})

// 筛选条件改变后回到第一页，避免停留在不存在的页码
watch([keyword, selectedStatus], () => {
  currentPage.value = 1
})

/** 清除模拟登录身份并返回登录页 */
function handleLogout(): void {
  logoutBrand()
  void router.replace({ name: 'login' })
}
</script>

<template>
  <main class="home-page">
    <header class="home-header">
      <h1>{{ currentBrand?.name }}</h1>
      <ElButton @click="handleLogout">退出登录</ElButton>
    </header>

    <section class="home-intro" aria-labelledby="welcome-title">
      <h2 id="welcome-title">欢迎使用品牌工作台</h2>
      <p>这里展示普通文案与 Element Plus 组件，供后续演示主题切换。</p>
    </section>

    <section class="home-projects" aria-labelledby="projects-title">
      <div class="home-projects-header">
        <h2 id="projects-title">示例项目</h2>
        <div class="home-filters">
          <ElInput
            v-model="keyword"
            class="home-search"
            placeholder="搜索项目"
            aria-label="搜索项目"
            clearable
          />
          <ElSelect
            v-model="selectedStatus"
            class="home-status"
            aria-label="项目状态"
            placeholder="全部状态"
          >
            <ElOption label="全部状态" value="all" />
            <ElOption label="进行中" value="active" />
            <ElOption label="已完成" value="completed" />
          </ElSelect>
        </div>
      </div>

      <ElTable :data="paginatedProjects" row-key="id">
        <ElTableColumn prop="name" label="项目名称" min-width="180" />
        <!-- @vue-generic {Project} -->
        <ElTableColumn label="进度" min-width="140">
          <template #default="{ row }">
            <ElProgress :percentage="row.progress" :stroke-width="6" />
          </template>
        </ElTableColumn>
        <!-- @vue-generic {Project} -->
        <ElTableColumn label="状态" width="100">
          <template #default="{ row }">
            <ElTag :type="row.progress === 100 ? 'success' : 'primary'">
              {{ row.progress === 100 ? '已完成' : '进行中' }}
            </ElTag>
          </template>
        </ElTableColumn>
        <template #empty>暂无匹配项目</template>
      </ElTable>
      <ElPagination
        v-model:current-page="currentPage"
        class="home-pagination"
        :page-size="pageSize"
        :total="filteredProjects.length"
        layout="total, prev, pager, next"
        size="small"
      />
    </section>
  </main>
</template>

<style scoped lang="scss" src="./index.scss" />
