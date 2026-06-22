<template>
  <div class="home-container" @mousemove="handleMouseMove">
    <!-- Soft dot trail -->
    <div v-for="dot in dots" :key="dot.id" class="soft-dot" :style="dot.style" />


    <!-- Hero Section -->
    <section class="hero">
      <div class="hero-grid">
        <div class="hero-left">
          <div class="hero-eyebrow">ADMIN PLATFORM</div>
          <div class="hero-greeting">
            <span class="greeting-time">{{ greetingTime }}</span>
            <span class="greeting-name">{{ userStore.username }}</span>
          </div>
          <h1 class="hero-title">
            <span class="title-line" v-for="(line, i) in titleLines" :key="i"
              :style="{ animationDelay: `${i * 0.15}s` }">{{ line }}</span>
          </h1>
          <div class="hero-slogan">硅谷甄选运营平台</div>
          <div class="hero-meta">
            <span class="meta-date">{{ currentDate }}</span>
            <span class="meta-sep">/</span>
            <span class="meta-day">{{ currentDay }}</span>
          </div>
        </div>
        <div class="hero-right">
          <div class="avatar-frame">
            <img :src="userStore.avatar || defaultAvatar" alt="avatar" class="avatar-img" />
            <div class="avatar-ring"></div>
            <div class="avatar-ring avatar-ring--outer"></div>
          </div>
        </div>
      </div>
      <!-- Sunbeam decoration -->
      <div class="hero-sunbeam"></div>
    </section>

    <!-- Stats Section -->
    <section class="stats-section">
      <div class="stats-grid">
        <div class="stat-card" v-for="(stat, i) in stats" :key="i">
          <div class="stat-number">{{ stat.value }}</div>
          <div class="stat-label">{{ stat.label }}</div>
          <div class="stat-bar" :style="{ width: stat.bar + '%' }"></div>
        </div>
      </div>
    </section>

    <!-- Quick Entry Section -->
    <section class="quick-section">
      <div class="section-header">
        <span class="section-num">01</span>
        <h2 class="section-title">快捷入口</h2>
        <div class="section-line"></div>
      </div>
      <div class="quick-grid">
        <div class="quick-card" v-for="(item, i) in quickEntries" :key="i" @click="$router.push(item.path)">
          <div class="quick-icon">
            <component :is="item.icon" />
          </div>
          <div class="quick-info">
            <span class="quick-name">{{ item.name }}</span>
            <span class="quick-desc">{{ item.desc }}</span>
          </div>
          <span class="quick-arrow">&rarr;</span>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="home-footer">
      <span>硅谷甄选 &copy; {{ new Date().getFullYear() }}</span>
      <span class="footer-sep">|</span>
      <span>运营管理平台</span>
    </footer>
  </div>
</template>

<script setup lang="ts" name="Home">
import { ref, computed, onUnmounted, reactive } from 'vue'
import { useRouter } from 'vue-router'
import useUserStore from '@/store/modules/user'
import { User, Lock, Setting, Goods } from '@element-plus/icons-vue'

const userStore = useUserStore()
const $router = useRouter()
const defaultAvatar = 'https://cube.elemecdn.com/3/7c/3ea6beec64369c2642b92c6726f1epng.png'

// --- Greeting based on time ---
const greetingTime = computed(() => {
  const hour = new Date().getHours()
  if (hour < 6) return '夜深了'
  if (hour < 9) return '早上好'
  if (hour < 12) return '上午好'
  if (hour < 14) return '中午好'
  if (hour < 18) return '下午好'
  return '晚上好'
})

// --- Title kinetic lines ---
const titleLines = ['欢迎', '回来']

// --- Date info ---
const currentDate = computed(() => {
  const d = new Date()
  return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}`
})
const currentDay = computed(() => {
  const days = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六']
  return days[new Date().getDay()]
})

// --- Stats ---
const stats = [
  { value: '2,048', label: '商品总数', bar: 72 },
  { value: '156', label: '用户数量', bar: 45 },
  { value: '38', label: '角色数量', bar: 30 },
  { value: '99.9%', label: '系统可用率', bar: 95 },
]

// --- Quick entries ---
const quickEntries = [
  { name: '用户管理', desc: '管理平台用户账号', icon: User, path: '/acl/user' },
  { name: '角色管理', desc: '配置角色与权限', icon: Lock, path: '/acl/role' },
  { name: '菜单管理', desc: '管理菜单与权限', icon: Setting, path: '/acl/permission' },
  { name: '商品管理', desc: '管理商品信息', icon: Goods, path: '/product/trademark' },
]

// --- Soft dot trail ---
interface Dot {
  id: number
  style: Record<string, string>
}
const dots = reactive<Dot[]>([])
let dotId = 0
let dotTimer: ReturnType<typeof setTimeout> | null = null

const handleMouseMove = (e: MouseEvent) => {
  if (dotTimer) return
  dotTimer = setTimeout(() => { dotTimer = null }, 60)
  const id = dotId++
  const colors = ['#8FA88A', '#C4725E', '#C9A0A0', '#E8DCC8', '#A8C4A2']
  const color = colors[Math.floor(Math.random() * colors.length)] ?? '#8FA88A'
  const size = 5 + Math.random() * 6
  dots.push({
    id,
    style: {
      left: e.clientX + 'px',
      top: e.clientY + 'px',
      width: size + 'px',
      height: size + 'px',
      backgroundColor: color,
    },
  })
  setTimeout(() => {
    const idx = dots.findIndex(d => d.id === id)
    if (idx !== -1) dots.splice(idx, 1)
  }, 1500)
}

onUnmounted(() => {
  if (dotTimer) clearTimeout(dotTimer)
})
</script>

<style scoped lang="scss">
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Inter:wght@300;400;500;600&family=Noto+Serif+SC:wght@400;600;700&display=swap');

.home-container {
  min-height: 100vh;
  background: $off-white;
  color: $charcoal;
  font-family: 'Inter', 'Noto Serif SC', sans-serif;
  overflow-x: hidden;
  position: relative;
  padding-bottom: 60px;
}

/* Soft dot trail */
.soft-dot {
  position: fixed;
  border-radius: 50%;
  pointer-events: none;
  z-index: 9999;
  opacity: 0.4;
  transition: opacity 1.2s ease-out;
  mix-blend-mode: multiply;
}

/* ===== HERO ===== */
.hero {
  min-height: 70vh;
  display: flex;
  align-items: center;
  padding: 80px 60px 60px;
  position: relative;
  z-index: 1;
}

.hero-sunbeam {
  position: absolute;
  top: 0;
  right: 15%;
  width: 300px;
  height: 100%;
  background: linear-gradient(180deg,
      rgba(232, 220, 200, 0.08) 0%,
      rgba(232, 220, 200, 0.03) 50%,
      transparent 100%);
  transform: skewX(-8deg);
  pointer-events: none;
}

.hero-grid {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 80px;
  width: 100%;
  max-width: 1400px;
  margin: 0 auto;
  align-items: center;
  position: relative;
  z-index: 1;
}

.hero-eyebrow {
  font-size: 11px;
  letter-spacing: 6px;
  text-transform: uppercase;
  color: $terracotta;
  margin-bottom: 24px;
  font-weight: 500;
}

.hero-greeting {
  font-size: 20px;
  color: $warm-gray;
  margin-bottom: 16px;
  font-weight: 300;

  .greeting-time {
    margin-right: 8px;
  }

  .greeting-name {
    color: $charcoal;
    font-weight: 600;
  }
}

.hero-title {
  display: flex;
  flex-direction: column;
  margin-bottom: 24px;
}

.title-line {
  font-family: 'Cormorant Garamond', 'Noto Serif SC', serif;
  font-size: clamp(56px, 8vw, 120px);
  font-weight: 700;
  line-height: 1.05;
  letter-spacing: -2px;
  color: $charcoal;
  animation: titleFadeUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) both;

  &:nth-child(2) {
    color: $sage-green-dark;
    font-style: italic;
    font-weight: 500;
  }
}

@keyframes titleFadeUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.hero-slogan {
  font-size: 22px;
  font-weight: 300;
  letter-spacing: 8px;
  color: $warm-gray;
  margin-bottom: 32px;
  position: relative;
  padding-left: 24px;

  &::before {
    content: '';
    position: absolute;
    left: 0;
    top: 50%;
    width: 12px;
    height: 1px;
    background: $terracotta;
  }
}

.hero-meta {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 13px;
  color: $warm-gray-light;
  letter-spacing: 2px;
  font-variant-numeric: tabular-nums;

  .meta-sep {
    color: $terracotta;
  }
}

/* Avatar */
.hero-right {
  display: flex;
  align-items: center;
  justify-content: center;
}

.avatar-frame {
  position: relative;
  width: 200px;
  height: 200px;
}

.avatar-img {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  object-fit: cover;
  border: 3px solid $sage-green;
  animation: avatarIn 1s cubic-bezier(0.16, 1, 0.3, 1) 0.4s both;
  transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);

  &:hover {
    transform: scale(1.03);
  }
}

.avatar-ring {
  position: absolute;
  inset: -10px;
  border-radius: 50%;
  border: 1px solid rgba(143, 168, 138, 0.3);
  animation: breatheRing 4s ease-in-out infinite;

  &--outer {
    inset: -20px;
    border-color: rgba(196, 114, 94, 0.15);
    animation-delay: 1s;
  }
}

@keyframes avatarIn {
  from {
    opacity: 0;
    transform: scale(0.8);
  }

  to {
    opacity: 1;
    transform: scale(1);
  }
}

@keyframes breatheRing {

  0%,
  100% {
    transform: scale(1);
    opacity: 0.3;
  }

  50% {
    transform: scale(1.04);
    opacity: 0.6;
  }
}

/* ===== STATS ===== */
.stats-section {
  padding: 0 60px 60px;
  max-width: 1400px;
  margin: 0 auto;
  position: relative;
  z-index: 1;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.stat-card {
  background: $bg-card;
  border: 1px solid $warm-sand;
  padding: 28px 24px;
  border-radius: 12px;
  position: relative;
  overflow: hidden;
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);

  &:hover {
    border-color: $sage-green;
    box-shadow: $shadow-hover;
    transform: translateY(-2px);
  }
}

.stat-number {
  font-family: 'Cormorant Garamond', serif;
  font-size: 36px;
  font-weight: 600;
  letter-spacing: -1px;
  margin-bottom: 4px;
  font-variant-numeric: tabular-nums;
  color: $charcoal;
}

.stat-label {
  font-size: 13px;
  color: $warm-gray;
  letter-spacing: 1px;
  margin-bottom: 16px;
}

.stat-bar {
  height: 2px;
  background: linear-gradient(90deg, $sage-green, $terracotta);
  border-radius: 1px;
  transition: width 1s cubic-bezier(0.16, 1, 0.3, 1);
}

/* ===== QUICK SECTION ===== */
.quick-section {
  padding: 40px 60px 60px;
  max-width: 1400px;
  margin: 0 auto;
  position: relative;
  z-index: 1;
}

.section-header {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 32px;
}

.section-num {
  font-family: 'Cormorant Garamond', serif;
  font-size: 64px;
  font-weight: 700;
  color: $warm-sand;
  line-height: 1;
  font-variant-numeric: tabular-nums;
}

.section-title {
  font-family: 'Cormorant Garamond', 'Noto Serif SC', serif;
  font-size: 28px;
  font-weight: 600;
  letter-spacing: 4px;
  color: $charcoal;
}

.section-line {
  flex: 1;
  height: 1px;
  background: $warm-sand;
}

.quick-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.quick-card {
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 24px;
  background: $bg-card;
  border: 1px solid $warm-sand;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);

  &:hover {
    border-color: $sage-green;
    box-shadow: $shadow-card;
    transform: translateX(4px);

    .quick-arrow {
      transform: translateX(4px);
      color: $terracotta;
    }

    .quick-icon {
      background: $sage-green;
      color: #fff;
    }
  }
}

.quick-icon {
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: $cream;
  border: 1px solid $warm-sand;
  border-radius: 10px;
  color: $sage-green-dark;
  font-size: 22px;
  flex-shrink: 0;
  transition: all 0.3s ease;
}

.quick-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.quick-name {
  font-size: 16px;
  font-weight: 500;
  letter-spacing: 1px;
  color: $charcoal;
}

.quick-desc {
  font-size: 12px;
  color: $warm-gray;
}

.quick-arrow {
  font-size: 20px;
  color: $warm-gray-light;
  transition: all 0.3s ease;
}

/* ===== FOOTER ===== */
.home-footer {
  text-align: center;
  padding: 32px;
  font-size: 12px;
  color: $warm-gray-light;
  letter-spacing: 2px;
  position: relative;
  z-index: 1;

  .footer-sep {
    margin: 0 12px;
    color: $terracotta;
  }
}

/* ===== RESPONSIVE ===== */
@media (max-width: 1024px) {
  .hero {
    padding: 60px 32px 40px;
  }

  .hero-grid {
    grid-template-columns: 1fr;
    gap: 40px;
  }

  .hero-right {
    justify-content: flex-start;
  }

  .avatar-frame {
    width: 140px;
    height: 140px;
  }

  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .stats-section,
  .quick-section {
    padding-left: 32px;
    padding-right: 32px;
  }
}

@media (max-width: 768px) {
  .hero {
    padding: 40px 20px 30px;
    min-height: auto;
  }

  .title-line {
    font-size: 48px !important;
  }

  .hero-slogan {
    font-size: 16px;
    letter-spacing: 4px;
  }

  .stats-grid {
    grid-template-columns: 1fr 1fr;
  }

  .quick-grid {
    grid-template-columns: 1fr;
  }

  .stats-section,
  .quick-section {
    padding-left: 20px;
    padding-right: 20px;
  }

  .section-num {
    font-size: 40px;
  }
}
</style>
