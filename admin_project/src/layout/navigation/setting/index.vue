<template>
  <el-button size="small" icon="Refresh" circle class="nav-btn" @click="updateRefresh"></el-button>
  <el-button size="small" icon="FullScreen" circle class="nav-btn" @click="FullScreen"></el-button>
  <el-popover trigger="click" placement="bottom-end" :width="300" title="设置">
    <div class="setting-panel">
      <!-- 深色模式 - VueUse useDark -->
      <div class="setting-item">
        <span class="setting-label">深色模式</span>
        <el-switch v-model="isDark" active-icon="MoonNight" inactive-icon="Sunrise" inline-prompt />
      </div>

      <!-- 主题颜色 - ColorPicker -->
      <div class="setting-item">
        <span class="setting-label">主题颜色</span>
      </div>
      <div class="color-picker-wrap">
        <el-color-picker v-model="themeColor" show-alpha :predefine="predefineColors" @change="onThemeColorChange" />
        <span class="color-hex">{{ themeColor }}</span>
      </div>
    </div>
    <template #reference>
      <el-button size="small" icon="Setting" circle class="nav-btn"></el-button>
    </template>
  </el-popover>

  <img :src="userStore.avatar" alt="" class="nav-avatar" />
  <el-dropdown>
    <span class="el-dropdown-link">
      {{ userStore.username }}
      <el-icon class="el-icon--right"><arrow-down /></el-icon>
    </span>
    <template #dropdown>
      <el-dropdown-menu>
        <el-dropdown-item @click="logout">退出登录</el-dropdown-item>
      </el-dropdown-menu>
    </template>
  </el-dropdown>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useDark } from '@vueuse/core'
import useUserStore from '@/store/modules/user'
import { useRouter, useRoute } from 'vue-router'
import useLayoutSettingStore from '@/store/modules/layout_setting'

const layoutSettingStore = useLayoutSettingStore()
const userStore = useUserStore()
const $router = useRouter()
const $route = useRoute()

// ===== 深色模式 (VueUse 官方方案) =====
const isDark = useDark({
  selector: 'html',
  attribute: 'class',
  valueDark: 'dark',
  valueLight: '',
})

// ===== 主题颜色 (ColorPicker + CSS 变量) =====
const predefineColors = [
  '#8FA88A', '#C4725E', '#C9A0A0', '#6B8565', '#5B7FA3', '#9B7BB8',
  '#409EFF', '#67C23A', '#E6A23C', '#F56C6C', '#909399',
]

const themeColor = ref(localStorage.getItem('themeColor') || '#8FA88A')

/** 应用主题色到 CSS 变量 */
function applyThemeColor(color: string | null) {
  if (!color) return
  const el = document.documentElement

  // 自定义主题变量
  el.style.setProperty('--theme-color', color)

  // Element Plus 主色调变量（让所有 EP 组件同步变化）
  el.style.setProperty('--el-color-primary', color)
  // 自动生成 primary 的深浅变体
  el.style.setProperty('--el-color-primary-light-3', color + '99')
  el.style.setProperty('--el-color-primary-light-5', color + '80')
  el.style.setProperty('--el-color-primary-light-7', color + '59')
  el.style.setProperty('--el-color-primary-light-8', color + '4d')
  el.style.setProperty('--el-color-primary-light-9', color + '33')
  el.style.setProperty('--el-color-primary-dark-2', adjustBrightness(color, -20))
}

/** 简单亮度调整辅助函数 */
function adjustBrightness(hex: string, amount: number): string {
  let r = parseInt(hex.slice(1, 3), 16)
  let g = parseInt(hex.slice(3, 5), 16)
  let b = parseInt(hex.slice(5, 7), 16)
  r = Math.max(0, Math.min(255, r + amount))
  g = Math.max(0, Math.min(255, g + amount))
  b = Math.max(0, Math.min(255, b + amount))
  return '#' + [r, g, b].map(c => c.toString(16).padStart(2, '0')).join('')
}

const onThemeColorChange = (color: string | null) => {
  if (!color) return
  themeColor.value = color
  localStorage.setItem('themeColor', color)
  applyThemeColor(color)
}

// 初始化应用已保存的主题色
applyThemeColor(themeColor.value)

// ===== 其他功能 =====
const updateRefresh = () => {
  layoutSettingStore.refresh = !layoutSettingStore.refresh
}

const FullScreen = async () => {
  const isFullscreen = !!document.fullscreenElement
  try {
    if (!isFullscreen) {
      await document.documentElement.requestFullscreen()
    } else {
      await document.exitFullscreen()
    }
  } catch (err) {
    console.error('全屏切换失败:', err)
  }
}

const logout = async () => {
  await userStore.userLogout()
  const currentPath = $route.fullPath
  $router.push({ path: '/login', query: { redirect: currentPath } })
}
</script>

<style scoped>
.nav-btn {
  border-color: #E8DCC8 !important;
  color: #8A8278 !important;
  background: transparent !important;
  transition: all 0.3s ease;
}

.nav-btn:hover {
  border-color: var(--theme-color, #8FA88A) !important;
  color: var(--theme-color, #8FA88A) !important;
  background: rgba(143, 168, 138, 0.08) !important;
}

.nav-avatar {
  width: 32px;
  height: 32px;
  margin: 0 10px;
  border-radius: 50%;
  border: 2px solid #E8DCC8;
  object-fit: cover;
  transition: border-color 0.3s ease;
}

.nav-avatar:hover {
  border-color: var(--theme-color);
}

.el-dropdown-link {
  color: #4A4A4A;
  font-size: 14px;
  cursor: pointer;
  transition: color 0.3s ease;
}

.el-dropdown-link:hover {
  color: #C4725E;
}

/* Setting panel */
.setting-panel {
  padding: 4px 0;
}

.setting-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}

.setting-label {
  font-size: 14px;
  color: #4A4A4A;
}

.color-picker-wrap {
  display: flex;
  align-items: center;
  gap: 12px;
}

.color-hex {
  font-size: 13px;
  font-family: 'JetBrains Mono', monospace;
  color: #8A8278;
  letter-spacing: 0.5px;
}
</style>
