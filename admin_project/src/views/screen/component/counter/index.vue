<template>
  <div class="box">
    <div class="title">
      <p>游客消费统计</p>
      <img src="../../images/dataScreen-title.png" />
    </div>
    <div class="chart" ref="theChart"></div>
  </div>
</template>

<script setup lang="ts" name="Counter">
import * as echarts from 'echarts'
import { onMounted, ref } from 'vue'
let theChart = ref()
onMounted(() => {
  echarts.init(theChart.value).setOption({
    legend: {
      data: ['购物', '饮食'],
      top: 5,
      right: 10,
      textStyle: { color: '#fff' },
    },
    radar: {
      indicator: [
        { name: '峨眉山', max: 6500 },
        { name: '万里长城', max: 16000 },
        { name: '北京天安门', max: 30000 },
        { name: '长隆动物园', max: 38000 },
        { name: '三星堆博物馆', max: 52000 },
        { name: '北京故宫', max: 25000 },
      ],
      center: ['50%', '58%'],
      radius: '55%',
      axisName: {
        color: '#fff',
        fontSize: '12px',
      },
      nameGap: 5,
    },
    series: [
      {
        type: 'radar',
        data: [
          {
            value: [4200, 3000, 20000, 35000, 50000, 18000],
            name: '购物',
            itemStyle: { color: '#5470c6' },
            areaStyle: { opacity: 0.2 },
          },
          {
            value: [5000, 14000, 28000, 26000, 42000, 21000],
            name: '饮食',
            itemStyle: { color: '#91cc75' },
            areaStyle: { opacity: 0.2 },
          },
        ],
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
