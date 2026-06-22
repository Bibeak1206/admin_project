<template>
  <div class="box">
    <div class="title">
      <p>男女比例</p>
      <img src="../../images/dataScreen-title.png" />
    </div>
    <div class="sex">
      <div class="man">
        <img src="../../images/man.png" alt="man" />
      </div>
      <div class="woman">
        <img src="../../images/woman.png" alt="women" />
      </div>
    </div>
    <div class="rate">
      <p>男士58%</p>
      <p>女士42%</p>
    </div>
    <div class="charts" ref="theCharts"></div>
  </div>
</template>
<script setup lang="ts" name="Gender">
import * as echarts from 'echarts'
import { onMounted, ref } from 'vue'
let theCharts = ref()
onMounted(() => {
  let myChart = echarts.init(theCharts.value)
  myChart.setOption({
    title: {
      text: '男女比例',
      textStyle: { color: '#999' },
      top: '-3',
    },
    xAxis: { show: false, min: 0, max: 100 },
    yAxis: { show: false, type: 'category' },
    series: [
      {
        type: 'bar',
        data: [58],
        barWidth: 20,
        itemStyle: { color: 'blue', borderRadius: 10 },
        z: 100,
      },
      {
        type: 'bar',
        data: [100],
        barWidth: 20,
        barGap: '-100%',
        itemStyle: { color: 'hotpink', borderRadius: 10 },
      },
    ],
    grid: { top: 0, bottom: 0, left: 30, right: 40 },
  })
})
</script>

<style scoped lang="scss">
.box {
  width: 100%;
  height: 100%;
  background: url(../../images/dataScreen-main-cb.png) no-repeat;
  background-size: 100% 100%;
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

  .sex {
    flex-shrink: 0;
    margin-top: 15px;
    display: flex;
    justify-content: space-evenly;
    align-items: center;

    .man {
      width: 90px;
      height: 94px;
      background: url(../../images/man-bg.png) no-repeat;
      background-size: 100% 100%;
      display: flex;
      align-items: center;
      justify-content: center;

      img {
        width: 50px;
      }
    }

    .woman {
      width: 90px;
      height: 94px;
      background: url(../../images/woman-bg.png) no-repeat;
      background-size: 100% 100%;
      display: flex;
      align-items: center;
      justify-content: center;

      img {
        width: 50px;
      }
    }
  }

  .rate {
    flex-shrink: 0;
    margin-top: 8px;
    display: flex;
    justify-content: space-evenly;
    align-items: center;
    color: #fff;
    font-size: 14px;
  }

  .charts {
    flex: 1;
    min-height: 0;
    margin-top: 5px;
  }
}
</style>