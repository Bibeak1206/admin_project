<template>
  <div class="login-container">
    <!-- Left: Brand panel with breathing visual -->
    <div class="login-left">
      <div class="breathing-bg"></div>
      <div class="sunbeam sunbeam-1"></div>
      <div class="sunbeam sunbeam-2"></div>
      <div class="brand-content">
        <div class="brand-eyebrow">SILICON VALLEY</div>
        <h1 class="brand-title">
          <span class="title-line" v-for="(line, i) in brandLines" :key="i"
            :style="{ animationDelay: `${i * 0.2}s` }">{{ line }}</span>
        </h1>
        <div class="brand-divider"></div>
        <p class="brand-desc">甄选运营管理平台</p>
        <div class="brand-meta">
          <span>EST. 2024</span>
          <span class="meta-dot"></span>
          <span>ADMIN SYSTEM</span>
        </div>
      </div>
      <!-- Decorative leaves -->
      <div class="deco-leaf leaf-1"></div>
      <div class="deco-leaf leaf-2"></div>
      <div class="deco-leaf leaf-3"></div>
    </div>

    <!-- Right: Login form -->
    <div class="login-right">
      <div class="form-wrapper">
        <div class="form-header">
          <span class="form-eyebrow">SIGN IN</span>
          <h2 class="form-title">欢迎回来</h2>
          <p class="form-subtitle">登录以继续访问管理平台</p>
        </div>

        <el-form :model="loginForm" :rules="rules" ref="loginForms" class="login-form">
          <el-form-item prop="username">
            <div class="input-group">
              <label class="input-label">账号</label>
              <el-input v-model="loginForm.username" placeholder="请输入账号" :prefix-icon="User" />
            </div>
          </el-form-item>
          <el-form-item prop="password">
            <div class="input-group">
              <label class="input-label">密码</label>
              <el-input v-model="loginForm.password" type="password" show-password placeholder="请输入密码"
                :prefix-icon="Lock" />
            </div>
          </el-form-item>
          <el-form-item>
            <button type="button" class="login-btn" :class="{ loading }" @click="login">
              <span v-if="!loading">登 录</span>
              <span v-else class="btn-loader"></span>
            </button>
          </el-form-item>
        </el-form>

        <div class="form-footer">
          <span>硅谷甄选 &copy; {{ new Date().getFullYear() }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts" name="Login">
defineOptions({ name: 'Login' })
import { reactive, ref } from 'vue'
import { User, Lock } from '@element-plus/icons-vue'
import useUserStore from '@/store/modules/user'
import { useRouter, useRoute } from 'vue-router'
import { ElNotification } from 'element-plus'
import { getTime } from '@/utils/times'

let loading = ref(false)
let loginForms = ref()
let userStore = useUserStore()
let $router = useRouter()
let $route = useRoute()

const loginForm = reactive({
  username: 'admin',
  password: '111111',
})

const brandLines = ['硅谷', '甄选']

const validatorUsername = (rule: any, value: string, callback: any) => {
  if (!/^[a-zA-Z0-9_]{5,10}$/.test(value)) {
    callback(new Error('账号必须是5-10位,只能包含字母数字下划线'))
  } else {
    callback()
  }
}
const validatorPassword = (rule: any, value: string, callback: any) => {
  if (value.length >= 6) {
    callback()
  } else {
    callback(new Error('密码长度必须至少包含6位'))
  }
}

const login = async () => {
  await loginForms.value.validate()
  loading.value = true
  try {
    await userStore.userLogin(loginForm)
    await userStore.UserInfo()
    const redirect = $route.query.redirect as string
    $router.push(redirect || '/')
    const audio = new Audio('/ciallo.wav')
    audio.volume = 0.22
    audio.play()
    ElNotification({
      type: 'success',
      message: `${getTime()}好`,
      title: `Ciallo～ (∠・ω< )⌒★ `,
      duration: 5000,
    })
  } catch (error) {
    ElNotification({
      type: 'error',
      message: (error as Error).message,
    })
  } finally {
    loading.value = false
  }
}

const rules = {
  username: [{ trigger: 'change', validator: validatorUsername }],
  password: [{ trigger: 'change', validator: validatorPassword }],
}
</script>

<style scoped lang="scss">
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Inter:wght@300;400;500;600&family=Noto+Serif+SC:wght@400;600;700&display=swap');

.login-container {
  display: flex;
  width: 100%;
  height: 100vh;
  background: #FAF8F5;
  font-family: 'Inter', 'Noto Serif SC', sans-serif;
  overflow: hidden;
}

/* ===== LEFT PANEL ===== */
.login-left {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 80px;
  position: relative;
  background: linear-gradient(160deg, #3A4A3C 0%, #2D3B2F 40%, #3A4A3C 100%);
  overflow: hidden;
}

/* Breathing background */
.breathing-bg {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse at 30% 40%, rgba(143, 168, 138, 0.15), transparent 60%),
    radial-gradient(ellipse at 70% 70%, rgba(196, 114, 94, 0.08), transparent 50%);
  animation: breathe 4s ease-in-out infinite;
}

@keyframes breathe {

  0%,
  100% {
    transform: scale(1);
    opacity: 0.8;
  }

  50% {
    transform: scale(1.05);
    opacity: 1;
  }
}

/* Sunbeams */
.sunbeam {
  position: absolute;
  width: 200%;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(232, 220, 200, 0.12), transparent);
  transform-origin: left center;
  animation: sunbeamFade 8s ease-in-out infinite;
}

.sunbeam-1 {
  top: 25%;
  left: -20%;
  transform: rotate(-15deg);
  animation-delay: 0s;
}

.sunbeam-2 {
  top: 55%;
  left: -10%;
  transform: rotate(-12deg);
  animation-delay: 2s;
}

@keyframes sunbeamFade {

  0%,
  100% {
    opacity: 0.3;
  }

  50% {
    opacity: 0.8;
  }
}

.brand-content {
  position: relative;
  z-index: 2;
}

.brand-eyebrow {
  font-size: 11px;
  letter-spacing: 8px;
  color: $sage-green-light;
  margin-bottom: 32px;
  font-weight: 500;
}

.brand-title {
  display: flex;
  flex-direction: column;
  margin-bottom: 32px;
}

.title-line {
  font-family: 'Cormorant Garamond', 'Noto Serif SC', serif;
  font-size: clamp(64px, 7vw, 110px);
  font-weight: 700;
  line-height: 1.05;
  letter-spacing: -2px;
  color: #F5F0E8;
  animation: titleFadeUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) both;

  &:nth-child(2) {
    color: $terracotta-light;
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

.brand-divider {
  width: 48px;
  height: 1px;
  background: $terracotta;
  margin-bottom: 24px;
}

.brand-desc {
  font-size: 20px;
  font-weight: 300;
  letter-spacing: 8px;
  color: rgba(245, 240, 232, 0.6);
  margin-bottom: 40px;
}

.brand-meta {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 11px;
  letter-spacing: 3px;
  color: rgba(245, 240, 232, 0.35);

  .meta-dot {
    width: 4px;
    height: 4px;
    border-radius: 50%;
    background: $terracotta;
  }
}

/* Decorative leaves */
.deco-leaf {
  position: absolute;
  border-radius: 50% 0 50% 0;
  opacity: 0.06;
  z-index: 1;
}

.leaf-1 {
  width: 200px;
  height: 200px;
  background: $sage-green-light;
  bottom: 60px;
  right: 80px;
  transform: rotate(-30deg);
  animation: leafFloat 6s ease-in-out infinite;
}

.leaf-2 {
  width: 120px;
  height: 120px;
  background: $terracotta-light;
  top: 80px;
  right: 120px;
  transform: rotate(15deg);
  animation: leafFloat 8s ease-in-out infinite 1s;
}

.leaf-3 {
  width: 80px;
  height: 80px;
  background: $dusk-pink;
  bottom: 200px;
  left: 60px;
  transform: rotate(-45deg);
  animation: leafFloat 7s ease-in-out infinite 2s;
}

@keyframes leafFloat {

  0%,
  100% {
    transform: translateY(0) rotate(var(--r, -30deg));
  }

  50% {
    transform: translateY(-12px) rotate(calc(var(--r, -30deg) + 5deg));
  }
}

/* ===== RIGHT PANEL ===== */
.login-right {
  width: 520px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #FAF8F5;
  position: relative;
}

.form-wrapper {
  width: 100%;
  max-width: 360px;
  padding: 40px 0;
  position: relative;
  z-index: 1;
}

.form-header {
  margin-bottom: 40px;
}

.form-eyebrow {
  font-size: 11px;
  letter-spacing: 6px;
  color: $terracotta;
  font-weight: 500;
  display: block;
  margin-bottom: 16px;
}

.form-title {
  font-family: 'Cormorant Garamond', 'Noto Serif SC', serif;
  font-size: 32px;
  font-weight: 600;
  color: $charcoal;
  margin-bottom: 8px;
}

.form-subtitle {
  font-size: 14px;
  color: $warm-gray;
  font-weight: 300;
  line-height: 1.6;
}

/* Form overrides */
.login-form {
  :deep(.el-form-item) {
    margin-bottom: 24px;
  }

  :deep(.el-form-item__error) {
    font-size: 12px;
    padding-top: 4px;
    color: $terracotta;
  }

  :deep(.el-input__wrapper) {
    background: #FFFFFF;
    border: 1px solid $warm-sand;
    box-shadow: none;
    border-radius: 8px;
    padding: 8px 12px;
    transition: all 0.3s ease;

    &:hover {
      border-color: $sage-green;
    }

    &.is-focus {
      border-color: $sage-green;
      box-shadow: 0 0 0 3px rgba(143, 168, 138, 0.12);
    }
  }

  :deep(.el-input__inner) {
    color: $charcoal;
    font-size: 14px;

    &::placeholder {
      color: $warm-gray-light;
    }
  }

  :deep(.el-input__prefix) {
    color: $sage-green;
  }
}

.input-group {
  width: 100%;
}

.input-label {
  display: block;
  font-size: 11px;
  letter-spacing: 2px;
  color: $warm-gray;
  margin-bottom: 8px;
  text-transform: uppercase;
}

/* Login button */
.login-btn {
  width: 100%;
  height: 48px;
  background: $sage-green;
  color: #fff;
  border: none;
  font-size: 14px;
  font-weight: 500;
  letter-spacing: 4px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  border-radius: 8px;
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background: $sage-green-dark;
    border-radius: 8px;
    transform: translateY(100%);
    transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
  }

  &:hover {
    box-shadow: 0 4px 20px rgba(143, 168, 138, 0.3);
    transform: translateY(-1px);

    &::before {
      transform: translateY(0);
    }
  }

  &:active {
    transform: translateY(0);
  }

  span {
    position: relative;
    z-index: 1;
  }

  &.loading {
    pointer-events: none;
    opacity: 0.8;
  }
}

.btn-loader {
  display: inline-block;
  width: 18px;
  height: 18px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-top-color: #fff;
  border-radius: 50%;
  animation: spin 0.6s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.form-footer {
  margin-top: 40px;
  text-align: center;
  font-size: 11px;
  color: $warm-gray-light;
  letter-spacing: 2px;
}

/* ===== RESPONSIVE ===== */
@media (max-width: 1024px) {
  .login-left {
    display: none;
  }

  .login-right {
    width: 100%;
  }
}

@media (max-width: 480px) {
  .form-wrapper {
    padding: 40px 24px;
  }
}
</style>
