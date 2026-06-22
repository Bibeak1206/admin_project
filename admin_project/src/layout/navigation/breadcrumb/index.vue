<template>
  <el-icon style="margin-right: 10px; color: #8FA88A; cursor: pointer;" @click="changeIcon">
    <component :is="fold ? 'Fold' : 'Expand'"></component>
  </el-icon>
  <el-breadcrumb :separator-icon="ArrowRight">
    <el-breadcrumb-item v-for="(item, index) in $route.matched" :key="index" v-show="item.meta.title" :to="item.path">
      <el-icon style="margin: 0px 2px">
        <component :is="item.meta.icon"></component>
      </el-icon>
      <span>{{ item.meta.title }}</span>
    </el-breadcrumb-item>
  </el-breadcrumb>
</template>
<script setup lang="ts">
defineOptions({
  name: 'Breadcrumb',
})
import { useRoute } from 'vue-router'
import { ArrowRight } from '@element-plus/icons-vue'
import useLayoutSettingStore from '@/store/modules/layout_setting'
import { storeToRefs } from 'pinia'

const layoutSettingStore = useLayoutSettingStore()
const { fold } = storeToRefs(layoutSettingStore)
const $route = useRoute()
const changeIcon = () => {
  fold.value = !fold.value
}
</script>

<style scoped>
:deep(.el-breadcrumb__inner) {
  color: #8A8278 !important;
}

:deep(.el-breadcrumb__inner.is-link:hover) {
  color: #C4725E !important;
}

:deep(.el-breadcrumb__separator) {
  color: #B5AFA7 !important;
}
</style>
