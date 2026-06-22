<template>
  <div class="box">
    <div class="title">
      <p>年龄比例</p>
      <img src="../../images/dataScreen-title.png" />
    </div>
    <div class="charts" ref="theCharts"></div>
  </div>
</template>
<script setup lang="ts" name="Age">
import * as echarts from 'echarts'
import { onMounted, ref } from 'vue'
let theCharts = ref()
onMounted(() => {
  echarts.init(theCharts.value).setOption({
    tooltip: { trigger: 'item' },
    legend: {
      top: 50,
      right: 30,
      orient: 'vertical',
      textStyle: { color: '#fff', fontSize: 16 },
    },
    series: [
      {
        name: 'Access From',
        type: 'pie',
        radius: ['40%', '80%'],
        center: ['30%', '50%'],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 3,
          borderColor: '#fff',
          borderWidth: 2,
        },
        label: {
          show: true,
          position: 'inside',
          color: '#fff',
        },
        labelLine: { show: false },
        data: [
          { value: 16, name: '10岁以下' },
          { value: 8, name: '10-18岁' },
          { value: 12, name: '19-30岁' },
          { value: 24, name: '31-40岁' },
          { value: 20, name: '41-60岁' },
          { value: 20, name: '60岁以上' },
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