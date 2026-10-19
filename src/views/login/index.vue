<script setup lang="ts">
import { shallowRef } from 'vue'
import { useRouter } from 'vue-router'
import { ElButton, ElOption, ElSelect } from 'element-plus'
import { brands, currentBrand, loginBrand } from '../../features/brand/session'

/** 选择品牌客户并模拟登录 */
defineOptions({ name: 'LoginPage' })

const router = useRouter()
const selectedId = shallowRef(currentBrand.value?.id ?? brands[0]!.id)

/** 保存品牌身份并进入首页 */
function handleLogin(): void {
  if (loginBrand(selectedId.value)) {
    void router.push({ name: 'home' })
  }
}
</script>

<template>
  <main class="login-page">
    <section class="login-content" aria-labelledby="login-title">
      <h1 id="login-title">品牌登录</h1>
      <p class="login-description">选择一个品牌客户，体验对应主题。</p>

      <form class="login-form" @submit.prevent="handleLogin">
        <label for="brand-select">品牌客户</label>
        <ElSelect id="brand-select" v-model="selectedId" aria-label="品牌客户">
          <ElOption
            v-for="brand in brands"
            :key="brand.id"
            :label="brand.name"
            :value="brand.id"
          />
        </ElSelect>
        <ElButton class="login-submit" type="primary" native-type="submit">登录</ElButton>
      </form>
      <p class="login-note">模拟登录，无需账号密码。</p>
    </section>
  </main>
</template>

<style scoped lang="scss" src="./index.scss" />
