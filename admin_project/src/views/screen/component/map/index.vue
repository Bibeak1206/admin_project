<template>
  <div class="box" ref="map"></div>
</template>

<script setup lang="ts" name="Map">
import * as echarts from 'echarts'
import { onMounted, ref } from 'vue'
import chinaJson from './china.json'

let map = ref()

echarts.registerMap('china', chinaJson as any)

onMounted(() => {
  echarts.init(map.value).setOption({
    geo: {
      map: 'china',
      roam: true,
      zoom: 1.2,
      label: {
        show: true,
        color: '#fff',
        fontSize: 12,
      },
      top: 100,
      itemStyle: {
        borderColor: 'rgba(0, 255, 236, 1)',
        borderWidth: 1,
        areaColor: {
          type: 'radial',
          x: 0.5,
          y: 0.5,
          r: 0.8,
          colorStops: [
            { offset: 0, color: 'rgba(0, 255, 236, 0)' },
            { offset: 1, color: 'rgba(0, 255, 236, .2)' },
          ],
          globalCoord: false,
        },
        shadowBlur: 10,
      },
      emphasis: {
        label: {
          fontSize: 30,
          color: '#fff',
        },
      },
    },
    grid: {
      top: 0,
      bottom: 0,
      left: 0,
      right: 0,
    },
    series: [
      {
        type: 'lines',
        data: [
          {
            coords: [
              [116.405285, 39.904989],
              [120.153576, 30.272152],
            ],
          },
          {
            coords: [
              [104.065735, 30.659462],
              [113.280637, 23.125178],
            ],
          },
        ],
        lineStyle: {
          color: '#fff',
          width: 5,
          curveness: 0.2,
        },
        effect: {
          show: true,
          period: 2,
          trailLength: 0.2,
          symbol: 'arrow',
          symbolSize: 20,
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
}
</style>
