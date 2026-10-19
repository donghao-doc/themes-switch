import { readonly, shallowRef } from 'vue'

/** 演示登录可选择的品牌客户 */
export interface Brand {
  /** 客户稳定标识，同时对应 styles/themes 中的 data-theme 属性值 */
  id: string
  /** 页面展示的中文品牌名称 */
  name: string
}

/** 可选品牌及其对应的内置主题标识 */
export const brands: readonly Brand[] = [
  {
    id: 'fieldwork',
    name: '原野生活',
  },
  {
    id: 'seam',
    name: '山海科技',
  },
  {
    id: 'orbit',
    name: '星河零售',
  },
]

const storageKey = 'themes-switch:brand'

/** 从当前标签页恢复有效品牌，存储不可用时使用内存状态 */
function restoreBrand(): Brand | undefined {
  try {
    return brands.find((brand) => brand.id === sessionStorage.getItem(storageKey))
  } catch {
    return undefined
  }
}

const selectedBrand = shallowRef<Brand | undefined>(restoreBrand())

/** 当前演示身份，仅允许通过登录和退出方法更新 */
export const currentBrand = readonly(selectedBrand)

/** 选择品牌并保存当前标签页的模拟登录身份 */
export function loginBrand(brandId: string): boolean {
  const brand = brands.find((item) => item.id === brandId)
  if (!brand) return false

  selectedBrand.value = brand
  try {
    sessionStorage.setItem(storageKey, brand.id)
  } catch {
    // 浏览器禁用存储时仍允许在当前页面体验登录
  }
  return true
}

/** 清除模拟登录身份，不涉及真实账号或服务端会话 */
export function logoutBrand(): void {
  selectedBrand.value = undefined
  try {
    sessionStorage.removeItem(storageKey)
  } catch {
    // 存储不可用时只清除内存中的演示身份
  }
}
