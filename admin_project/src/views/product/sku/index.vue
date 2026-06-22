<template>
  <el-card>
    <el-table border style="margin: 10px 0" :data="skuArr">
      <el-table-column label="序号" type="index" align="center" width="80px"></el-table-column>
      <el-table-column label="名称" show-overflow-tooltip width="150px" prop="skuName"></el-table-column>
      <el-table-column label="描述" show-overflow-tooltip width="150px" prop="skuDesc"></el-table-column>
      <el-table-column label="图片" width="150px">
        <template #default="{ row }">
          <img :src="row.skuDefaultImg" alt="" style="width: 100px; height: 100px;">
        </template>
      </el-table-column>
      <el-table-column label="重量" width="150px" prop="weight"></el-table-column>
      <el-table-column label="价格" width="150px" prop="price"></el-table-column>
      <el-table-column label="操作" width="250px" fixed="right">
        <template #default="{ row }">
          <el-button type="primary" size="small" :icon="row.isSale === 1 ? 'Bottom' : 'Top'"
            @click="updataSale(row)"></el-button>
          <el-button type="danger" size="small" icon="Edit"></el-button>
          <el-button type="info" size="small" icon="InfoFilled" @click="findSku(row)"></el-button>
          <el-popconfirm :title="`确认删除${row.skuName}吗？`" @confirm="deleteSpu(row.id)">
            <template #reference>
              <el-button type="success" size="small" icon="Delete"></el-button>
            </template>
          </el-popconfirm>
        </template>
      </el-table-column>
    </el-table>
    <el-pagination v-model:current-page="pageNo" v-model:page-size="pageSize" :page-sizes="[10, 20, 30, 40]"
      :background="true" layout="prev, pager, next, jumper, ->, sizes, total" :total="total" @current-change="getHasSku"
      @size-change="handler" />

    <!-- 抽屉栏: 查看SKU详情 -->
    <!-- 抽屉栏: 查看SKU详情 -->
    <el-drawer v-model="drawer" direction="rtl" size="50%" :with-header="false">
      <template #default>
        <div class="sku-drawer">
          <!-- 自定义 header -->
          <div class="drawer-header">
            <div class="header-left">
              <span class="sku-badge">SKU</span>
              <h3>商品详情</h3>
            </div>
            <el-button text circle @click="drawer = false">
              <el-icon>
                <Close />
              </el-icon>
            </el-button>
          </div>

          <div class="drawer-body">
            <!-- 基本信息 -->
            <div class="info-section">
              <div class="field-row">
                <span class="field-label">商品名称</span>
                <span class="field-value">{{ skuInfo.skuName }}</span>
              </div>
              <div class="field-row">
                <span class="field-label">商品描述</span>
                <span class="field-value muted">{{ skuInfo.skuDesc }}</span>
              </div>
              <div class="field-row">
                <span class="field-label">售价</span>
                <span class="price-value">
                  <span class="price-num">{{ skuInfo.price }}</span>
                  <span class="price-unit">元</span>
                </span>
              </div>
            </div>

            <el-divider />

            <!-- 基础规格 -->
            <div class="section">
              <p class="section-label">基础规格</p>
              <div class="meta-grid">
                <div class="meta-card">
                  <p class="meta-label">重量</p>
                  <p class="meta-val">{{ skuInfo.weight }} kg</p>
                </div>
                <div class="meta-card">
                  <p class="meta-label">三级分类</p>
                  <p class="meta-val">{{ skuInfo.category3Id }}</p>
                </div>
                <div class="meta-card">
                  <p class="meta-label">SPU ID</p>
                  <p class="meta-val">{{ skuInfo.spuId }}</p>
                </div>
                <div class="meta-card">
                  <p class="meta-label">品牌 ID</p>
                  <p class="meta-val">{{ skuInfo.tmId }}</p>
                </div>
              </div>
            </div>

            <el-divider />

            <!-- 平台属性 -->
            <div class="section">
              <p class="section-label">平台属性</p>
              <div class="tags-wrap">
                <el-tag v-for="item in skuInfo.skuAttrValueList" :key="item.id" type="info" class="attr-tag">
                  <span class="tag-key">{{ item.attrName }}</span>
                  <span class="tag-dot">·</span>
                  <span class="tag-val">{{ item.valueName }}</span>
                </el-tag>
              </div>
            </div>

            <!-- 销售属性 -->
            <div class="section">
              <p class="section-label">销售属性</p>
              <div class="tags-wrap">
                <el-tag v-for="item in skuInfo.skuSaleAttrValueList" :key="item.id" type="success" class="attr-tag">
                  <span class="tag-key">{{ item.saleAttrName }}</span>
                  <span class="tag-dot">·</span>
                  <span class="tag-val">{{ item.saleAttrValueName }}</span>
                </el-tag>
              </div>
            </div>
            <el-divider />
            <!-- 图片 -->
            <div class="section">
              <p class="section-label">商品图片</p>
              <div class="image-gallery">
                <div v-for="(img, index) in skuInfo.skuImageList" :key="img.id" class="img-card"
                  :class="{ 'is-main': img.isDefault === 1 }">
                  <el-image :src="img.imgUrl" fit="cover" style="width:100%;height:100%;border-radius:7px" />
                  <span v-if="img.isDefault === 1" class="main-badge">默认</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </template>
    </el-drawer>
  </el-card>
</template>

<script lang="ts" setup>
import { ref, onMounted, reactive } from 'vue'
import { ElMessage } from 'element-plus'
import { reqSkuList, reqSaleSale, reqCancelSale, reqSkuInfo, reqDeleteSpu } from '@/api/product/sku'
import type { SkuResponseData, SkuData } from '@/api/product/sku/type'
import { ElMessageBox } from 'element-plus'
import type { SkuInfoData } from '@/api/product/spu/type'
const drawer = ref(false)
const skuInfo = ref<any>({
  // category3Id: '',
  // spuId: '',
  // tmId: '',
  // skuName: '',
  // price: '',
  // weight: '',
  // skuDesc: '',
  // skuDefaultImg: '',
})
const findSku = async (row: SkuData) => {
  drawer.value = true
  let result: any = await reqSkuInfo(row.id as number)
  skuInfo.value = result.data
  console.log(skuInfo.value)
}
const pageNo = ref<number>(1)
const pageSize = ref<number>(10)
const total = ref<number>(400)
const skuArr = ref<SkuData[]>([])
const getHasSku = async (pager = 1) => {
  pageNo.value = pager
  try {
    let res = await reqSkuList(pageNo.value, pageSize.value)
    if (res.code === 200) {
      skuArr.value = res.data.records
      total.value = res.data.total
    }
  } catch (error) {
    ElMessage({ type: 'error', message: '获取SKU列表失败' })
  }
}
const handler = (pagesizes: number) => {
  getHasSku(pageNo.value)
}
const updataSale = async (row: SkuData) => {
  if (row.isSale === 1) {
    await reqCancelSale(row.id as number)
    row.isSale = 0
    ElMessage({ message: '下架成功', type: 'success' })
  } else {
    await reqSaleSale(row.id as number)
    row.isSale = 1
    ElMessage({ message: '上架成功', type: 'success' })
  }
}
const deleteSpu = async (row: SkuData) => {
  await reqDeleteSpu(row.id as number)
  ElMessage({ message: '删除成功', type: 'success' })
  getHasSku()
}
onMounted(() => {
  getHasSku()
})
</script>

<style scoped>
.sku-drawer {
  display: flex;
  flex-direction: column;
  height: 100%;
  background: #fff;
}

/* Header */
.drawer-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 24px 16px;
  border-bottom: 1px solid #f0f0f0;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 10px;
}

.sku-badge {
  background: #e6f1fb;
  color: #0c447c;
  font-size: 11px;
  font-weight: 500;
  padding: 3px 8px;
  border-radius: 4px;
}

.drawer-header h3 {
  font-size: 16px;
  font-weight: 500;
  color: #1a1a1a;
  margin: 0;
}

/* Body */
.drawer-body {
  flex: 1;
  overflow-y: auto;
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

/* 基本信息 */
.info-section {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.field-row {
  display: grid;
  grid-template-columns: 80px 1fr;
  gap: 12px;
  align-items: flex-start;
}

.field-label {
  font-size: 13px;
  color: #909399;
  padding-top: 1px;
}

.field-value {
  font-size: 14px;
  color: #1a1a1a;
  line-height: 1.5;
}

.field-value.muted {
  color: #606266;
}

.price-value {
  display: flex;
  align-items: baseline;
  gap: 3px;
}

.price-num {
  font-size: 22px;
  font-weight: 500;
  color: #d85a30;
}

.price-unit {
  font-size: 13px;
  color: #909399;
}

/* 分区 */
.section {
  padding: 4px 0 8px;
}

.section-label {
  font-size: 12px;
  font-weight: 500;
  color: #909399;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  margin-bottom: 10px;
}

/* 规格卡片 */
.meta-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

.meta-card {
  background: #f5f7fa;
  border-radius: 8px;
  padding: 10px 12px;
}

.meta-label {
  font-size: 11px;
  color: #909399;
  margin-bottom: 4px;
}

.meta-val {
  font-size: 13px;
  font-weight: 500;
  color: #1a1a1a;
}

/* 标签 */
.tags-wrap {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.attr-tag {
  display: inline-flex;
  align-items: center;
  gap: 3px;
}

.tag-key {
  color: #909399;
}

.tag-dot {
  color: #c0c4cc;
}

.tag-val {
  font-weight: 500;
}

/* 图片 */
.image-gallery {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}

.img-card {
  position: relative;
  border-radius: 8px;
  border: 1px solid #ebeef5;
  aspect-ratio: 1;
  overflow: hidden;
  background: #f5f7fa;
  transition: border-color 0.15s;
}

.img-card:hover {
  border-color: #c0c4cc;
}

.img-card.is-main {
  border-color: #378add;
}

.main-badge {
  position: absolute;
  top: 6px;
  left: 6px;
  font-size: 10px;
  background: #378add;
  color: #fff;
  padding: 2px 6px;
  border-radius: 3px;
}
</style>