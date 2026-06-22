<template>
  <div class="not-found">
    <div class="container">
      <div class="code">4<span class="zero">0</span>4</div>
      <div class="divider"></div>
      <h2 class="title">页面迷失在森林里了</h2>
      <p class="desc">您访问的页面不存在或已被移除，<br />试试返回首页重新开始吧</p>
      <el-button type="primary" size="large" class="btn" @click="goHome">
        返回首页
      </el-button>
    </div>
  </div>
</template>

<script setup lang="ts" name="NotFound">
import { useRouter } from 'vue-router'

defineOptions({
  name: 'NotFound',
})

const router = useRouter()
const goHome = () => {
  router.push('/')
}
</script>

<style scoped>
.not-found {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: calc(100vh - 60px);
  padding: 40px 20px;
  position: relative;
  overflow: hidden;
}

.not-found::before {
  content: '';
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse at 30% 20%, rgba(143, 168, 138, 0.08) 0%, transparent 60%),
    radial-gradient(ellipse at 70% 80%, rgba(196, 114, 94, 0.06) 0%, transparent 60%);
  pointer-events: none;
}

.container {
  text-align: center;
  position: relative;
  z-index: 1;
}

.code {
  font-size: 140px;
  font-weight: 700;
  line-height: 1;
  color: var(--theme-color, #8FA88A);
  font-family: 'Inter', 'Cormorant Garamond', serif;
  letter-spacing: 8px;
  user-select: none;
}

.zero {
  display: inline-block;
  color: var(--terracotta, #C4725E);
  animation: float 3s ease-in-out infinite;
}

@keyframes float {

  0%,
  100% {
    transform: translateY(0);
  }

  50% {
    transform: translateY(-12px);
  }
}

.divider {
  width: 60px;
  height: 3px;
  margin: 20px auto;
  background: linear-gradient(90deg, var(--theme-color, #8FA88A), var(--terracotta, #C4725E));
  border-radius: 2px;
}

.title {
  font-size: 24px;
  font-weight: 600;
  color: var(--charcoal, #2C2C2C);
  margin: 0 0 12px;
  font-family: 'Cormorant Garamond', 'Noto Serif SC', serif;
}

.desc {
  font-size: 15px;
  color: var(--warm-gray, #8A8278);
  line-height: 1.6;
  margin: 0 0 36px;
}

.btn {
  padding: 12px 36px;
  font-size: 15px;
  border-radius: 6px;
  transition: all 0.25s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(143, 168, 138, 0.35);
  }

  &:active {
    transform: translateY(0);
  }
}

/* 暗黑模式适配 */
html.dark .title {
  color: #F5F0E8;
}

html.dark .desc {
  color: rgba(245, 240, 232, 0.5);
}
</style>
