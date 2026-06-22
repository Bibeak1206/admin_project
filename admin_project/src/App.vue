<!-- ========== 根组件 ========== -->
<!-- 职责：最外层容器，仅承载 <router-view> 渲染当前路由对应的页面组件 -->
<template>
  <div>
    <router-view></router-view>
  </div>
</template>

<script setup lang="ts">
// 根组件无需额外逻辑，路由切换由 <router-view> 自动处理
</script>
<style scoped></style>
