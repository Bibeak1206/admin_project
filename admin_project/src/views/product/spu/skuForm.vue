<template>
  <el-card>
    <el-form label-width="auto" label-position="right">
      <el-form-item label="SKU名称">
        <el-input placeholder="SKU名称" v-model="skuParams.skuName"></el-input>
      </el-form-item>
      <el-form-item label="价格(元)">
        <el-input placeholder="价格(元)" type="number" v-model="skuParams.price"></el-input>
      </el-form-item>
      <el-form-item label="重量(g)">
        <el-input placeholder="重量(g)" type="number" v-model="skuParams.weight"></el-input>
      </el-form-item>
      <el-form-item label="SKU描述">
        <el-input type="textarea" placeholder="SKU描述" v-model="skuParams.skuDesc"></el-input>
      </el-form-item>

      <!-- 平台属性 -->
      <el-form-item label="平台属性">
        <el-form inline>
          <el-form-item v-for="item in attrArr" :key="item.id" :label="item.attrName">
            <el-select placeholder="请选择" style="width: 200px;" v-model="item.attrIdAndValueId">
              <el-option v-for="opt in item.attrValueList" :key="opt.id" :label="opt.valueName"
                :value="`${item.id}:${opt.id}`"></el-option>
            </el-select>
          </el-form-item>
        </el-form>
      </el-form-item>

      <!-- 销售属性 -->
      <el-form-item label="销售属性">
        <el-form inline>
          <el-form-item v-for="item in saleAttr" :key="item.id" :label="item.saleAttrName">
            <el-select placeholder="请选择" style="width: 200px;" v-model="item.saleIdAndValueId">
              <el-option v-for="opt in item.spuSaleAttrValueList" :key="opt.id" :label="opt.saleAttrValueName"
                :value="`${item.id}:${opt.id}`">
              </el-option>
            </el-select>
          </el-form-item>
        </el-form>
      </el-form-item>

      <!-- 图片列表 -->
      <el-form-item label="图片名称">
        <el-table border :data="imgArr" ref="table">
          <el-table-column type="selection" width="80px" align="center"></el-table-column>
          <el-table-column label="图片" align="center">
            <template #default="{ row }">
              <img :src="getImageUrl(row.imgUrl)" alt="" style="width: 80px; height: 80px;">
            </template>
          </el-table-column>
          <el-table-column label="名称" align="center" prop="imgName"></el-table-column>
          <el-table-column label="操作" align="center">
            <template #default="{ row }">
              <el-button type="info" size="small" @click="handler(row)">设置默认值</el-button>
            </template>
          </el-table-column>
        </el-table>
      </el-form-item>

      <!-- 操作按钮 -->
      <el-form-item label=" ">
        <el-button type="primary" @click="save">保存</el-button>
        <el-button @click="cancel">取消</el-button>
      </el-form-item>
    </el-form>
  </el-card>
</template>

<script setup lang="ts">
import { reqAttr } from '@/api/product/attr'
import { reqSpuImageList, reqSpuSaleAttrList, reqAddSku } from '@/api/product/spu'
import { ref, reactive } from 'vue'
import type { SkuData } from '@/api/product/spu/type'
import { ElMessage } from 'element-plus'
import { getImageUrl } from '@/utils/image'

const skuParams = reactive<SkuData>({
  category3Id: '',
  spuId: '',
  tmId: '',
  skuName: '',
  price: 0,
  weight: 0,
  skuDesc: '',
  skuAttrValueList: [],
  skuSaleAttrValueList: [],
  skuDefaultImg: '',
})
const attrArr = ref<any[]>([])
const saleAttr = ref<any[]>([])
const imgArr = ref<any[]>([])
const table = ref<any>()

const emit = defineEmits(['changeScene'])

// 设置默认图片的方法回调
const handler = (row: any) => {
  // 点击的时候，全部图片的复选框不勾选
  imgArr.value.forEach((item: any) => {
    table.value.toggleRowSelection(item, false)
  })
  // 选中的图片才勾选
  table.value.toggleRowSelection(row, true)

  // 收集图片地址
  skuParams.skuDefaultImg = row.imgUrl
}

// 收集数据并展示
const initSkuData = async (c1id: number | string, c2id: number | string, spu: any) => {
  // 收集基础数据
  skuParams.category3Id = spu.category3Id
  skuParams.spuId = spu.id
  skuParams.tmId = spu.tmId
  skuParams.skuDefaultImg = ''

  // 并行请求
  let [result, result1, result2] = await Promise.all([
    reqAttr(c1id, c2id, spu.category3Id),
    reqSpuImageList(spu.id),
    reqSpuSaleAttrList(spu.id),
  ])

  attrArr.value = result.data
  imgArr.value = result1.data
  saleAttr.value = result2.data

  // 自动设置第一张图片为默认图片
  if (imgArr.value.length > 0) {
    skuParams.skuDefaultImg = imgArr.value[0].imgUrl
  }
}

// 保存按钮的方法
const save = async () => {
  // 整理参数
  // 平台属性
  skuParams.skuAttrValueList = attrArr.value.reduce((prev: any, next: any) => {
    if (next.attrIdAndValueId) {
      let [attrId, valueId] = next.attrIdAndValueId.split(':')
      prev.push({
        attrId,
        valueId,
      })
    }
    return prev
  }, [])

  // 销售属性
  skuParams.skuSaleAttrValueList = saleAttr.value.reduce((prev: any, next: any) => {
    if (next.saleIdAndValueId) {
      let [saleAttrId, saleAttrValueId] = next.saleIdAndValueId.split(':')
      prev.push({
        saleAttrId,
        saleAttrValueId,
      })
    }
    return prev
  }, [])

  // 添加SKU的请求
  let result: any = await reqAddSku(skuParams)
  if (result.code == 200) {
    ElMessage({
      type: 'success',
      message: '添加SKU成功',
    })
    // 通知父组件切换场景为0
    emit('changeScene', 0)
  } else {
    ElMessage({
      type: 'error',
      message: '添加SKU失败',
    })
  }
}

const cancel = () => {
  emit('changeScene', 0)
}

defineExpose({
  initSkuData,
})
</script>

<style scoped></style>
