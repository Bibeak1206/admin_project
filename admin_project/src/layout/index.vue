<template>
  <div class="layout_container">
    <!-- 侧边栏 -->
    <div class="layout_slider" :class="{ fold: fold }">
      <logo></logo>
      <el-scrollbar class="scrollbar">
        <el-menu :collapse-transition="false" :collapse="fold" :default-active="$route.path" background-color="#3A4A3C"
          text-color="#F5F0E8" active-text-color="#C4725E">
          <Menu :menulist="userStore.menuRoutes"></Menu>
        </el-menu>
      </el-scrollbar>
    </div>

    <!-- 导航栏 -->
    <div class="layout_navigation" :class="{ fold: fold }">
      <Navigation></Navigation>
    </div>
    <!-- 内容展示区 -->
    <div class="layout_main" :class="{ fold: fold }">
      <Main></Main>
    </div>
  </div>
</template>

<script setup lang="ts">
defineOptions({
  name: 'Layout',
})
import Logo from './logo/logo.vue'
import Menu from './menu/index.vue'
import useUserStore from '@/store/modules/user'
import Main from './main/index.vue'
import Navigation from './navigation/index.vue'
import { useRoute } from 'vue-router'
import useLayoutSettingStore from '@/store/modules/layout_setting'
import { storeToRefs } from 'pinia'
import { onMounted } from 'vue'

const $route = useRoute()
const layoutSettingStore = useLayoutSettingStore()
const { fold } = storeToRefs(layoutSettingStore)

let userStore = useUserStore()

onMounted(() => {
  userStore.UserInfo()
})
</script>

<style scoped lang="scss">
.layout_container {
  width: 100%;
  height: 100vh;
}

.layout_slider {
  width: $base-menu-width;
  height: 100vh;
  background-color: $bg-sidebar;
  color: #F5F0E8;
  transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1);

  .scrollbar {
    height: calc(100vh - 50px);
    width: 100%;

    :deep(.el-menu) {
      border-right: none;
    }
  }

  &.fold {
    width: $base-menu-fold-width;
  }
}

.layout_navigation {
  position: fixed;
  top: 0;
  left: $base-menu-width;
  width: calc(100% - $base-menu-width);
  height: $base-navigation-height;
  background: rgba(250, 248, 245, 0.85);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid rgba(232, 220, 200, 0.4);
  z-index: 100;
  transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1);

  &.fold {
    left: $base-menu-fold-width;
    width: calc(100% - $base-menu-fold-width);
  }
}

.layout_main {
  position: absolute;
  left: $base-menu-width;
  top: $base-navigation-height;
  width: calc(100% - $base-menu-width);
  height: calc(100vh - $base-navigation-height);
  background-color: $off-white;
  padding: 20px;
  box-sizing: border-box;
  overflow: auto;
  transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1);

  &.fold {
    left: $base-menu-fold-width;
    width: calc(100% - $base-menu-fold-width);
  }
}
</style>

<style lang="scss">
.el-menu--popup {
  background-color: #3A4A3C !important;
  padding: 0 !important;
}

.el-menu--popup .el-menu-item,
.el-menu--popup .el-sub-menu__title {
  color: #F5F0E8 !important;
  background-color: transparent !important;
}

.el-menu--popup .el-menu-item:hover,
.el-menu--popup .el-sub-menu__title:hover {
  color: #C4725E !important;
  background-color: rgba(143, 168, 138, 0.1) !important;
}

.el-menu--popup .el-menu-item.is-active {
  color: #C4725E !important;
}
</style>
