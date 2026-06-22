<template>
  <div class="top">
    <div class="left">
      <span class="lbtn" @click="toLogin">首页</span>
    </div>
    <div class="center">
      <div class="title">智慧旅游可视化大数据平台</div>
    </div>
    <div class="right">
      <span class="rbtn">统计报告</span>
      <span class="time">当前时间:{{ currentTime }}</span>
    </div>
  </div>
</template>
<script setup lang="ts" name="Top">
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

// 动态时间
const currentTime = ref('')
let timer: number

const updateTime = () => {
  const now = new Date()
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  const hours = String(now.getHours()).padStart(2, '0')
  const minutes = String(now.getMinutes()).padStart(2, '0')
  const seconds = String(now.getSeconds()).padStart(2, '0')
  currentTime.value = `${year}年${month}月${day}日${hours}:${minutes}:${seconds}`
}

onMounted(() => {
  updateTime()
  timer = window.setInterval(updateTime, 1000)
})

onBeforeUnmount(() => {
  clearInterval(timer)
})

const toLogin = () => {
  router.push({ name: 'Login' })
}
</script>
<style scoped>
.top {
  width: 100%;
  height: 40px;
  display: flex;
}

.left {
  flex: 1;
  background: url(../../images/dataScreen-header-left-bg.png) no-repeat;
  background-size: cover;

  .lbtn {
    width: 150px;
    height: 40px;
    background: url(../../images/dataScreen-header-btn-bg-l.png) no-repeat;
    float: right;
    background-size: cover;
    text-align: center;
    line-height: 40px;
    color: aquamarine;
    font-size: 20px;
    cursor: pointer;
  }
}

.title {
  width: 100%;
  height: 74px;
  background: url(../../images/dataScreen-header-center-bg.png) no-repeat;
  background-size: 100% 100%;
  text-align: center;
  line-height: 74px;
  color: aquamarine;
  font-size: 30px;
  font-weight: 480;
}


.rbtn {
  width: 150px;
  height: 40px;
  background: url(../../images/dataScreen-header-btn-bg-r.png) no-repeat;
  float: left;
  background-size: cover;
  text-align: center;
  line-height: 40px;
  color: aquamarine;
  font-size: 20px;
}

.center {
  flex: 2;
}

.right {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex: 1;
  background: url(../../images/dataScreen-header-right-bg.png) no-repeat;
  background-size: 100% 100%;

  .rbtn {
    width: 150px;
    height: 40px;
    background: url(../../images/dataScreen-header-btn-bg-r.png) no-repeat;
    background-size: 100% 100%;
    float: left;
    text-align: center;
    line-height: 40px;
    color: aquamarine;
    font-size: 20px;
  }

  .time {
    color: aquamarine;
    margin-right: 12px;
    font-size: 20px;
  }
}
</style>
