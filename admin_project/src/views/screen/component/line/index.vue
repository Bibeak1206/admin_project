<template>
  <div class="box">
    <div class="title">
      <p>未来七天游客数量趋势图</p>
      <img src="../../images/dataScreen-title.png" />
    </div>
    <div class="charts" ref="theCharts"></div>
  </div>
</template>

<script setup lang="ts" name="Line">
import * as echarts from 'echarts'
import { onMounted, ref } from 'vue'
let theCharts = ref()
onMounted(() => {
  echarts.init(theCharts.value).setOption({
    grid: {
      top: 10,
      bottom: 30,
      left: 70,
      right: 40,
    },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      splitLine: { show: false },
      data: ['周一', '周二', '周三', '周四', '周五', '周六', '周日', '周一', '周二'],
      axisLabel: { color: '#fff', fontSize: 12 },
      axisLine: { show: true },
      axisTick: { show: true },
    },
    yAxis: {
      splitLine: { show: false },
      axisLabel: { color: '#fff', fontSize: 12 },
      axisLine: { show: true },
      axisTick: { show: true },
    },
    series: [
      {
        type: 'line',
        data: [150, 260, 120, 240, 100, 390, 250, 460, 400],
        smooth: true,
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'orange' },
            { offset: 1, color: 'rgba(255, 255, 255, 0)' },
          ]),
        },
      },
    ],
  })
})
</script>

<style scoped lang="scss">
.box {
  width: 100%;
  height: 100%;
  background: url(../../images/dataScreen-main-cb.png) no-repeat;
  background-size: 100% 100%;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  padding: 10px;

  .title {
    flex-shrink: 0;

    p {
      color: #fff;
      font-size: 18px;
    }
  }

  .charts {
    flex: 1;
    min-height: 0;
    margin-top: 5px;
  }
}
</style>
