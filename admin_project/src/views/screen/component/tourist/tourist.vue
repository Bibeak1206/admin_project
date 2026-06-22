<template>
  <div class="box">
    <div class="top">
      <p class="title">实时游客统计</p>
      <p class="bg"></p>
      <p class="right">可预约总量<span>114514</span>人</p>
    </div>
    <div class="number">
      <span v-for="item in people" :key="item">{{ item }}</span>
    </div>
    <!-- 水球图 -->
    <div class="liquid-wrap">
      <div class="ring ring-dash"></div>
      <div class="ring ring-glow"></div>
      <div class="charts" ref="charts"></div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'
import * as echarts from 'echarts'

const charts = ref<HTMLElement | null>(null)
const people = ref('114514人')
let mycharts: echarts.ECharts | null = null

function handleResize() {
  mycharts?.resize()
}

function initChart() {
  if (!charts.value) return
  mycharts = echarts.init(charts.value)
  mycharts.setOption({
    series: {
      type: 'liquidFill',
      data: [
        { value: 0.52, direction: 'left' },
        { value: 0.46, direction: 'right' },
        { value: 0.4, direction: 'left' }
      ],
      radius: '78%',
      center: ['50%', '52%'],
      amplitude: 6,
      waveLength: '90%',
      phase: 'auto',
      period: [4500, 3800, 3200],
      color: [
        {
          type: 'linear',
          x: 0, y: 0, x2: 0, y2: 1,
          colorStops: [
            { offset: 0, color: 'rgba(103, 232, 249, 0.95)' },
            { offset: 1, color: 'rgba(14, 116, 144, 0.85)' }
          ]
        },
        {
          type: 'linear',
          x: 0, y: 0, x2: 0, y2: 1,
          colorStops: [
            { offset: 0, color: 'rgba(56, 189, 248, 0.7)' },
            { offset: 1, color: 'rgba(8, 87, 110, 0.6)' }
          ]
        },
        {
          type: 'linear',
          x: 0, y: 0, x2: 0, y2: 1,
          colorStops: [
            { offset: 0, color: 'rgba(12, 74, 110, 0.55)' },
            { offset: 1, color: 'rgba(5, 40, 60, 0.5)' }
          ]
        }
      ],
      backgroundStyle: {
        color: {
          type: 'radial',
          x: 0.5, y: 0.5, r: 0.75,
          colorStops: [
            { offset: 0, color: 'rgba(20, 60, 100, 0.35)' },
            { offset: 1, color: 'rgba(8, 25, 50, 0.55)' }
          ]
        }
      },
      outline: {
        show: true,
        borderDistance: 4,
        itemStyle: {
          borderColor: 'rgba(103, 232, 249, 0.9)',
          borderWidth: 2,
          shadowBlur: 25,
          shadowColor: 'rgba(41, 252, 255, 0.55)'
        }
      },
      label: {
        show: true,
        formatter: () => '水球图',
        fontSize: 16,
        fontWeight: 500,
        color: '#fff',
        insideColor: 'rgba(255,255,255,0.92)'
      },
      emphasis: {
        itemStyle: { opacity: 1 }
      }
    }
  })
}

onMounted(() => {
  window.echarts = echarts
  const script = document.createElement('script')
  script.src = 'https://cdn.jsdelivr.net/npm/echarts-liquidfill@3/dist/echarts-liquidfill.js'
  script.onload = initChart
  script.onerror = () => console.error('加载 liquidfill 脚本失败')
  document.head.appendChild(script)
  window.addEventListener('resize', handleResize)
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', handleResize)
  mycharts?.dispose()
})
</script>

<style scoped lang="scss">
.box {
  width: 100%;
  height: 100%;
  background: url(../../images/dataScreen-main-lb.png) no-repeat;
  background-size: 100% 100%;
  display: flex;
  flex-direction: column;
  padding: 10px;

  .top {
    flex-shrink: 0;

    .title {
      color: white;
      font-size: 18px;
    }

    .bg {
      width: 60px;
      height: 6px;
      background: url(../../images/dataScreen-title.png) no-repeat;
      background-size: 100% 100%;
      margin-top: 6px;
    }

    .right {
      float: right;
      color: white;
      font-size: 14px;
      margin-right: 12px;
      margin-top: -20px;

      span {
        color: rgb(231, 59, 145);
      }
    }
  }

  .number {
    display: flex;
    margin-top: 10px;
    padding: 0 10px;
    flex-shrink: 0;

    span {
      flex: 1;
      height: 32px;
      text-align: center;
      line-height: 32px;
      background: url(../../images/total.png) no-repeat;
      background-size: 100% 100%;
      color: #29fcff;
      font-size: 14px;
    }
  }

  .liquid-wrap {
    position: relative;
    width: 100%;
    flex: 1;
    min-height: 0;
    display: flex;
    align-items: center;
    justify-content: center;

    .charts {
      position: relative;
      z-index: 2;
      width: 100%;
      height: 100%;
    }

    .ring {
      position: absolute;
      border-radius: 50%;
      pointer-events: none;
    }

    .ring-dash {
      width: 76%;
      height: 76%;
      border: 1px dashed rgba(103, 232, 249, 0.45);
      animation: rotate 18s linear infinite;
      z-index: 1;
    }

    .ring-glow {
      width: 80%;
      height: 80%;
      border: 1px solid rgba(103, 232, 249, 0.25);
      box-shadow:
        0 0 12px rgba(41, 252, 255, 0.25),
        inset 0 0 12px rgba(41, 252, 255, 0.15);
      animation: breathe 3.2s ease-in-out infinite;
      z-index: 1;
    }
  }
}

@keyframes rotate {
  from {
    transform: rotate(0deg);
  }

  to {
    transform: rotate(360deg);
  }
}

@keyframes breathe {

  0%,
  100% {
    opacity: 0.5;
    transform: scale(1);
  }

  50% {
    opacity: 0.9;
    transform: scale(1.03);
  }
}
</style>