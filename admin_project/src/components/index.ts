// 引入项目中全部的全局组件
import SvgIcon from './SvgIcon/index.vue'
import type { App, Component } from 'vue'
import Category from './Category/index.vue'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
// 全局对象：存储所有需要全局注册的组件
// 合并所有全局组件
const allGlobalComponent: Record<string, Component> = {
  SvgIcon,
  Category,
  ...ElementPlusIconsVue,
}
// 对外暴露插件对象
export default {
  // 务必叫做 install 方法
  install(app: App) {
    // 注册项目全部的全局组件
    Object.keys(allGlobalComponent).forEach((key: string) => {
      // 注册为全局组件
      app.component(key, allGlobalComponent[key]!)
    })
    // 注册 Element Plus 图标组件 全局组件注册为
    for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
      app.component(key, component)
    }
  },
}
