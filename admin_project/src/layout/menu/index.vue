<template>
  <template v-for="(item, index) in menulist" :key="item.path">
    <!-- 一级菜单没有子路由时 -->
    <el-menu-item
      v-if="!item.children && !item.meta?.hidden"
      :index="item.path"
      @click="goRoute"
    >
      <el-icon>
        <component :is="item.meta?.icon" />
      </el-icon>
      <template #title>
        <span>{{ item.meta?.title }}</span>
      </template>
    </el-menu-item>
    <!-- 路由有子路由时且只有一个子路由时 -->
    <el-menu-item
      v-else-if="
        item.children &&
        item.children.length === 1 &&
        !item.children[0].meta?.hidden
      "
      :index="item.children[0].path"
      @click="goRoute($event)"
    >
      <el-icon>
        <component :is="item.children[0].meta?.icon" />
      </el-icon>
      <template #title>
        <span>{{ item.children[0].meta?.title }}</span>
      </template>
    </el-menu-item>
    <!-- 路由有子路由时且有子路由多个时 -->
    <el-sub-menu
      v-else-if="
        item.children && item.children.length > 1 && !item.meta?.hidden
      "
      :index="item.path"
    >
      <template #title>
        <el-icon>
          <component :is="item.meta?.icon" />
        </el-icon>
        <span>{{ item.meta?.title }}</span>
      </template>
      <!-- 递归调用自身，只传递未隐藏的子路由 -->
      <Menus
        :menulist="item.children.filter((child: any) => !child.meta?.hidden)"
      ></Menus>
    </el-sub-menu>
  </template>
</template>

<script setup lang="ts" name="Menus">
import { useRouter } from 'vue-router'
defineProps(['menulist'])
const $router = useRouter()
const goRoute = (item: any) => {
  $router.push(item.index)
}
</script>

<script lang="ts">
export default {
  name: 'Menus',
}
</script>

<style lang="scss" scoped>
.menu {
  width: 100%;
}
</style>
