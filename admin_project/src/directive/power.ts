/**
 * 按钮权限指令
 * 用法：
 *   v-has="`btn.Trademark.add`"        字符串形式
 *   v-has="['btn.Trademark.add']"      数组形式，任一匹配即可
 * 依赖：useUserStore().buttons 中存放当前用户拥有的按钮权限码
 * 效果：无权限时从 DOM 移除该节点
 */

import type { App } from 'vue'
import pinia from '@/store'
import useUserStore from '@/store/modules/user'

export function isHasPower(app: App) {
  // 在指令挂载时再创建 store，确保拿到最新的 pinia 上下文
  const userStore = useUserStore(pinia)

  app.directive('has', {
    mounted(el: HTMLElement, options: { value: string | string[] }) {
      // 解析需要校验的权限码：支持字符串或数组
      const required = ([] as string[]).concat(options.value || [])

      // 用户没有任何权限时不显示
      if (!userStore.buttons || userStore.buttons.length === 0) {
        el.parentNode?.removeChild(el)
        return
      }

      // 任一权限码命中即视为有权限
      const allowed = required.some(code => userStore.buttons.includes(code))
      if (!allowed) {
        el.parentNode?.removeChild(el)
      }
    },
  })
}