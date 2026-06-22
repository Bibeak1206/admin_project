<template>
  <div class="container">
    <div class="screen" ref="screen">
      <div class="top">
        <Top />
      </div>
      <div class="bottom">
        <div class="left">
          <Tourist class="tourist" />
          <Gender class="sex" />
          <Age class="age" />
        </div>
        <div class="center">
          <Map class="map" />
          <Line class="line" />
        </div>
        <div class="right">
          <Rank class="rank" />
          <Year class="year" />
          <Counter class="counter" />
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts" name="Screen">
import { ref, onMounted } from 'vue'
import Top from './component/top/top.vue'
import Gender from './component/gender/gender.vue'
import Tourist from './component/tourist/tourist.vue'
import Age from './component/age/age.vue'
import Map from './component/map/index.vue'
import Line from './component/line/index.vue'
import Rank from './component/rank/index.vue'
import Year from './component/year/index.vue'
import Counter from './component/counter/index.vue'

const screen = ref()

const getScale = (w = 1920, h = 1080) => (Math.min(window.innerWidth / w, window.innerHeight / h))
onMounted(() => {
  screen.value.style.transform = `scale(${getScale()}) translate(-50%, -50%)`
})
window.onresize = () => {
  screen.value.style.transform = `scale(${getScale()}) translate(-50%, -50%)`
}
</script>
<style scoped lang="scss">
.container {
  position: fixed;
  left: 0;
  top: 0;
  width: 100vw;
  height: 100vh;
  background: url(./images/bg.png) no-repeat;
  background-size: cover;

  .screen {
    position: fixed;
    width: 1920px;
    height: 1080px;
    top: 50%;
    left: 50%;
    transform-origin: left top;

    .top {
      width: 100%;
      height: 40px;
    }

    .bottom {
      display: flex;

      .left {
        flex: 1;
        height: 1040px;
        display: flex;
        flex-direction: column;

        .tourist {
          flex: 1.5;
        }

        .sex {
          flex: 1;
        }

        .age {
          flex: 1;
        }
      }

      .center {
        flex: 2.5;
        height: 1040px;
        display: flex;
        flex-direction: column;
        margin: 0 10px;

        .map {
          flex: 3;
        }

        .line {
          flex: 1.2;
          margin-bottom: 10px;
        }
      }

      .right {
        flex: 1;
        height: 1040px;
        display: flex;
        flex-direction: column;

        .rank {
          flex: 1.5;
        }

        .year {
          flex: 1;
        }

        .counter {
          flex: 1;
        }
      }
    }
  }
}
</style>
