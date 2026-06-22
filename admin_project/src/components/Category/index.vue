<template>
  <el-card>
    <el-form :inline="true" class="demo-form-inline">
      <el-form-item label="一级分类">
        <el-select
          v-model="categoryStore.c1id"
          @change="getCategory2"
          :disabled="scene == 1"
        >
          <!-- eslint-disable-next-line vue/no-unused-vars -- 忽略未使用变量的警告 -->
          <el-option
            v-for="(c1, index) in categoryStore.category1List"
            :key="c1.id"
            :label="c1.name"
            :value="c1.id"
          >
            {{ c1.name }}
          </el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="二级分类">
        <el-select
          v-model="categoryStore.c2id"
          @change="getCategory3"
          :disabled="scene == 1"
        >
          <!-- eslint-disable-next-line vue/no-unused-vars -->
          <el-option
            v-for="(c2, index) in categoryStore.category2List"
            :key="c2.id"
            :label="c2.name"
            :value="c2.id"
          >
            {{ c2.name }}
          </el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="三级分类">
        <el-select v-model="categoryStore.c3id" :disabled="scene == 1">
          <!-- eslint-disable-next-line vue/no-unused-vars -->
          <el-option
            v-for="(c3, index) in categoryStore.category3List"
            :key="c3.id"
            :label="c3.name"
            :value="c3.id"
          >
            {{ c3.name }}
          </el-option>
        </el-select>
      </el-form-item>
    </el-form>
  </el-card>
</template>

<script lang="ts" setup>
import { onMounted } from 'vue'
// 引入分类仓库组件
import useCategoryStore from '@/store/modules/Category'
const categoryStore = useCategoryStore()
//组件挂载:
onMounted(() => {
  categoryStore.getC1()
})
// 二级分类
const getCategory2 = () => {
  //改变时候清空展示二级三级列表
  categoryStore.c2id = ''
  categoryStore.category2List = []
  categoryStore.c3id = ''
  categoryStore.getC2()
}
// 三级分类
const getCategory3 = () => {
  //改变时候清空展示三级列表
  categoryStore.c3id = ''
  categoryStore.category3List = []
  categoryStore.getC3()
}
defineProps(['scene'])
</script>

<style scoped>
.demo-form-inline .el-input {
  --el-input-width: 220px;
}

.demo-form-inline .el-select {
  --el-select-width: 220px;
}
</style>
