<template>
  <div class="box">
    <div class="title">
      <p>年度游客量对比</p>
      <img src="../../images/dataScreen-title.png" />
    </div>
    <div class="chart" ref="theChart"></div>
  </div>
</template>

<script setup lang="ts" name="Year">
import * as echarts from 'echarts'
import { onMounted, ref } from 'vue'
let theChart = ref()
onMounted(() => {
  echarts.init(theChart.value).setOption({
    xAxis: {
      type: 'category',
      show: true,
      splitLine: { show: false },
    },
    yAxis: {},
    grid: {
      top: 10,
      bottom: 40,
      left: 40,
      right: 30,
    },
    series: [
      {
        type: 'scatter',
        data: [33, 44, 234, 421, 45, 543, 234, 467, 76, 56, 234, 453, 444],
        symbol: 'arrow',
        label: {
          show: true,
          position: 'top',
          color: '#fff',
        },
        itemStyle: {
          color: 'cyan',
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
  background: url(../../images/dataScreen-main-rb.png) no-repeat;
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

  .chart {
    flex: 1;
    min-height: 0;
    margin-top: 5px;
  }
}
</style>
