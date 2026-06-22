<template>
  <!-- SVG图标组件：用于显示src/assets/icons目录下的图标 -->
  <div>
    <!-- svg标签：图标外层容器，通过style动态设置宽高 -->
    <svg :style="{ width, height }">
      <!-- use标签：引用SVG雪碧图中的图标 -->
      <!-- xlink:href属性：指定要使用的图标，格式为#icon-图标文件名 -->
      <!-- fill属性：设置图标的填充颜色 -->
      <use :xlink:href="prefix + name" :fill="color"></use>
    </svg>
  </div>
</template>

<script setup lang="ts">
// 定义组件props属性

defineProps({
  // xlink:href属性值的前缀，默认为#icon-
  prefix: {
    type: String,
    default: '#icon-',
  },
  // svg矢量图的名字（对应src/assets/icons目录下的文件名）
  name: String,
  // svg图标的填充颜色
  color: {
    type: String,
    default: '',
  },
  // svg图标的宽度
  width: {
    type: String,
    default: '16px',
  },
  // svg图标的高度
  height: {
    type: String,
    default: '16px',
  },
})
</script>

<style scoped></style>
