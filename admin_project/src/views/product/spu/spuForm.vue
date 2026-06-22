// ========== SPU 表单组件 ==========
// 1. 基本信息：SPU名称、品牌、描述
// 2. 商品图片上传
// 3. 销售属性配置（如颜色、尺寸等）
// 4. 销售属性值管理（如红色、蓝色、S码、M码等）
<template>
  <el-form :model="spuParams" label-width="120px" :rules="rules" ref="formRef">
    <!-- 基本信息 -->
    <el-divider>基本信息</el-divider>

    <el-form-item label="SPU名称" prop="spuName">
      <el-input placeholder="请输入SPU名称" v-model="spuParams.spuName" maxlength="50" show-word-limit></el-input>
    </el-form-item>

    <el-form-item label="SPU品牌" prop="tmId">
      <el-select v-model="spuParams.tmId" placeholder="请选择品牌" style="width: 200px" :loading="loadingBrands">
        <el-option v-for="item in AllTradeMark" :key="item.id" :label="item.tmName" :value="item.id" />
      </el-select>
      <span style="margin-left: 10px; color: #909399;">共 {{ AllTradeMark.length }} 个品牌</span>
    </el-form-item>

    <el-form-item label="SPU描述" prop="description">
      <el-input type="textarea" :rows="4" placeholder="请输入商品描述，介绍产品特点..." v-model="spuParams.description"
        maxlength="500" show-word-limit></el-input>
    </el-form-item>

    <!-- 商品图片 -->
    <el-divider>商品图片</el-divider>
    <el-form-item label="SPU图片" prop="spuImageList">
      <div class="upload-section">
        <el-upload ref="uploadRef" v-model:file-list="imgList" action="/api/admin/product/fileUpload"
          list-type="picture-card" multiple :limit="8" :headers="uploadHeaders"
          :on-exceed="handleExceed" :on-preview="handlePictureCardPreview"
          :on-remove="handleRemove" :before-upload="handleUpload" :on-success="handleUploadSuccess"
          :on-error="handleUploadError">
          <el-icon>
            <Plus />
          </el-icon>
          <template #tip>
            <div class="upload-tip">
              支持 JPG/PNG/GIF 格式，单张不超过 5MB，最多上传 8 张图片
            </div>
          </template>
        </el-upload>
      </div>
      <el-dialog v-model="dialogVisible" title="图片预览" width="60%" center>
        <img :src="dialogImageUrl" alt="预览图片" style="max-width: 100%; max-height: 500px" />
      </el-dialog>
    </el-form-item>

    <!-- 销售属性 -->
    <el-divider>销售属性配置</el-divider>
    <el-form-item label="销售属性">
      <div class="sales-attr-container">
        <!-- 添加销售属性区域 -->
        <div class="add-attr-section">
          <el-select v-model="saleAttrIdAndValueName" :placeholder="unSelectSaleAttr.length
            ? `从下方选择属性并添加值（还剩 ${unSelectSaleAttr.length} 个）`
            : '所有销售属性已添加完毕'
            " style="width: 300px" filterable clearable>
            <el-option v-for="item in unSelectSaleAttr" :key="item.id" :label="item.name"
              :value="`${item.id}:${item.name}`">
              <span>{{ item.name }}</span>
            </el-option>
          </el-select>
          <el-button type="primary" icon="Plus" size="default" style="margin-left: 10px"
            :disabled="!saleAttrIdAndValueName" @click="addSaleAttr">
            添加属性值
          </el-button>
        </div>

        <!-- 销售属性表格 -->
        <el-table v-if="saleAttr.length > 0" :data="saleAttr" border style="margin: 20px 0" max-height="400">
          <el-table-column label="序号" type="index" align="center" width="80" />
          <el-table-column label="销售属性名" width="150">
            <template #default="{ row }">
              <span>{{ row.saleAttrName }}</span>
            </template>
          </el-table-column>
          <el-table-column label="属性值列表">
            <template #default="{ row }">
              <div class="attr-values-container">
                <!-- 已有的属性值（可关闭） -->
                <el-tag v-for="(item, index) in row.spuSaleAttrValueList" :key="item.id" closable
                  @close="removeAttrValue(row, index)" style="margin: 2px 5px 2px 0">
                  {{ item.saleAttrValueName }}
                </el-tag>

                <!-- 添加属性值的输入框 -->
                <el-input v-if="row.flag" v-model="row.saleAttrValue" placeholder="输入属性值后回车或失焦" size="small"
                  style="width: 150px" @blur="addAttrValue(row)" @keyup.enter="addAttrValue(row)" clearable>
                  <template #append>
                    <el-icon class="add-icon" @click="addAttrValue(row)">
                      <Plus />
                    </el-icon>
                  </template>
                </el-input>

                <!-- 添加按钮 -->
                <el-button v-else type="primary" size="small" icon="Plus" @click="toEdit(row)" circle title="添加属性值" />
              </div>
            </template>
          </el-table-column>
          <el-table-column label="操作" width="100" fixed="right">
            <template #default="{ $index }">
              <el-popconfirm title="确定删除该销售属性吗？属性值也会一起删除。" @confirm="removeSaleAttr($index)">
                <template #reference>
                  <el-button type="danger" size="small" icon="Delete" />
                </template>
              </el-popconfirm>
            </template>
          </el-table-column>
        </el-table>
      </div>

    </el-form-item>

    <!-- 操作按钮 -->
    <el-form-item>
      <div class="form-actions">
        <el-button type="primary" size="large" icon="Check" @click="save" :loading="saving" :disabled="!canSave">
          {{ spuParams.id ? '更新 SPU' : '保存 SPU' }}
        </el-button>
        <el-button type="danger" size="large" @click="cancel">
          取消
        </el-button>
      </div>
    </el-form-item>
  </el-form>
</template>

<script setup lang="ts">
import { ref, computed, reactive, nextTick } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Plus } from '@element-plus/icons-vue'
import Sortable from 'sortablejs'
import useUserStore from '@/store/modules/user'
import type {
  SpuData,
  TrademarkData,
  SpuImage,
  HasSaleAttr,
  SaleAttrValue,
  SaleAttr,
} from '@/api/product/spu/type'
// 引入请求:
import {
  reqAllTrademark,
  reqSpuImageList,
  reqSpuSaleAttrList,
  reqAllSaleAttr,
  reqAdd_updateSpu,
} from '@/api/product/spu'

// ========== Props & Emits ==========
const emit = defineEmits(['changeScene'])

// ========== 用户认证 ==========
const userStore = useUserStore()
const uploadHeaders = computed(() => ({
  token: userStore.token || '',
}))

// ========== 响应式数据 ==========
// 表单引用（用于表单验证）
const formRef = ref()
const uploadRef = ref()

// 接口数据
const AllTradeMark = ref<TrademarkData[]>([])
const ImageList = ref<SpuImage[]>([])
const saleAttr = ref<SaleAttr[]>([])
const AllSaleAttr = ref<HasSaleAttr[]>([])

// 表单数据
const spuParams = ref<SpuData>({
  tmId: 0,
  category3Id: '',
  spuName: '',
  description: '',
  spuSaleAttrList: null,
  spuImageList: null,
})

// 图片上传相关
const imgList = ref<any[]>([])
const dialogVisible = ref(false)
const dialogImageUrl = ref('')

// 状态管理
const loadingBrands = ref(false)
const saving = ref(false)

// 销售属性选择
const saleAttrIdAndValueName = ref<string>('')

// ========== 计算属性 ==========
// 未选择的销售属性
const unSelectSaleAttr = computed(() => {
  return AllSaleAttr.value.filter((item) => {
    return !saleAttr.value.some((item1) => item.name === item1.saleAttrName)
  })
})

// 是否可以保存
const canSave = computed(() => {
  return (
    spuParams.value.spuName.trim() &&
    spuParams.value.tmId &&
    saleAttr.value.length > 0
  )
})

// 表单验证规则
const rules = reactive({
  spuName: [
    { required: true, message: '请输入SPU名称', trigger: 'blur' },
    { min: 2, max: 50, message: 'SPU名称长度在2-50个字符之间', trigger: 'blur' }
  ],
  tmId: [
    { required: true, message: '请选择品牌', trigger: 'change' }
  ],
  description: [
    { max: 500, message: '描述不能超过500个字符', trigger: 'blur' }
  ]
})

// ========== 方法 ==========

// ========== 生命周期钩子 ==========

// 已有 SPU —— 加载数据
const initHasSpu = async (spuFormRef: SpuData) => {
  // 重置表单
  await resetForm()

  // 存储当前 SPU 基础信息
  spuParams.value = { ...spuFormRef }

  // 并行请求
  loadingBrands.value = true
  try {
    const [result, result_Img1, result_SaleAttr2, result_AllSaleAttr3] =
      await Promise.all([
        reqAllTrademark(),
        reqSpuImageList(spuFormRef.id as number),
        reqSpuSaleAttrList(spuFormRef.id as number),
        reqAllSaleAttr(),
      ])

    // 赋值
    AllTradeMark.value = result.data
    ImageList.value = result_Img1.data
    saleAttr.value = result_SaleAttr2.data.map((item) => ({
      id: item.id,
      spuId: item.spuId,
      baseSaleAttrId: item.baseSaleAttrId,
      saleAttrName: item.saleAttrName,
      spuSaleAttrValueList: item.spuSaleAttrValueList.map((attr) => ({
        id: attr.id,
        spuId: attr.spuId,
        baseSaleAttrId: attr.baseSaleAttrId,
        saleAttrValueName: attr.saleAttrValueName,
        saleAttrName: attr.saleAttrName,
        isChecked: attr.isChecked,
      })),
      flag: false,
      saleAttrValue: ''
    }))
    AllSaleAttr.value = result_AllSaleAttr3.data

    // 转换图片列表为 el-upload 需要的格式
    imgList.value = ImageList.value.map((item) => ({
      id: item.id,
      name: item.imgName,
      url: item.imgUrl,
    }))
  } finally {
    loadingBrands.value = false
  }
  setupSortable()
}
const initAddSpu = async (c3Id: number | string) => {
  // 重置表单
  await resetForm()

  // 设置分类ID
  spuParams.value.category3Id = c3Id

  // 加载品牌和全部销售属性
  loadingBrands.value = true
  try {
    const [result, resultAllSaleAttr] = await Promise.all([
      reqAllTrademark(),
      reqAllSaleAttr(),
    ])
    AllTradeMark.value = result.data
    AllSaleAttr.value = resultAllSaleAttr.data
  } finally {
    loadingBrands.value = false
  }
  setupSortable()
}

// ========== 表单操作 ==========

// 重置表单
const resetForm = async () => {
  spuParams.value = {
    id: undefined,
    tmId: 0,
    category3Id: '',
    spuName: '',
    description: '',
    spuSaleAttrList: null,
    spuImageList: null,
  }
  imgList.value = []
  saleAttr.value = []
  saleAttrIdAndValueName.value = ''

  // 重新验证表单
  if (formRef.value) {
    await formRef.value.clearValidate()
  }
}

// 保存表单
const save = async () => {
  if (!formRef.value) return

  try {
    // 表单验证
    await formRef.value.validate()

    await ElMessageBox.confirm(
      `确定要${spuParams.value.id ? '更新' : '添加'}SPU吗？`,
      '确认操作',
      {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      }
    )

    saving.value = true

    // 整理参数
    // 1. 照片墙的数据
    spuParams.value.spuImageList = imgList.value.map((item: any) => ({
      id: item.id,
      imgName: item.name || item.url.split('/').pop(),
      imgUrl: (item.response && item.response.data) || item.url,
      spuId: spuParams.value.id || 0,
    }))

    // 2. 销售属性的数据
    spuParams.value.spuSaleAttrList = saleAttr.value.map((item) => ({
      id: item.id,
      spuId: item.spuId,
      baseSaleAttrId: item.baseSaleAttrId,
      saleAttrName: item.saleAttrName,
      spuSaleAttrValueList: item.spuSaleAttrValueList,
    }))

    // 发请求
    const result = await reqAdd_updateSpu(spuParams.value)

    if (result.code === 200) {
      ElMessage({
        type: 'success',
        message: spuParams.value.id ? 'SPU 更新成功！' : 'SPU 添加成功！',
        duration: 3000,
      })

      // 切换场景，通知父组件刷新列表
      emit('changeScene', 0)
    } else {
      ElMessage({
        type: 'error',
        message: result.message || (spuParams.value.id ? '更新失败' : '添加失败'),
      })
    }
  } catch (error: any) {
    if (error !== 'cancel' && error?.action !== 'cancel') {
      console.error('保存失败:', error)
      ElMessage({
        type: 'error',
        message: error.message || '操作失败',
      })
    }
  } finally {
    saving.value = false
  }
}

// ========== 销售属性操作 ==========

// 处理属性选择
const handleAttrSelect = () => {
  // 清空选中的属性
  nextTick(() => {
    saleAttrIdAndValueName.value = ''
  })
}

// 添加销售属性
const addSaleAttr = () => {
  if (!saleAttrIdAndValueName.value) return

  // 解析 value 格式: "id:name"
  const [baseSaleAttrIdStr, saleAttrName] = saleAttrIdAndValueName.value.split(':')
  const baseSaleAttrId = parseInt(baseSaleAttrIdStr as string)

  // 检查是否已存在该属性
  if (saleAttr.value.some(item => item.saleAttrName === saleAttrName)) {
    ElMessage.warning('该销售属性已添加')
    saleAttrIdAndValueName.value = ''
    return
  }

  // 准备新的销售属性对象
  let newSaleAttr: SaleAttr = {
    spuId: spuParams.value.id,
    baseSaleAttrId,
    saleAttrName,
    spuSaleAttrValueList: [],
    flag: false,
    saleAttrValue: ''
  }

  // 追加到数组
  saleAttr.value.push(newSaleAttr)

  ElMessage.success(`已添加销售属性：${saleAttrName}`)
  saleAttrIdAndValueName.value = ''
}

// 删除销售属性
const removeSaleAttr = (index: number) => {
  const removed = saleAttr.value.splice(index, 1)[0]
  ElMessage.info(`已删除销售属性：${removed.saleAttrName}`)
}

// 进入编辑模式
const toEdit = (row: SaleAttr) => {
  row.flag = true
  row.saleAttrValue = ''
}

// 添加属性值
const addAttrValue = (row: SaleAttr) => {
  const saleAttrValue = row.saleAttrValue?.trim() || ''

  if (!saleAttrValue) {
    row.flag = false
    return
  }

  // 检查重复
  if (row.spuSaleAttrValueList.some(item => item.saleAttrValueName === saleAttrValue)) {
    ElMessage.warning('属性值已存在')
    return
  }

  // 添加新属性值
  const newValue: SaleAttrValue = {
    baseSaleAttrId: row.baseSaleAttrId,
    saleAttrValueName: saleAttrValue,
    saleAttrName: row.saleAttrName,
  }

  row.spuSaleAttrValueList.push(newValue)

  // 清空并退出编辑模式
  row.flag = false
  row.saleAttrValue = ''

  ElMessage.success(`已添加属性值：${saleAttrValue}`)
}

// 删除属性值
const removeAttrValue = (row: SaleAttr, index: number) => {
  const removed = row.spuSaleAttrValueList.splice(index, 1)[0]
  ElMessage.info(`已删除属性值：${removed.saleAttrValueName}`)
}

// ========== 图片上传相关 ==========

// 处理超出限制
const handleExceed = () => {
  ElMessage.warning('最多只能上传 8 张图片')
}

// 图片预览
const handlePictureCardPreview = (file: any) => {
  dialogImageUrl.value = file.url || file.response?.data
  dialogVisible.value = true
}

// 移除图片
const handleRemove = (file: any) => {
  const index = imgList.value.findIndex((item) => item.uid === file.uid || item.id === file.id)
  if (index !== -1) {
    imgList.value.splice(index, 1)
  }
}

// 上传前校验
const handleUpload = (file: any) => {
  // 约束文件类型
  const isImage = ['image/png', 'image/jpeg', 'image/gif'].includes(file.type)
  if (!isImage) {
    ElMessage.error('只能上传 JPG、PNG 或 GIF 格式的图片!')
    return false
  }
  // 约束文件大小 (最大 5MB)
  const isLt5M = file.size / 1024 / 1024 < 5
  if (!isLt5M) {
    ElMessage.error('上传图片大小不能超过 5MB!')
    return false
  }
  return true
}

// 图片拖拽排序
const setupSortable = () => {
  nextTick(() => {
    const el = document.querySelector('.el-upload-list--picture-card')
    if (!el || (el as any).__sortable) return
      ; (el as any).__sortable = true
    Sortable.create(el as HTMLElement, {
      animation: 200,
      onEnd: () => {
        const items = el.querySelectorAll('.el-upload-list__item')
        const uidOrder: string[] = []
        items.forEach((item) => {
          const uid = item.getAttribute('data-uid')
          if (uid) uidOrder.push(uid)
        })
        const reordered = uidOrder
          .map((uid) => imgList.value.find((img) => String(img.uid) === uid))
          .filter(Boolean)
        if (reordered.length === imgList.value.length) {
          imgList.value = reordered
        }
      },
    })
  })
}

// 上传成功后重设排序
const handleUploadSuccess = (response: any, file: any) => {
  if (response.code === 200) {
    ElMessage.success('图片上传成功')
    setupSortable()
  } else {
    ElMessage.error(response.message || '图片上传失败')
  }
}

// 上传失败
const handleUploadError = (error: any) => {
  ElMessage.error('图片上传失败，请重试')
}

// ========== 操作 ==========

// 取消
const cancel = () => {
  emit('changeScene', 0)
}

// 暴露方法
defineExpose({
  initHasSpu,
  initAddSpu,
})
</script>

<style scoped>
/* 上传区域样式 */
.upload-section {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.upload-tip {
  font-size: 12px;
  color: #909399;
  margin-top: 8px;
}

.upload-info {
  margin-top: 10px;
}

/* 销售属性样式 */
.sales-attr-container {
  min-width: 600px;
}

.add-attr-section {
  display: flex;
  align-items: center;
  gap: 10px;
}

.attr-values-container {
  display: flex;
  flex-wrap: wrap;
  gap: 2px;
  align-items: center;
}

.add-icon {
  cursor: pointer;
  color: #409eff;
}

.attr-values-container .el-input {
  margin: 0;
}

/* 操作按钮 */
.form-actions {
  display: flex;
  gap: 15px;
  justify-content: center;
}
</style>
