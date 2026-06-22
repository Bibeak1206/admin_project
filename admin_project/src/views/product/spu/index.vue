<template>
  <category :scene="scene"></category>
  <!-- 商品SPU -->
  <el-card style="margin: 10px 0">
    <div v-show="scene == 0">
      <el-button type="primary" icon="Plus" size="default" :disabled="!categoryStore.c3id" @click="addSpu">
        添加SPU
      </el-button>
      <el-table style="margin: 10px 0px" border :data="records">
        <el-table-column label="序号" type="index" align="center" width="80"></el-table-column>
        <el-table-column label="SPU名称" prop="spuName"></el-table-column>
        <el-table-column label="SPU描述" prop="description" show-overflow-tooltip></el-table-column>
        <el-table-column label="SPU操作" width="250">
          <template #default="{ row, $index }">
            <el-button type="primary" size="small" icon="Plus" title="添加SKU" @click="addSku(row)"></el-button>
            <el-button type="warning" size="small" icon="Edit" title="修改SPU" @click="updateSpu(row)"></el-button>
            <el-button type="info" size="small" icon="InfoFilled" title="查看SKU列表" @click="viewSkuList(row)"></el-button>
            <el-popconfirm :title="`确定删除${row.spuName}?`" @confirm="deleteSpu(row)">>
              <template #reference>
                <el-button type="danger" size="small" icon="Delete" title="删除SPU"></el-button>
              </template>
            </el-popconfirm>
          </template>
        </el-table-column>
      </el-table>
      <!-- 分页器 -->
      <el-pagination v-model:current-page="pageNo" v-model:page-size="pageSize" :page-sizes="[3, 5, 7, 9]"
        :background="true" layout="prev, pager, next, jumper, ->, sizes, total" :total="total"
        @current-change="getHasSpu" @size-change="changePageSize" />
    </div>
    <!-- 商品Spu -->
    <spuForm ref="spuFormRef" v-show="scene == 1" @changeScene="changeScene"></spuForm>
    <!-- 修改商品Sku -->
    <skuForm ref="sku" v-show="scene == 2" @changeScene="changeScene"></skuForm>
    <!-- dialog -->
    <el-dialog v-model="show" title="SKU列表" width="50%">
      <el-table style="margin: 10px 0px" border :data="skuArr">
        <el-table-column label="名字" prop="skuName" align="center" width="80"></el-table-column>
        <el-table-column label="价格" prop="price"></el-table-column>
        <el-table-column label="重量" prop="weight"></el-table-column>
        <el-table-column label="图片" prop="">
          <template #default="{ row }">
            <img :src="row.skuDefaultImg" style="width: 50px; height: 50px; object-fit: fill;" />
          </template>
        </el-table-column>
      </el-table>
    </el-dialog>
  </el-card>
</template>

<script lang="ts" setup>
import { ref, watch } from 'vue'
import { ElMessage } from 'element-plus'
import useCategoryStore from '@/store/modules/Category'
import { reqHasSpu, reqDeleteSpu, reqSkuList } from '@/api/product/spu'
import request from '@/utils/request'
import type {
  HasSpuResponseData,
  Records,
  SpuData,
  SkuData,
} from '@/api/product/spu/type'
import skuForm from './skuForm.vue'
import spuForm from './spuForm.vue'

const categoryStore = useCategoryStore()
const spuFormRef = ref<any>()
const sku = ref<any>()
const scene = ref<number>(0)
// 分页器相关数据
const records = ref<Records>([])
let pageNo = ref<number>(1)
let pageSize = ref<number>(3)
const show = ref<boolean>(false)
//存储总记录数
let total = ref<number>(0)
// 添加SPU
const addSpu = () => {
  scene.value = 1
  // 调用 spuForm 的 initAddSpu 方法，传入三级分类 id
  spuFormRef.value.initAddSpu(categoryStore.c3id)
}
// 修改SPU
const updateSpu = (row: SpuData) => {
  scene.value = 1
  // 调用spuForm组件的方法
  spuFormRef.value.initHasSpu(row)
}
// 添加SKU
const addSku = (row: SpuData) => {
  scene.value = 2
  sku.value.initSkuData(categoryStore.c1id, categoryStore.c2id, row)
}
const skuArr = ref<SkuData[]>([])
// 查看SKU列表
const viewSkuList = async (row: SpuData) => {

  const result = await reqSkuList(row.id as number)
  console.log(result)

  if (result.code === 200) {
    skuArr.value = result.data
    show.value = true

  } else {
    ElMessage.error('查询失败')
  }

}
// 删除SPU
const deleteSpu = async (row: SpuData) => {
  const result = await reqDeleteSpu(row.id as number)

  if (result.code === 200) {
    ElMessage.success('删除成功')
    getHasSpu(records.value.length === 1 ? pageNo.value - 1 : pageNo.value)
  } else {
    ElMessage.error('删除失败')
  }
}
watch(
  () => categoryStore.c3id,
  () => {
    // 组件挂载时, 刷新SPU列表
    if (!categoryStore.c3id) return
    getHasSpu()
  },
)
const getHasSpu = async (pager = 1) => {
  let result: HasSpuResponseData = await reqHasSpu(
    pageNo.value,
    pageSize.value,
    categoryStore.c3id,
  )
  // 分页器相关数据
  pageNo.value = pager
  if (result.code === 200) {
    records.value = result.data.records
    total.value = result.data.total
  }
}
// 分页器相关数据
const changePageSize = () => {
  getHasSpu()
}
// 切换场景
const changeScene = (number: number) => {
  scene.value = number
  getHasSpu()
}
</script>

<style scoped></style>
