<template>
  <div>
    <router-view v-slot="{ Component }">
      <transition name="fade">
        <component :is="Component" v-if="flag" />
      </transition>
    </router-view>
  </div>
</template>

<script setup lang="ts">
defineOptions({
  name: 'mains',
})
import { watch, ref, nextTick } from 'vue'
import useLayoutSettingStore from '@/store/modules/layout_setting'
const layoutSettingStore = useLayoutSettingStore()
const flag = ref(true)
//刷新页面业务实现 监听refresh状态变化
watch(
  () => layoutSettingStore.refresh,
  () => {
    flag.value = false
    nextTick(() => {
      flag.value = true
    })
  },
)
</script>

<style scoped>
.fade-enter-from {
  opacity: 0;
  transform: scale(0);
}

.fade-enter-active {
  transition: all 0.6s ease;
}

.fade-enter-to {
  opacity: 1;
  transform: scale(1);
}
</style>
