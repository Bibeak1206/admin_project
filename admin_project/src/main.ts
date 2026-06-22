// ========== 应用入口文件 ==========
// 职责：创建 Vue 应用实例，注册全局插件（Pinia / Router / ElementPlus / 全局组件），最后挂载到 DOM

import { createApp } from 'vue'
import { createPinia } from 'pinia'
// vite-plugin-svg-icons 生成雪碧图后的注册入口，引入后即可通过 <svg-icon> 使用图标
import 'virtual:svg-icons-register'
// 全局样式
import '@/styles/index.scss'
import App from './App.vue'
import router from './router'
// 全局组件注册插件（SvgIcon、Category、ElementPlus 图标等）
import gloablComponent from './components/index'
import pinia from './store/index.ts'
// 路由权限控制（内部注册了全局前置/后置守卫）
import './permission'
const app = createApp(App)
// 引入element-plus
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
// Element Plus 官方暗黑模式
import 'element-plus/theme-chalk/dark/css-vars.css'
//@ts-ignore 
import zhCn from 'element-plus/dist/locale/zh-cn.mjs'
// 引入axios（仅用于开发调试，生产环境应移除）
import axios from 'axios'
// 引入全局指令
import { isHasPower } from './directive/power'
// ElementPlus 中文化配置
app.use(ElementPlus, {
  locale: zhCn,
})

app.use(gloablComponent) // 注册全局组件
app.use(pinia) // 状态管理
app.use(router) // 路由
app.use(ElementPlus) // 二次注册确保完整
isHasPower(app) // 注册按钮权限指令
app.mount('#app') // 挂载到 index.html 中的 #app
